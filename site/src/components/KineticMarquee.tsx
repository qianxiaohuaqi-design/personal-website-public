interface KineticMarqueeProps {
  items?: string[];
  variant?: 'dark' | 'lime';
  reverse?: boolean;
}

const DEFAULT_ITEMS = [
  'SOFTWARE PROJECTS',
  'WEB GAMES',
  'INTERACTIVE EXHIBITIONS',
  'THREE.JS & WEBGL',
  'REMOTE SENSING'
];

export function KineticMarquee({
  items = DEFAULT_ITEMS,
  variant = 'dark',
  reverse = false
}: KineticMarqueeProps) {
  const isLime = variant === 'lime';

  return (
    <div
      className={`overflow-hidden border-y-2 border-[#111111] py-3.5 select-none ${
        isLime ? 'bg-[#D9F94D] text-[#111111]' : 'bg-[#111111] text-[#D9F94D]'
      }`}
    >
      <div className={reverse ? 'marquee-track-reverse' : 'marquee-track'}>
        {[...items, ...items].map((tag, i) => (
          <div
            key={`${tag}-${i}`}
            className="font-display flex shrink-0 items-center gap-6 px-6 text-sm font-bold tracking-wider sm:text-base"
          >
            <span>{tag}</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${isLime ? 'bg-[#111111]' : 'bg-white'}`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
