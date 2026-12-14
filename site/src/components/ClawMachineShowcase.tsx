import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Matter from 'matter-js';
import { ArrowUpRight, Dices, RotateCcw, X } from 'lucide-react';
import {
  COLLECTIBLES,
  drawCollectible,
  type CollectibleId,
  type CollectibleSpec
} from './claw/drawCollectible';

// Balanced logical physics world matching approved v3.1 layout proportions
const WORLD_W = 660;
const WORLD_H = 300;
const CHUTE_W = 116;
const CHUTE_CENTER_X = CHUTE_W / 2;
const DIVIDER_X = CHUTE_W + 4;
const DIVIDER_TOP_Y = 216; // Compact clear acrylic corner pit (~28% height, NO neon lime bar)
const PILE_MIN_X = DIVIDER_X + 36;
const PILE_MAX_X = WORLD_W - 36;
const RAIL_Y = 20;
const REST_CABLE_LEN = 22;
const ITEM_SCALE = 0.96;

// Collision categories so shaken pile items never tumble prematurely into the chute
const CAT_WALL = 0x0001;
const CAT_ITEM = 0x0002;
const CAT_DIVIDER = 0x0004;
const CAT_SHAKE_GUARD = 0x0008;

const PILE_MASK = CAT_WALL | CAT_ITEM | CAT_DIVIDER | CAT_SHAKE_GUARD;

type ClawPhase =
  | 'idle'
  | 'aligning'
  | 'dropping'
  | 'grabbing'
  | 'lifting'
  | 'delivering'
  | 'releasing';

interface ItemEntry {
  spec: CollectibleSpec;
  body: Matter.Body;
  inChute: boolean;
  captured: boolean;
}

interface GrabMachineState {
  phase: ClawPhase;
  clawX: number;
  targetX: number;
  prevClawX: number;
  prevTrolleyVx: number;
  cableLen: number;
  targetCableLen: number;
  clawOpen: number;
  swingAngle: number;
  swingVel: number;
  phaseTimer: number;
  targetId: CollectibleId | null;
  carriedId: CollectibleId | null;
  releasingId: CollectibleId | null;
  pointerWorld: { x: number; y: number } | null;
  lockedId: CollectibleId | null;
  chuteFlash: number;
}

function CollectibleCanvasThumb({
  id,
  size = 88,
  scale = 0.96,
  className = ''
}: {
  id: CollectibleId;
  size?: number;
  scale?: number;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.save();
    ctx.translate(size / 2, size / 2);
    ctx.scale(scale, scale);
    drawCollectible(ctx, id, false);
    ctx.restore();
  }, [id, size, scale]);

  return <canvas ref={canvasRef} className={className} />;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number | number[]
) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function ClawMachineShowcase() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const engineRef = useRef<Matter.Engine | null>(null);
  const itemsRef = useRef<ItemEntry[]>([]);
  const wonOpenRef = useRef<boolean>(false);

  const simRef = useRef<GrabMachineState>({
    phase: 'idle',
    clawX: 356,
    targetX: 356,
    prevClawX: 356,
    prevTrolleyVx: 0,
    cableLen: REST_CABLE_LEN,
    targetCableLen: REST_CABLE_LEN,
    clawOpen: 0.9,
    swingAngle: 0,
    swingVel: 0,
    phaseTimer: 0,
    targetId: null,
    carriedId: null,
    releasingId: null,
    pointerWorld: null,
    lockedId: COLLECTIBLES[0].id,
    chuteFlash: 0
  });

  const [uiPhase, setUiPhase] = useState<ClawPhase>('idle');
  const [lockedSpec, setLockedSpec] = useState<CollectibleSpec | null>(COLLECTIBLES[0]);
  const [wonSpec, setWonSpec] = useState<CollectibleSpec | null>(null);
  const [bayPrizeSpec, setBayPrizeSpec] = useState<CollectibleSpec | null>(null);
  const [bayDropKey, setBayDropKey] = useState(0);
  const [collectedIds, setCollectedIds] = useState<CollectibleId[]>([]);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [isShaking, setIsShaking] = useState(false);
  const [justDropped, setJustDropped] = useState(false);
  const [joystickTilt, setJoystickTilt] = useState<-1 | 0 | 1>(0);
  const [grabRippleId, setGrabRippleId] = useState(0);
  const [diceSpinKey, setDiceSpinKey] = useState(0);

  const shakeTimerRef = useRef<number | null>(null);
  const joyTimerRef = useRef<number | null>(null);
  const dropHintTimerRef = useRef<number | null>(null);
  const collectedIdsRef = useRef<CollectibleId[]>([]);

  useEffect(() => {
    wonOpenRef.current = wonSpec !== null || collectionOpen;
  }, [wonSpec, collectionOpen]);

  useEffect(() => {
    collectedIdsRef.current = collectedIds;
  }, [collectedIds]);

  const setPhaseSync = useCallback((next: ClawPhase) => {
    simRef.current.phase = next;
    simRef.current.phaseTimer = 0;
    setUiPhase(next);
  }, []);

  const getItemEntry = (id: CollectibleId | null) =>
    id ? itemsRef.current.find((entry) => entry.spec.id === id) ?? null : null;

  const pulseJoystick = useCallback((dir: -1 | 1) => {
    setJoystickTilt(dir);
    if (joyTimerRef.current) window.clearTimeout(joyTimerRef.current);
    joyTimerRef.current = window.setTimeout(() => setJoystickTilt(0), 210);
  }, []);

  const resolveLockedItem = useCallback(
    (clawX: number, pointer: { x: number; y: number } | null) => {
      const pileEntries = itemsRef.current.filter((entry) => !entry.inChute && !entry.captured);
      if (pileEntries.length === 0) return null;

      if (pointer && pointer.x > DIVIDER_X) {
        const hitBodies = Matter.Query.point(
          pileEntries.map((e) => e.body),
          pointer
        );
        if (hitBodies.length > 0) {
          const hit = pileEntries.find((e) => e.body.id === hitBodies[0].id);
          if (hit) return hit;
        }
      }

      const inBeam = pileEntries.filter((e) => Math.abs(e.body.position.x - clawX) < 48);
      if (inBeam.length > 0) {
        inBeam.sort((a, b) => a.body.position.y - b.body.position.y);
        return inBeam[0];
      }

      let closest = pileEntries[0];
      let bestDist = Math.abs(closest.body.position.x - clawX);
      for (const entry of pileEntries) {
        const d = Math.abs(entry.body.position.x - clawX);
        if (d < bestDist) {
          bestDist = d;
          closest = entry;
        }
      }
      return closest;
    },
    []
  );

  const startGrabSequence = useCallback(
    (explicitId?: CollectibleId, withRipple = false) => {
      const sim = simRef.current;
      if (sim.phase !== 'idle') return;
      if (withRipple) setGrabRippleId((n) => n + 1);
      setWonSpec(null);
      setCollectionOpen(false);

      const chosen =
        (explicitId ? getItemEntry(explicitId) : null) ??
        resolveLockedItem(sim.clawX, sim.pointerWorld);
      if (!chosen || chosen.inChute || chosen.captured) return;

      sim.targetId = chosen.spec.id;
      sim.targetX = clamp(chosen.body.position.x, PILE_MIN_X, PILE_MAX_X);
      sim.lockedId = chosen.spec.id;
      setLockedSpec(chosen.spec);
      setPhaseSync('aligning');
    },
    [resolveLockedItem, setPhaseSync]
  );

  const nudgeClaw = useCallback(
    (deltaPx: number) => {
      const sim = simRef.current;
      if (sim.phase !== 'idle') return;
      sim.pointerWorld = null;
      sim.targetX = clamp(sim.targetX + deltaPx, PILE_MIN_X, PILE_MAX_X);
      pulseJoystick(deltaPx < 0 ? -1 : 1);
    },
    [pulseJoystick]
  );

  const shakeCabinet = useCallback(() => {
    const sim = simRef.current;
    if (sim.phase !== 'idle' || isShaking) return;
    const activeEntries = itemsRef.current.filter((e) => !e.inChute && !e.captured && !e.body.isStatic);
    if (activeEntries.length === 0) return;

    setIsShaking(true);
    if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
    shakeTimerRef.current = window.setTimeout(() => setIsShaking(false), 380);

    sim.swingVel += (Math.random() > 0.5 ? 1 : -1) * 3.1;

    for (const entry of activeEntries) {
      const depthRatio = clamp((entry.body.position.y - 120) / (WORLD_H - 120), 0, 1);
      const vx = (Math.random() - 0.5) * 8.5;
      const vy = -(5.4 + depthRatio * 6.4 + Math.random() * 2.0);
      Matter.Body.setVelocity(entry.body, { x: vx, y: vy });
      Matter.Body.setAngularVelocity(entry.body, (Math.random() - 0.5) * 0.32);
    }
  }, [isShaking]);

  const randomGrab = useCallback(() => {
    const sim = simRef.current;
    if (sim.phase !== 'idle') return;
    setDiceSpinKey((n) => n + 1);
    const available = itemsRef.current.filter((e) => !e.inChute && !e.captured);
    if (available.length === 0) return;
    const pick = available[Math.floor(Math.random() * available.length)];
    startGrabSequence(pick.spec.id);
  }, [startGrabSequence]);

  // Restock all 13 collectibles back into the machine cleanly
  const resetCabinet = useCallback(() => {
    const engine = engineRef.current;
    if (!engine) return;
    const sim = simRef.current;

    setWonSpec(null);
    setCollectionOpen(false);
    setBayPrizeSpec(null);
    setJustDropped(false);
    setCollectedIds([]);

    sim.targetId = null;
    sim.carriedId = null;
    sim.releasingId = null;
    sim.targetX = 356;
    sim.cableLen = REST_CABLE_LEN;
    sim.targetCableLen = REST_CABLE_LEN;
    setPhaseSync('idle');

    const cols = 5;
    const baySpan = PILE_MAX_X - PILE_MIN_X - 8;

    itemsRef.current.forEach((entry, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const jitterX = ((idx * 31) % 18) - 9;
      const startX = PILE_MIN_X + 4 + (col / (cols - 1)) * baySpan + jitterX;
      const startY = 82 - row * 46 - (col % 2) * 14;

      if (entry.captured) {
        Matter.Composite.add(engine.world, entry.body);
      }
      entry.captured = false;
      entry.inChute = false;
      Matter.Body.setStatic(entry.body, false);
      entry.body.collisionFilter.mask = PILE_MASK;
      Matter.Body.setPosition(entry.body, { x: startX, y: startY });
      Matter.Body.setVelocity(entry.body, { x: (Math.random() - 0.5) * 1.4, y: 1.2 });
      Matter.Body.setAngle(entry.body, (((idx * 29) % 14) - 7) * 0.04);
      Matter.Body.setAngularVelocity(entry.body, (Math.random() - 0.5) * 0.08);
    });

    sim.lockedId = COLLECTIBLES[0].id;
    setLockedSpec(COLLECTIBLES[0]);
  }, [setPhaseSync]);

  // Keyboard controls: ←/→/A/D move, Space/Enter grab, R shake
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea') return;
      if (document.querySelector('[role="dialog"]')) return;

      const key = e.key.toLowerCase();
      if (e.key === 'ArrowLeft' || key === 'a') {
        e.preventDefault();
        nudgeClaw(-34);
      } else if (e.key === 'ArrowRight' || key === 'd') {
        e.preventDefault();
        nudgeClaw(34);
      } else if (key === 'r') {
        if (!wonOpenRef.current) {
          e.preventDefault();
          shakeCabinet();
        }
      } else if (e.key === ' ' || e.key === 'Enter') {
        if (wonOpenRef.current) return;
        if (e.key === ' ') e.preventDefault();
        startGrabSequence(undefined, true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [nudgeClaw, shakeCabinet, startGrabSequence]);

  // Matter.js Physics World + 60FPS Canvas Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(WORLD_W * dpr);
    canvas.height = Math.round(WORLD_H * dpr);

    const engine = Matter.Engine.create({
      gravity: { x: 0, y: 1.32, scale: 0.001 }
    });
    engineRef.current = engine;

    const wallOpts = {
      isStatic: true,
      restitution: 0.24,
      friction: 0.62,
      collisionFilter: { category: CAT_WALL, mask: CAT_ITEM }
    };

    // Floor only spans the right pile bay so released prizes truly fall through the left chute opening
    const pileFloor = Matter.Bodies.rectangle(
      DIVIDER_X + (WORLD_W - DIVIDER_X) / 2,
      WORLD_H + 22,
      WORLD_W - DIVIDER_X + 10,
      44,
      wallOpts
    );
    const leftWall = Matter.Bodies.rectangle(-22, WORLD_H / 2, 44, WORLD_H + 200, wallOpts);
    const rightWall = Matter.Bodies.rectangle(WORLD_W + 22, WORLD_H / 2, 44, WORLD_H + 200, wallOpts);
    const topCeiling = Matter.Bodies.rectangle(WORLD_W / 2, -24, WORLD_W + 60, 48, wallOpts);

    // Low clear acrylic chute divider wall
    const dividerWall = Matter.Bodies.rectangle(
      DIVIDER_X,
      DIVIDER_TOP_Y + (WORLD_H - DIVIDER_TOP_Y) / 2 + 10,
      8,
      WORLD_H - DIVIDER_TOP_Y + 20,
      {
        isStatic: true,
        chamfer: { radius: 4 },
        restitution: 0.25,
        friction: 0.45,
        collisionFilter: { category: CAT_DIVIDER, mask: CAT_ITEM }
      }
    );

    // Invisible upper guard above divider: keeps shaken items strictly in the pile bay
    const upperShakeGuard = Matter.Bodies.rectangle(
      DIVIDER_X,
      DIVIDER_TOP_Y / 2,
      8,
      DIVIDER_TOP_Y,
      {
        isStatic: true,
        collisionFilter: { category: CAT_SHAKE_GUARD, mask: CAT_ITEM }
      }
    );

    Matter.World.add(engine.world, [
      pileFloor,
      leftWall,
      rightWall,
      topCeiling,
      dividerWall,
      upperShakeGuard
    ]);

    // Spawn 13 collectibles in 3 lush staggered layers inside the right pile bay
    const cols = 5;
    const baySpan = PILE_MAX_X - PILE_MIN_X - 8;
    const entries: ItemEntry[] = COLLECTIBLES.map((spec, idx) => {
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const jitterX = ((idx * 31) % 18) - 9;
      const startX = PILE_MIN_X + 4 + (col / (cols - 1)) * baySpan + jitterX;
      const startY = 266 - row * 58 - (col % 2) * 14;

      const body = Matter.Bodies.rectangle(
        startX,
        startY,
        spec.w * ITEM_SCALE,
        spec.h * ITEM_SCALE,
        {
          chamfer: { radius: Math.round(spec.chamfer * ITEM_SCALE) },
          restitution: 0.24,
          friction: 0.6,
          frictionAir: 0.015,
          density: 0.0022,
          angle: (((idx * 29) % 14) - 7) * 0.036,
          collisionFilter: { category: CAT_ITEM, mask: PILE_MASK }
        }
      );

      return { spec, body, inChute: false, captured: false };
    });

    itemsRef.current = entries;
    Matter.World.add(
      engine.world,
      entries.map((e) => e.body)
    );

    // Warm-up physics so the pile sits naturally settled on load
    for (let i = 0; i < 45; i++) {
      Matter.Engine.update(engine, 16.66);
    }

    let rafId = 0;
    let lastTs = performance.now();

    const triggerPrizeDelivered = (entry: ItemEntry) => {
      simRef.current.chuteFlash = 1;
      setBayPrizeSpec(entry.spec);
      setBayDropKey((n) => n + 1);
      setJustDropped(true);
      setCollectedIds((prev) => (prev.includes(entry.spec.id) ? prev : [...prev, entry.spec.id]));

      // Do NOT auto-pop the modal; let user click the lit lower PUSH pickup exit to open it!
      if (dropHintTimerRef.current) window.clearTimeout(dropHintTimerRef.current);
      dropHintTimerRef.current = window.setTimeout(() => {
        setJustDropped(false);
      }, 4500);
    };

    const archiveCapturedEntry = (entry: ItemEntry) => {
      if (entry.captured) return;
      entry.captured = true;
      entry.inChute = false;
      Matter.Composite.remove(engine.world, entry.body);
    };

    const drawBackdrop = (sim: GrabMachineState) => {
      // 1. Bright unified open glass bay (ZERO dark vertical column!)
      ctx.fillStyle = '#F7F7F2';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);

      // Architectural dot grid across entire panoramic chamber
      ctx.fillStyle = 'rgba(17, 17, 17, 0.085)';
      for (let gx = 20; gx < WORLD_W - 12; gx += 20) {
        for (let gy = 38; gy < WORLD_H - 12; gy += 20) {
          ctx.fillRect(gx, gy, 1.4, 1.4);
        }
      }

      // Faint studio glass watermark in upper rear pane (prevents empty feeling cleanly)
      ctx.save();
      ctx.fillStyle = 'rgba(17, 17, 17, 0.042)';
      ctx.font = '900 40px "Space Grotesk Variable", "Arial Black", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('REINA.WIKI', WORLD_W * 0.55, 108);
      ctx.font = '700 9.5px "JetBrains Mono Variable", ui-monospace, monospace';
      ctx.fillStyle = 'rgba(17, 17, 17, 0.16)';
      ctx.fillText(`INTERACTIVE COLLECTIBLE ARCHIVE · ${COLLECTIBLES.length} WORKS`, WORLD_W * 0.55, 123);
      ctx.restore();

      // Floor deck lip
      ctx.fillStyle = '#ECECE4';
      ctx.fillRect(0, WORLD_H - 16, WORLD_W, 16);
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.13)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, WORLD_H - 16);
      ctx.lineTo(WORLD_W, WORLD_H - 16);
      ctx.stroke();

      // 2. Compact Bottom-Left Corner Chute Floor Hole (behind front clear acrylic fence)
      ctx.fillStyle = 'rgba(226, 232, 240, 0.28)';
      ctx.fillRect(8, DIVIDER_TOP_Y, CHUTE_W - 4, WORLD_H - DIVIDER_TOP_Y);

      ctx.fillStyle = '#141417';
      drawRoundedRectPath(ctx, 13, WORLD_H - 22, CHUTE_W - 16, 22, [6, 6, 0, 0]);
      ctx.fill();
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle glow inside floor drop hole only when a prize actually passes through
      if (sim.chuteFlash > 0.02) {
        const glowGrad = ctx.createLinearGradient(0, WORLD_H - 56, 0, WORLD_H);
        glowGrad.addColorStop(0, 'rgba(217, 249, 77, 0)');
        glowGrad.addColorStop(1, `rgba(217, 249, 77, ${0.42 * sim.chuteFlash})`);
        ctx.fillStyle = glowGrad;
        ctx.fillRect(10, WORLD_H - 56, CHUTE_W - 10, 56);
      }
    };

    const drawClearAcrylicChuteForeground = () => {
      ctx.save();
      // Compact translucent clear acrylic corner bin — NO neon lime bar on top!
      const glassGrad = ctx.createLinearGradient(8, DIVIDER_TOP_Y, CHUTE_W, WORLD_H);
      glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.56)');
      glassGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.16)');
      glassGrad.addColorStop(1, 'rgba(241, 245, 249, 0.26)');
      ctx.fillStyle = glassGrad;
      drawRoundedRectPath(ctx, 8, DIVIDER_TOP_Y, CHUTE_W - 4, WORLD_H - DIVIDER_TOP_Y + 2, [5, 6, 0, 0]);
      ctx.fill();

      // Subtle diagonal glass specular streaks
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.72)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(24, DIVIDER_TOP_Y + 5);
      ctx.lineTo(13, DIVIDER_TOP_Y + 32);
      ctx.moveTo(48, DIVIDER_TOP_Y + 5);
      ctx.lineTo(28, DIVIDER_TOP_Y + 50);
      ctx.stroke();

      // Understated crisp clear-acrylic top bevel rim (no lime bar)
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(8, DIVIDER_TOP_Y);
      ctx.lineTo(DIVIDER_X - 4, DIVIDER_TOP_Y);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(9, DIVIDER_TOP_Y + 2);
      ctx.lineTo(DIVIDER_X - 5, DIVIDER_TOP_Y + 2);
      ctx.stroke();

      // Right-hand clear acrylic divider wall separating chute from toys
      ctx.fillStyle = 'rgba(255, 255, 255, 0.84)';
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.6;
      drawRoundedRectPath(ctx, DIVIDER_X - 4, DIVIDER_TOP_Y - 2, 8, WORLD_H - DIVIDER_TOP_Y + 6, 4);
      ctx.fill();
      ctx.stroke();

      // Quiet etched DROP label on lower acrylic face
      ctx.fillStyle = 'rgba(17, 17, 17, 0.56)';
      ctx.font = '700 8.5px "JetBrains Mono Variable", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('DROP', CHUTE_CENTER_X + 2, DIVIDER_TOP_Y + 24);

      // Tiny subtle downward chevron
      ctx.strokeStyle = 'rgba(17, 17, 17, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(CHUTE_CENTER_X - 3, DIVIDER_TOP_Y + 32);
      ctx.lineTo(CHUTE_CENTER_X + 2, DIVIDER_TOP_Y + 37);
      ctx.lineTo(CHUTE_CENTER_X + 7, DIVIDER_TOP_Y + 32);
      ctx.stroke();
      ctx.restore();
    };

    const drawGantryAndClaw = (sim: GrabMachineState) => {
      const tipX = sim.clawX + Math.sin(sim.swingAngle) * sim.cableLen;
      const tipY = RAIL_Y + 12 + Math.cos(sim.swingAngle) * sim.cableLen;

      ctx.save();
      // Brushed horizontal gantry rail
      ctx.fillStyle = '#E6E6DE';
      ctx.fillRect(0, RAIL_Y - 4, WORLD_W, 8);
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, RAIL_Y - 4);
      ctx.lineTo(WORLD_W, RAIL_Y - 4);
      ctx.moveTo(0, RAIL_Y + 4);
      ctx.lineTo(WORLD_W, RAIL_Y + 4);
      ctx.stroke();

      // Aiming laser guide when idle
      if (sim.phase === 'idle' && !wonOpenRef.current) {
        const lockedEntry = getItemEntry(sim.lockedId);
        const beamBottom = lockedEntry ? lockedEntry.body.position.y - 16 : WORLD_H - 18;
        ctx.save();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = 'rgba(17, 17, 17, 0.25)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY + 26);
        ctx.lineTo(tipX, Math.max(tipY + 30, beamBottom));
        ctx.stroke();
        ctx.restore();
      }

      // Steel winch cable
      ctx.strokeStyle = '#111111';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(sim.clawX, RAIL_Y + 10);
      ctx.lineTo(tipX, tipY);
      ctx.stroke();

      // Sliding carriage trolley
      ctx.fillStyle = '#111111';
      drawRoundedRectPath(ctx, sim.clawX - 21, RAIL_Y - 10, 42, 20, 6);
      ctx.fill();
      ctx.fillStyle = '#D9F94D';
      drawRoundedRectPath(ctx, sim.clawX - 9, RAIL_Y - 2, 18, 4, 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(sim.clawX - 14, RAIL_Y, 1.8, 0, Math.PI * 2);
      ctx.arc(sim.clawX + 14, RAIL_Y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      // Articulated swinging mechanical claw
      ctx.translate(tipX, tipY);
      ctx.rotate(-sim.swingAngle * 0.9);

      ctx.fillStyle = '#111111';
      drawRoundedRectPath(ctx, -10, -4, 20, 12, 4);
      ctx.fill();
      ctx.fillStyle = '#D9F94D';
      ctx.beginPath();
      ctx.arc(0, 2, 2.5, 0, Math.PI * 2);
      ctx.fill();

      const spread = 0.24 + sim.clawOpen * 0.6;
      const drawProng = (dir: -1 | 1) => {
        const elbowX = dir * (14 + spread * 16);
        const elbowY = 18 + (1 - spread) * 4;
        const tipProngX = dir * (7 + spread * 13);
        const tipProngY = 39 - spread * 2.5;

        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(dir * 6, 7);
        ctx.lineTo(elbowX, elbowY);
        ctx.lineTo(tipProngX, tipProngY);
        ctx.stroke();

        ctx.strokeStyle = '#E4E4E7';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(dir * 6, 7);
        ctx.lineTo(elbowX, elbowY);
        ctx.stroke();

        ctx.fillStyle = '#F7F7F2';
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(elbowX, elbowY, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#D9F94D';
        ctx.strokeStyle = '#111111';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(tipProngX, tipProngY, 3.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      };

      drawProng(-1);
      drawProng(1);
      ctx.restore();
    };

    const drawFloatingTargetPill = (entry: ItemEntry) => {
      const { spec, body } = entry;
      const isCollected = collectedIdsRef.current.includes(spec.id);
      const label = `[${spec.code}] ${spec.shortName}${isCollected ? ' ✓' : ''}`;

      ctx.save();
      ctx.font = '700 10.5px "JetBrains Mono Variable", "PingFang SC", sans-serif';
      const textW = ctx.measureText(label).width;
      const pillW = textW + 18;
      const pillH = 22;

      const px = clamp(body.position.x - pillW / 2, DIVIDER_X + 10, WORLD_W - pillW - 10);
      const py = clamp(body.position.y - (spec.h * ITEM_SCALE) / 2 - 32, 42, WORLD_H - 34);

      ctx.fillStyle = '#111111';
      ctx.shadowColor = 'rgba(17, 17, 17, 0.2)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 2;
      drawRoundedRectPath(ctx, px, py, pillW, pillH, 999);
      ctx.fill();

      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      ctx.strokeStyle = '#D9F94D';
      ctx.lineWidth = 1.4;
      ctx.stroke();

      ctx.fillStyle = '#D9F94D';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, px + pillW / 2, py + pillH / 2 + 0.5);
      ctx.restore();
    };

    const tick = (now: number) => {
      const dtMs = Math.min(now - lastTs, 24);
      const dt = Math.max(dtMs / 1000, 0.004);
      lastTs = now;

      const sim = simRef.current;
      Matter.Engine.update(engine, dtMs);

      if (sim.chuteFlash > 0) {
        sim.chuteFlash = Math.max(0, sim.chuteFlash - dt * 1.15);
      }

      sim.phaseTimer += dt;

      if (sim.phase === 'idle') {
        sim.clawX += (sim.targetX - sim.clawX) * Math.min(1, dt * 11);
        sim.cableLen += (REST_CABLE_LEN - sim.cableLen) * Math.min(1, dt * 10);
        sim.clawOpen += (0.9 - sim.clawOpen) * Math.min(1, dt * 10);

        const locked = resolveLockedItem(sim.clawX, sim.pointerWorld);
        const nextLockedId = locked ? locked.spec.id : null;
        if (nextLockedId !== sim.lockedId) {
          sim.lockedId = nextLockedId;
          setLockedSpec(locked ? locked.spec : null);
        }
      } else if (sim.phase === 'aligning') {
        const target = getItemEntry(sim.targetId);
        if (!target) {
          setPhaseSync('idle');
        } else {
          sim.targetX = clamp(target.body.position.x, PILE_MIN_X, PILE_MAX_X);
          const dx = sim.targetX - sim.clawX;
          sim.clawX += dx * Math.min(1, dt * 11);
          sim.clawOpen += (1.0 - sim.clawOpen) * Math.min(1, dt * 12);
          if (Math.abs(dx) < 2.2 || sim.phaseTimer > 0.65) {
            sim.clawX = sim.targetX;
            sim.targetCableLen = clamp(target.body.position.y - RAIL_Y - 40, 44, WORLD_H - 76);
            setPhaseSync('dropping');
          }
        }
      } else if (sim.phase === 'dropping') {
        const target = getItemEntry(sim.targetId);
        if (target) {
          sim.targetCableLen = clamp(target.body.position.y - RAIL_Y - 40, 44, WORLD_H - 74);
        }
        const dy = sim.targetCableLen - sim.cableLen;
        sim.cableLen += Math.sign(dy) * Math.min(Math.abs(dy), dt * 330);
        sim.clawOpen += (1.0 - sim.clawOpen) * Math.min(1, dt * 10);

        if (Math.abs(sim.targetCableLen - sim.cableLen) < 2.5 || sim.phaseTimer > 1.15) {
          if (target) {
            sim.carriedId = target.spec.id;
            Matter.Body.setStatic(target.body, true);
            target.body.collisionFilter.mask = 0;

            for (const other of itemsRef.current) {
              if (other.spec.id === target.spec.id || other.inChute) continue;
              const dist = Math.hypot(
                other.body.position.x - target.body.position.x,
                other.body.position.y - target.body.position.y
              );
              if (dist < 95) {
                Matter.Body.setVelocity(other.body, {
                  x: other.body.velocity.x + (Math.random() - 0.5) * 2.0,
                  y: other.body.velocity.y - 1.1
                });
              }
            }
          }
          setPhaseSync('grabbing');
        }
      } else if (sim.phase === 'grabbing') {
        sim.clawOpen += (0.08 - sim.clawOpen) * Math.min(1, dt * 16);
        if (sim.phaseTimer > 0.25) {
          setPhaseSync('lifting');
        }
      } else if (sim.phase === 'lifting') {
        sim.clawOpen += (0.08 - sim.clawOpen) * Math.min(1, dt * 12);
        const dy = REST_CABLE_LEN - sim.cableLen;
        sim.cableLen += Math.sign(dy) * Math.min(Math.abs(dy), dt * 290);

        if (Math.abs(sim.cableLen - REST_CABLE_LEN) < 2.5 || sim.phaseTimer > 1.15) {
          sim.cableLen = REST_CABLE_LEN;
          sim.targetX = CHUTE_CENTER_X + 2;
          setPhaseSync('delivering');
        }
      } else if (sim.phase === 'delivering') {
        const destX = CHUTE_CENTER_X + 2;
        const dx = destX - sim.clawX;
        sim.clawX += Math.sign(dx) * Math.min(Math.abs(dx), dt * 320);
        if (Math.abs(destX - sim.clawX) < 2.5 || sim.phaseTimer > 1.75) {
          sim.clawX = destX;
          const carried = getItemEntry(sim.carriedId);
          if (carried) {
            carried.inChute = true;
            sim.releasingId = carried.spec.id;
            sim.carriedId = null;
            Matter.Body.setStatic(carried.body, false);
            // Smooth straight fall inside the compact chute without snagging on divider rim
            carried.body.collisionFilter.mask = CAT_WALL;
            Matter.Body.setPosition(carried.body, {
              x: destX,
              y: RAIL_Y + 12 + sim.cableLen + 34
            });
            Matter.Body.setAngle(carried.body, 0);
            Matter.Body.setVelocity(carried.body, { x: 0, y: 2.8 });
            Matter.Body.setAngularVelocity(carried.body, (Math.random() - 0.5) * 0.14);
          }
          setPhaseSync('releasing');
        }
      } else if (sim.phase === 'releasing') {
        sim.clawOpen += (0.95 - sim.clawOpen) * Math.min(1, dt * 12);
        const falling = getItemEntry(sim.releasingId);
        if (!falling || falling.body.position.y > WORLD_H - 14 || sim.phaseTimer > 1.25) {
          if (falling) {
            triggerPrizeDelivered(falling);
          }
          sim.releasingId = null;
          sim.targetId = null;
          sim.targetX = 356;
          setPhaseSync('idle');
        }
      }

      // 2nd-order damped pendulum physics driven by trolley acceleration
      const trolleyVx = (sim.clawX - sim.prevClawX) / dt;
      const trolleyAx = (trolleyVx - sim.prevTrolleyVx) / dt;
      sim.prevClawX = sim.clawX;
      sim.prevTrolleyVx = trolleyVx;

      const pendulumForce = -22 * sim.swingAngle - 5.4 * sim.swingVel - trolleyAx * 0.00055;
      sim.swingVel += pendulumForce * dt;
      sim.swingAngle = clamp(sim.swingAngle + sim.swingVel * dt, -0.32, 0.32);

      // Keep carried item dangling smoothly under swinging claw prongs
      if (sim.carriedId) {
        const carried = getItemEntry(sim.carriedId);
        if (carried) {
          const tipX = sim.clawX + Math.sin(sim.swingAngle) * (sim.cableLen + 34);
          const tipY = RAIL_Y + 12 + Math.cos(sim.swingAngle) * (sim.cableLen + 34);
          Matter.Body.setPosition(carried.body, { x: tipX, y: tipY });
          Matter.Body.setAngle(carried.body, -sim.swingAngle * 1.15);
        }
      }

      // Permanently remove chute-dropped objects once past bottom exit (no auto-restock!)
      for (const entry of itemsRef.current) {
        if (entry.captured) continue;
        if (entry.inChute && entry.body.position.y > WORLD_H + 56) {
          archiveCapturedEntry(entry);
          continue;
        }
        if (!entry.inChute && !entry.body.isStatic && entry.body.position.x < DIVIDER_X + 14) {
          Matter.Body.setPosition(entry.body, {
            x: DIVIDER_X + 30,
            y: Math.min(entry.body.position.y, WORLD_H - 42)
          });
          Matter.Body.setVelocity(entry.body, {
            x: Math.abs(entry.body.velocity.x) + 1.4,
            y: entry.body.velocity.y
          });
        }
      }

      // Render Frame
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawBackdrop(sim);

      const ordered = itemsRef.current
        .filter((entry) => !entry.captured)
        .sort((a, b) => {
          const aTop = a.spec.id === sim.carriedId || a.spec.id === sim.lockedId ? 1 : 0;
          const bTop = b.spec.id === sim.carriedId || b.spec.id === sim.lockedId ? 1 : 0;
          return aTop - bTop;
        });

      for (const entry of ordered) {
        const isLocked =
          sim.phase === 'idle' && !wonOpenRef.current && entry.spec.id === sim.lockedId;
        const isCarried = entry.spec.id === sim.carriedId;
        ctx.save();
        ctx.translate(entry.body.position.x, entry.body.position.y);
        ctx.rotate(entry.body.angle);
        ctx.scale(ITEM_SCALE, ITEM_SCALE);
        drawCollectible(ctx, entry.spec.id, isLocked || isCarried);
        ctx.restore();
      }

      drawClearAcrylicChuteForeground();
      drawGantryAndClaw(sim);

      if (sim.phase === 'idle' && !wonOpenRef.current && sim.lockedId) {
        const lockedEntry = getItemEntry(sim.lockedId);
        if (lockedEntry && !lockedEntry.inChute && !lockedEntry.captured) {
          drawFloatingTargetPill(lockedEntry);
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (shakeTimerRef.current) window.clearTimeout(shakeTimerRef.current);
      if (joyTimerRef.current) window.clearTimeout(joyTimerRef.current);
      if (dropHintTimerRef.current) window.clearTimeout(dropHintTimerRef.current);
      Matter.World.clear(engine.world, false);
      Matter.Engine.clear(engine);
      engineRef.current = null;
      itemsRef.current = [];
    };
  }, [resolveLockedItem, setPhaseSync]);

  const toWorldPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return {
      x: ((e.clientX - rect.left) / rect.width) * WORLD_W,
      y: ((e.clientY - rect.top) / rect.height) * WORLD_H
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const sim = simRef.current;
    if (sim.phase !== 'idle' || wonOpenRef.current) return;
    const pt = toWorldPoint(e);
    if (!pt) return;
    sim.pointerWorld = pt;
    const prevTarget = sim.targetX;
    sim.targetX = clamp(pt.x, PILE_MIN_X, PILE_MAX_X);
    const diff = sim.targetX - prevTarget;
    if (Math.abs(diff) > 2.2) {
      pulseJoystick(diff < 0 ? -1 : 1);
    }
  };

  const handleCanvasPointerLeave = () => {
    simRef.current.pointerWorld = null;
    setJoystickTilt(0);
  };

  const handleCanvasClick = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const sim = simRef.current;
    if (sim.phase !== 'idle' || wonOpenRef.current) return;
    const pt = toWorldPoint(e);
    if (!pt) return;

    const pileEntries = itemsRef.current.filter((entry) => !entry.inChute && !entry.captured);
    const hitBodies = Matter.Query.point(
      pileEntries.map((entry) => entry.body),
      pt
    );
    if (hitBodies.length > 0) {
      const hit = pileEntries.find((entry) => entry.body.id === hitBodies[0].id);
      if (hit) {
        startGrabSequence(hit.spec.id);
        return;
      }
    }
    startGrabSequence();
  };

  const allCaptured = collectedIds.length >= COLLECTIBLES.length;
  const collectedSpecs = collectedIds
    .map((id) => COLLECTIBLES.find((c) => c.id === id))
    .filter((item): item is CollectibleSpec => Boolean(item));

  const telemetryText = isShaking
    ? 'SHAKING · 翻滚重排'
    : allCaptured && uiPhase === 'idle'
      ? `全部 ${COLLECTIBLES.length} 件展品已抓空 · 点击右上角补货重玩`
      : justDropped && bayPrizeSpec && uiPhase === 'idle'
        ? `已落舱 · 点击左下 PUSH 取物口查看 [${bayPrizeSpec.code}]`
        : uiPhase === 'idle' && lockedSpec
          ? `AIM: [${lockedSpec.code}] ${lockedSpec.shortName}`
          : uiPhase === 'delivering' || uiPhase === 'releasing'
            ? 'DROPPING TO CHUTE...'
            : 'CLAW ENGAGED...';

  return (
    <div
      className={`relative mx-auto flex w-full max-w-[780px] flex-col items-center lg:ml-auto lg:mr-0 ${
        isShaking ? 'animate-cabinet-shake' : ''
      }`}
    >
      {/* Complete Warm-White Designer Claw Machine Shell */}
      <div className="relative w-full rounded-[24px] border-[2.5px] border-[#111111] bg-white p-2 shadow-[0_24px_64px_rgba(17,17,17,0.13)]">
        {/* ========== 1. COMPACT TOP MARQUEE HEADER ========== */}
        <div className="flex items-center justify-between gap-2 rounded-t-[15px] border-2 border-[#111111] bg-[#111111] px-3.5 py-2 text-white">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D9F94D] shadow-[0_0_8px_#D9F94D]" />
            <span className="font-display hidden text-xs font-black tracking-wider whitespace-nowrap sm:inline">REINA CLAW · 01</span>
          </div>

          <div className="font-mono-tech truncate rounded bg-white/10 px-2 py-0.5 text-[10px] font-bold text-[#D9F94D]">
            {telemetryText}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              disabled={collectedIds.length === 0}
              onClick={() => {
                setWonSpec(null);
                setCollectionOpen((prev) => !prev);
              }}
              title={collectedIds.length > 0 ? '查看已抓到的全部项目' : '还没有抓取记录'}
              className={`font-mono-tech rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                collectedIds.length > 0
                  ? collectionOpen
                    ? 'bg-[#D9F94D] text-[#111111]'
                    : 'bg-white/12 text-white hover:bg-[#D9F94D] hover:text-[#111111]'
                  : 'cursor-default text-white/75'
              }`}
            >
              已抓 {collectedIds.length} / {COLLECTIBLES.length}
            </button>

            {collectedIds.length > 0 && (
              <button
                type="button"
                onClick={resetCabinet}
                title={`重新补满全部 ${COLLECTIBLES.length} 件项目物件`}
                className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2 py-0.5 text-[10px] font-bold text-white transition-colors hover:border-[#D9F94D] hover:bg-[#D9F94D] hover:text-[#111111]"
              >
                <RotateCcw className="h-2.5 w-2.5" />
                <span>补货</span>
              </button>
            )}
          </div>
        </div>

        {/* ========== 2. PANORAMIC CLEAR GLASS CHAMBER ========== */}
        <div className="relative overflow-hidden border-x-2 border-b-2 border-[#111111] bg-[#F7F7F2] select-none">
          {/* Subtle inner 3D glass side depth shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-2.5 border-r border-black/8 bg-gradient-to-r from-black/7 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-2.5 border-l border-black/8 bg-gradient-to-l from-black/7 to-transparent"
          />

          <canvas
            ref={canvasRef}
            onPointerMove={handleCanvasPointerMove}
            onPointerLeave={handleCanvasPointerLeave}
            onClick={handleCanvasClick}
            aria-label="物理抓娃娃机交互画布：点击物件或按空格抓取项目"
            className="block aspect-[660/300] w-full cursor-crosshair touch-none"
          />

          {/* Pure Studio Glass Reflection Streaks */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.02) 20%, transparent 26%, transparent 80%, rgba(255,255,255,0.14) 90%, transparent 96%)'
            }}
          />

          {/* Empty Bay Victory Overlay when all 13 items are collected */}
          {allCaptured && uiPhase === 'idle' && !wonSpec && !collectionOpen && (
            <div className="absolute inset-0 z-25 flex items-center justify-center bg-[#F7F7F2]/72 p-4 backdrop-blur-[2px]">
              <div className="rounded-2xl border-2 border-[#111111] bg-white px-6 py-5 text-center shadow-[0_18px_45px_rgba(17,17,17,0.16)]">
                <span className="font-mono-tech rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold text-[#D9F94D]">
                  {COLLECTIBLES.length} / {COLLECTIBLES.length} COMPLETE
                </span>
                <h3 className="font-display mt-2.5 text-lg font-black text-[#111111]">
                  全部 {COLLECTIBLES.length} 件展品已被你抓空！
                </h3>
                <p className="mt-1 text-xs text-[#52525B]">
                  可以打开已抓清单直达任意项目，或一键重新补货再玩一轮。
                </p>
                <div className="mt-4 flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={resetCabinet}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#111111] bg-[#D9F94D] px-4 py-1.5 text-xs font-extrabold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#D9F94D]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>重新补满 {COLLECTIBLES.length} 件</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setCollectionOpen(true)}
                    className="rounded-full border-[1.5px] border-[#111111] bg-white px-4 py-1.5 text-xs font-bold text-[#111111] hover:bg-[#F0F0EA]"
                  >
                    查看已抓清单
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Collected Trophies Drawer Overlay (click "已抓 X / 13" to revisit any caught item) */}
          {collectionOpen && !wonSpec && (
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[#111111]/46 p-3.5 backdrop-blur-[3px]"
            >
              <div className="flex max-h-full w-full max-w-[460px] flex-col overflow-hidden rounded-[20px] border-2 border-[#111111] bg-white text-[#111111] shadow-[0_24px_60px_rgba(17,17,17,0.34)]">
                <div className="flex items-center justify-between border-b border-[#111111]/12 px-4 py-3">
                  <div>
                    <span className="font-mono-tech text-[10px] font-bold text-[#52525B]">
                      CAPTURED COLLECTION
                    </span>
                    <h3 className="font-display text-sm font-black">
                      已抓战利品清单（{collectedSpecs.length} / {COLLECTIBLES.length}）
                    </h3>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={resetCabinet}
                      className="inline-flex items-center gap-1 rounded-full border border-[#111111]/20 bg-[#F7F7F2] px-2.5 py-1 text-[11px] font-bold hover:border-[#111111]"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>全部补货</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setCollectionOpen(false)}
                      aria-label="关闭已抓清单"
                      className="rounded-lg p-1 text-[#52525B] hover:bg-[#111111]/8 hover:text-[#111111]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 overflow-y-auto overscroll-contain p-3 sm:grid-cols-3">
                  {collectedSpecs.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setCollectionOpen(false);
                        setWonSpec(item);
                      }}
                      className="flex flex-col items-center rounded-xl border border-[#111111]/15 bg-[#F7F7F2] p-2 text-center transition-colors hover:border-[#111111] hover:bg-[#D9F94D]/35"
                    >
                      <CollectibleCanvasThumb
                        id={item.id}
                        size={48}
                        scale={0.56}
                        className="h-11 w-11"
                      />
                      <span className="mt-1 w-full truncate text-[11px] font-bold">
                        {item.shortName}
                      </span>
                      <span className="font-mono-tech text-[9px] text-[#52525B]">{item.code}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Captured Project Modal Reveal Overlay */}
          {wonSpec && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute inset-0 z-30 flex items-center justify-center bg-[#111111]/46 p-3.5 backdrop-blur-[3px]"
            >
              <div className="w-full max-w-[410px] rounded-[20px] border-2 border-[#111111] bg-white p-4 text-[#111111] shadow-[0_24px_60px_rgba(17,17,17,0.34)] sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <CollectibleCanvasThumb
                      id={wonSpec.id}
                      size={76}
                      scale={0.86}
                      className="h-[72px] w-[72px] shrink-0 rounded-2xl border-2 border-[#111111] bg-[#F7F7F2]"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-mono-tech rounded bg-[#111111] px-2 py-0.5 text-[10px] font-bold text-[#D9F94D]">
                          CAPTURED · {wonSpec.code}
                        </span>
                        <span className="text-[11px] font-medium text-[#52525B]">
                          {wonSpec.category}
                        </span>
                      </div>
                      <h3 className="font-display mt-1 text-base font-bold leading-snug sm:text-lg">
                        {wonSpec.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setWonSpec(null)}
                    aria-label="关闭弹窗继续抓取"
                    className="rounded-lg p-1 text-[#52525B] hover:bg-[#111111]/8 hover:text-[#111111]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[#4B4B48] sm:text-sm">
                  {wonSpec.summary}
                </p>

                <div className="mt-3 flex items-center justify-between rounded-xl bg-[#F7F7F2] px-3 py-1.5 text-xs">
                  <span className="text-[#52525B]">当前状态</span>
                  <span className="font-semibold text-[#111111]">{wonSpec.status}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {wonSpec.external ? (
                    <a
                      href={wonSpec.to}
                      className="inline-flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#111111] bg-[#D9F94D] px-4 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#D9F94D] sm:text-sm"
                    >
                      <span>{wonSpec.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : (
                    <Link
                      to={wonSpec.to}
                      className="inline-flex flex-1 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#111111] bg-[#D9F94D] px-4 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#D9F94D] sm:text-sm"
                    >
                      <span>{wonSpec.ctaLabel}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => setWonSpec(null)}
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border-[1.5px] border-[#111111] bg-white px-3.5 py-2 text-xs font-bold text-[#111111] transition-colors hover:bg-[#F0F0EA] sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>再抓一个</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ========== 3. MACHINED HARDWARE CONTROL CONSOLE DECK ========== */}
        <div className="claw-deck border-x-2 border-b-2 border-[#111111] px-3.5 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            {/* Left Cluster: Real Tilting Ball-Top Joystick + Pill Switch Pod + Primary GRAB Pill */}
            <div className="flex items-center gap-2.5">
              {/* Physical Ball-Top Arcade Joystick */}
              <div
                aria-hidden="true"
                className="relative hidden h-11 w-11 items-center justify-center sm:flex"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#111111] bg-[#1E1E22] shadow-[inset_0_2px_6px_rgba(0,0,0,0.85)]">
                  <div className="h-4 w-4 rounded-full bg-black" />
                </div>
                <div
                  className="pointer-events-none absolute bottom-4 flex flex-col items-center transition-transform duration-150"
                  style={{
                    transformOrigin: 'bottom center',
                    transform: `rotate(${joystickTilt * 18}deg)`
                  }}
                >
                  <div
                    className="h-5 w-5 rounded-full border-[1.5px] border-[#111111] shadow-md"
                    style={{
                      background:
                        'radial-gradient(circle at 32% 28%, #63636B 0%, #1C1C20 58%, #09090B 100%)'
                    }}
                  />
                  <div className="-mt-1 h-4 w-1.5 rounded-b-full border-x border-[#111111] bg-gradient-to-r from-[#D4D4D8] via-white to-[#A1A1AA]" />
                </div>
              </div>

              {/* Recessed Dual Directional Pill Switches */}
              <div className="claw-well inline-flex items-center gap-1 rounded-full p-1">
                <button
                  type="button"
                  disabled={uiPhase !== 'idle'}
                  onClick={() => nudgeClaw(-38)}
                  aria-label="向左移动抓爪"
                  className="claw-key h-8 w-8 disabled:opacity-45"
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M8 2L3.5 6L8 10"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  disabled={uiPhase !== 'idle'}
                  onClick={() => nudgeClaw(38)}
                  aria-label="向右移动抓爪"
                  className="claw-key h-8 w-8 disabled:opacity-45"
                >
                  <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
                    <path
                      d="M4 2L8.5 6L4 10"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>

              {/* Primary Sculpted Electric-Lime GRAB Pill Switch with Click Ripple */}
              <div className="claw-well inline-flex rounded-full p-1">
                <button
                  type="button"
                  disabled={uiPhase !== 'idle'}
                  onClick={() => startGrabSequence(undefined, true)}
                  className="claw-grab-btn inline-flex items-center gap-2 whitespace-nowrap px-4 py-1.5 text-xs font-extrabold tracking-wide disabled:opacity-50"
                >
                  <span className="h-2 w-2 rounded-full bg-[#111111]" />
                  <span>抓取 GRAB</span>
                  {grabRippleId > 0 && <span key={grabRippleId} className="claw-ripple" />}
                </button>
              </div>
            </div>

            {/* Right Cluster: Unified Mechanical Function Pill Switches (SHAKE + BLIND) + Mini Coin Slot */}
            <div className="flex items-center gap-2">
              <div className="claw-well inline-flex items-center gap-1.5 rounded-full p-1">
                <button
                  type="button"
                  disabled={uiPhase !== 'idle' || isShaking}
                  onClick={shakeCabinet}
                  title="把底层项目物件摇到上面（快捷键 R）"
                  className={`claw-key gap-1.5 px-3 py-1.5 text-[11px] font-bold disabled:opacity-50 ${
                    isShaking ? 'is-pressed' : ''
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full border border-black/35 transition-all ${
                      isShaking
                        ? 'bg-[#D9F94D] shadow-[0_0_8px_#D9F94D]'
                        : 'bg-[#A1A1AA]'
                    }`}
                  />
                  <span>摇一摇</span>
                  <span className="font-mono-tech rounded bg-black/8 px-1 text-[9px] font-bold opacity-75">
                    R
                  </span>
                </button>

                <button
                  type="button"
                  disabled={uiPhase !== 'idle'}
                  onClick={randomGrab}
                  className="claw-key gap-1.5 px-3 py-1.5 text-[11px] font-bold disabled:opacity-50"
                >
                  <Dices
                    key={diceSpinKey}
                    className={`h-3 w-3 ${diceSpinKey > 0 ? 'animate-dice-spin' : ''}`}
                  />
                  <span>盲抓</span>
                </button>
              </div>

              {/* Compact Metallic Coin Slot Detail */}
              <div
                aria-hidden="true"
                className="hidden flex-col items-center justify-center rounded-lg border-[1.5px] border-[#111111] bg-gradient-to-b from-[#E8E8E2] to-[#D4D4CC] px-1.5 py-1 shadow-inner sm:flex"
                title="FREE PLAY"
              >
                <div className="h-3.5 w-1 rounded-full bg-[#111111]" />
                <span className="font-mono-tech mt-0.5 text-[7px] font-extrabold text-[#111111]">
                  FREE
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ========== 4. LOWER BASE: PHYSICAL PUSH EXIT + SWISS NAMEPLATE ========== */}
        <div className="grid grid-cols-12 items-center gap-3.5 rounded-b-[15px] border-x-2 border-b-2 border-[#111111] bg-[#EFEFE8] px-3.5 py-3">
          {/* Left (5 cols): Physical Recessed PUSH Pickup Exit */}
          <div className="col-span-5">
            <button
              type="button"
              disabled={!bayPrizeSpec}
              onClick={() => {
                if (bayPrizeSpec) {
                  setJustDropped(false);
                  setWonSpec(bayPrizeSpec);
                }
              }}
              aria-label={bayPrizeSpec ? `打开取物口查看 ${bayPrizeSpec.title}` : '取货出口'}
              className="claw-push-bay group relative flex h-[74px] w-full items-center justify-center overflow-hidden rounded-xl border-2 border-[#111111] bg-[#111114] shadow-[inset_0_8px_18px_rgba(0,0,0,0.85)] disabled:cursor-default"
            >
              {/* Soft overhead lime interior light when a prize is inside */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 transition-opacity duration-300 ${
                  bayPrizeSpec ? 'opacity-100' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(circle at 50% 18%, rgba(217,249,77,0.44) 0%, rgba(217,249,77,0.08) 62%, transparent 86%)'
                }}
              />

              {/* Crisp Unblurred Caught Collectible Resting Inside Pickup Cubby */}
              {bayPrizeSpec && (
                <div
                  key={bayDropKey}
                  className="animate-prize-land pointer-events-none absolute inset-0 flex items-center justify-center pb-1"
                >
                  <CollectibleCanvasThumb
                    id={bayPrizeSpec.id}
                    size={72}
                    scale={0.78}
                    className="h-[62px] w-[62px]"
                  />
                </div>
              )}

              {/* Hinged Translucent Acrylic PUSH Flap */}
              <div
                className={`claw-push-flap relative z-10 flex h-[62px] w-[calc(100%-12px)] flex-col items-center justify-between rounded-lg border px-2.5 py-1.5 ${
                  bayPrizeSpec ? 'border-[#D9F94D]/80' : 'border-white/20'
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span className="h-0.5 w-5 rounded-full bg-white/30" />
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      bayPrizeSpec
                        ? 'bg-[#D9F94D] shadow-[0_0_8px_#D9F94D]'
                        : 'bg-white/25'
                    }`}
                  />
                </div>

                {bayPrizeSpec ? (
                  <span
                    className={`rounded-full bg-[#D9F94D] px-2.5 py-0.5 text-[10px] font-black text-[#111111] shadow ${
                      justDropped ? 'animate-pulse' : ''
                    }`}
                  >
                    点此取物 · {bayPrizeSpec.shortName} ↗
                  </span>
                ) : (
                  <div className="text-center leading-tight">
                    <div className="font-mono-tech text-xs font-black tracking-[0.24em] text-white/85">
                      PUSH
                    </div>
                    <div className="text-[9px] text-white/50">取货出口</div>
                  </div>
                )}

                <span className="h-0.5 w-8 rounded-full bg-white/15" />
              </div>
            </button>
          </div>

          {/* Right (7 cols): Clean Swiss Hardware Front Nameplate */}
          <div className="col-span-7 flex h-[74px] flex-col justify-center py-0.5 pl-1 sm:justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-mono-tech truncate text-[9px] font-bold tracking-[0.16em] text-[#71717A]">
                  REINA STUDIO<span className="hidden sm:inline"> · SERIES 01</span>
                </div>
                <div className="mt-1 text-xs text-[#52525B] sm:hidden">对准后点「抓取」</div>
                <div className="mt-0.5 text-xs font-bold text-[#111111]">
                  点 PUSH 取物
                </div>
              </div>

              {/* Machined Horizontal Speaker Slits */}
              <div aria-hidden="true" className="hidden flex-col gap-1 sm:flex">
                <div className="claw-vent-slit h-[3px] w-12 rounded-full" />
                <div className="claw-vent-slit h-[3px] w-12 rounded-full" />
                <div className="claw-vent-slit h-[3px] w-12 rounded-full" />
                <div className="claw-vent-slit h-[3px] w-12 rounded-full" />
              </div>
            </div>

            {/* Single Clean Keycap Legend Line */}
            <div className="hidden flex-wrap items-center gap-x-3 gap-y-1 border-t border-black/10 pt-2 text-[10px] font-medium text-[#52525B] sm:flex">
              <span className="inline-flex items-center gap-1">
                <kbd className="font-mono-tech rounded border border-black/20 bg-white px-1.5 py-0.5 text-[9px] font-bold text-[#111111] shadow-[0_1px_0_rgba(0,0,0,0.2)]">
                  ←→
                </kbd>
                <span>移动</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="font-mono-tech rounded border border-black/20 bg-white px-1.5 py-0.5 text-[9px] font-bold text-[#111111] shadow-[0_1px_0_rgba(0,0,0,0.2)]">
                  SPACE
                </kbd>
                <span>抓取</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="font-mono-tech rounded border border-black/20 bg-white px-1.5 py-0.5 text-[9px] font-bold text-[#111111] shadow-[0_1px_0_rgba(0,0,0,0.2)]">
                  R
                </kbd>
                <span>摇一摇</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Compact Cabinet Rubber Feet */}
      <div aria-hidden="true" className="flex w-full max-w-[680px] justify-between px-10">
        <div className="h-2 w-12 rounded-b-md border-x-2 border-b-2 border-[#111111] bg-[#18181B]" />
        <div className="h-2 w-12 rounded-b-md border-x-2 border-b-2 border-[#111111] bg-[#18181B]" />
      </div>
    </div>
  );
}
