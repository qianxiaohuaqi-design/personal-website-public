(() => {
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = {
    platform: "all",
    filter: "all",
    imChannel: "qq",
    gates: {
      L1: true,
      L2: true,
      L3: false // locked behind human approval by default!
    },
    pendingApproval: null,
    items: [
      {
        id: "wl_1",
        platform: "bilibili",
        platformLabel: "B站 · 稍后再看",
        author: "AI工程架构笔记",
        duration: "14:22",
        savedAgo: "已搁置 3 天",
        title: "MCP 协议实战：如何让 AI Agent 安全操作本地与跨平台应用",
        status: "pending",
        folder: "未分类 · 稍后再看",
        bullets: [
          "02:15 — 将工具调用按「只读 / 个人资产整理 / 外部写入」切分为 L1/L2/L3 三级权限边界。",
          "07:40 — 所有外部评论与发布操作必须经过 Human-in-the-Loop 审批卡片拦截。",
          "11:05 — 结合 Outbox 队列与审计日志，保证每次 Agent 动作可追溯、可回滚。"
        ],
        tags: ["MCP", "Agent权限", "架构"]
      },
      {
        id: "wl_2",
        platform: "xiaohongshu",
        platformLabel: "小红书 · 收藏夹",
        author: "产品思维实验室",
        duration: "03:18",
        savedAgo: "已搁置 2 天",
        title: "AI 产品经理面试高频题：如何把碎片信息流做成可持续的知识闭环？",
        status: "pending",
        folder: "未分类 · 稍后再看",
        bullets: [
          "痛点拆解：用户不是缺收藏工具，而是缺「收藏 48 小时后的轻量化消化机制」。",
          "核心指标：用「7 日稍后再看消化率」替代单纯的收藏条数，衡量真实知识留存。",
          "跨端触达：借助 AstrBot 在 QQ/微信高频场景主动送出 30 秒速读卡，避免二次打开 App 的阻力。"
        ],
        tags: ["AI产品经理", "留存指标", "知识闭环"]
      },
      {
        id: "wl_3",
        platform: "douyin",
        platformLabel: "抖音 · 稍后再看",
        author: "独立开发者日志",
        duration: "04:45",
        savedAgo: "已搁置 5 天（预警）",
        title: "短视频字幕 + 关键帧多模态提取：30 秒看懂一条干货技术视频",
        status: "pending",
        folder: "未分类 · 稍后再看",
        bullets: [
          "先抽 ASR 口播字幕，再仅对 PPT/代码切换帧触发视觉模型，单条成本压低 72%。",
          "过滤前 20 秒寒暄与口播广告，直接输出「结论 + 步骤 + 关键时间戳」。",
          "自动匹配个人已有知识库标签，发现重复观点时合并去重而非堆叠新卡片。"
        ],
        tags: ["多模态摘要", "成本优化", "去重"]
      },
      {
        id: "wl_4",
        platform: "wechat",
        platformLabel: "公众号 · 收藏同步",
        author: "前端与交互周刊",
        duration: "深度长文 · 6m",
        savedAgo: "已消化入库",
        title: "macOS 风格信息控制台设计准则：高密度工作台如何保持呼吸感",
        status: "digested",
        folder: "设计灵感 · 已归档",
        bullets: [
          "用柔和毛玻璃层级与单色强调色区分导航与工作区，避免卡片边框过重。",
          "高频操作放顶栏与行内，低频配置收进二级视图，保证首屏信息密度可控。"
        ],
        tags: ["界面设计", "工作台", "macOS"]
      }
    ],
    mcpLogs: [
      {
        time: "10:32:10",
        level: "L1",
        status: "ok",
        tool: "mcp.bilibili.sync_watch_later",
        req: '{ "folder": "watch_later", "limit": 10, "extract_subtitles": true }',
        res: '{ "synced": 3, "new_digests": 3, "latency_ms": 620 }'
      },
      {
        time: "10:18:44",
        level: "L2",
        status: "ok",
        tool: "mcp.xiaohongshu.move_to_collection",
        req: '{ "note_id": "xhs_9021", "target_board": "AI 产品设计" }',
        res: '{ "moved": true, "board_count": 18, "audit_id": "aud_2" }'
      },
      {
        time: "09:45:02",
        level: "L3",
        status: "blocked",
        tool: "mcp.xiaohongshu.post_comment",
        req: '{ "note_id": "xhs_9021", "text": "感谢分享干货，已收藏！" }',
        res: '{ "blocked": true, "reason": "L3_REQUIRES_HUMAN_APPROVAL" }'
      }
    ],
    imMessages: [
      {
        who: "bot",
        ch: "QQ",
        time: "21:00",
        text: "✨ [MindClip × AstrBot] 晚上好！你这周在 B站、小红书、抖音攒了 3 条「稍后再看」干货视频，其中抖音那条已经搁置 5 天啦。我先帮你压成了 30 秒速读卡：\n1) 《MCP 协议实战》— 核心是 L1/L2/L3 三级权限边界\n2) 《AI PM 知识闭环》— 用 7 日消化率衡量防吃灰效果",
        actions: ["📌 一键把 1 号归档进知识库", "🤖 让 MCP 帮我整理进 AI 精选夹", "⏰ 明晚 21:00 再提醒我"]
      }
    ],
    hooks: {}
  };

  function updateSidebarBadges() {
    const pendingCount = state.items.filter((x) => x.status === "pending").length;
    const wlBadge = document.querySelector("#navWatchLaterCount");
    if (wlBadge) wlBadge.textContent = String(pendingCount);
    const notesBadge = document.querySelector("#navNotesCount");
    if (notesBadge && window.MindClipDemoDB) notesBadge.textContent = String(window.MindClipDemoDB.notes.length);
  }

  function renderWatchLater() {
    const host = document.querySelector("#watchLaterRoot");
    if (!host) return;
    const pending = state.items.filter((x) => x.status === "pending").length;
    const digested = state.items.filter((x) => x.status === "digested").length;
    const rate = Math.round((digested / Math.max(1, state.items.length)) * 100);

    const list = state.items.filter((item) => {
      if (state.platform !== "all" && item.platform !== state.platform) return false;
      if (state.filter === "pending" && item.status !== "pending") return false;
      if (state.filter === "digested" && item.status !== "digested") return false;
      return true;
    });

    host.innerHTML = `
      <div class="mc-kpi-grid">
        <div class="mc-kpi"><strong>${pending} 条</strong><span>待消化「稍后再看」队列</span></div>
        <div class="mc-kpi"><strong>${digested + (window.MindClipDemoDB ? window.MindClipDemoDB.notes.length : 2)} 篇</strong><span>已沉淀个人知识资产卡</span></div>
        <div class="mc-kpi"><strong>${rate}%</strong><span>本周防吃灰消化率（实时联动）</span></div>
        <div class="mc-kpi"><strong>4 平台</strong><span>MCP 已接入（小红书 / B站 / 抖音 / 公众号）</span></div>
      </div>

      <div class="mc-bar">
        <div class="mc-pills">
          ${[["all", "全部平台"], ["bilibili", "B站"], ["xiaohongshu", "小红书"], ["douyin", "抖音"], ["wechat", "公众号"]].map(([k, l]) =>
            `<button type="button" class="mc-pill ${state.platform === k ? "active" : ""}" data-mc-plat="${k}">${l}</button>`
          ).join("")}
        </div>
        <div class="mc-pills">
          ${[["all", "全部状态"], ["pending", "待消化稍后再看"], ["digested", "已沉淀入库"]].map(([k, l]) =>
            `<button type="button" class="mc-pill ${state.filter === k ? "active" : ""}" data-mc-flt="${k}">${l}</button>`
          ).join("")}
        </div>
      </div>

      <div class="mc-feed-grid">
        ${list.map((it) => `
          <article class="mc-card ${it.status === "digested" ? "digested" : ""}">
            <div class="mc-meta-row">
              <span class="mc-tag">${esc(it.platformLabel)}</span>
              <span class="mc-tag ${it.status === "digested" ? "ok" : "warn"}">${it.status === "digested" ? "✓ 已沉淀入库" : esc(it.savedAgo)}</span>
            </div>
            <h3>${esc(it.title)}</h3>
            <div style="font-size:12px;color:var(--text-secondary)">创作者：${esc(it.author)} · 时长 ${esc(it.duration)} · 分组：${esc(it.folder)}</div>
            <div class="mc-digest-box">
              <strong style="color:var(--text-primary)">⚡ AI 30 秒多模态速读卡</strong>
              <ul>${it.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}</ul>
            </div>
            <div class="mc-actions">
              ${it.status === "pending"
                ? `<button type="button" data-mc-digest="${it.id}">✓ 标记已消化并沉淀入知识库</button>`
                : `<button type="button" class="secondary" data-mc-open-notes="1">查看知识资产库 →</button>`}
              <button type="button" class="secondary" data-mc-organize="${it.id}">🤖 MCP 归入精选夹</button>
              <button type="button" class="secondary" data-mc-nudge="${it.id}">⏰ 推给 AstrBot 提醒</button>
            </div>
          </article>
        `).join("")}
      </div>
    `;

    host.querySelectorAll("[data-mc-plat]").forEach((b) => b.addEventListener("click", () => { state.platform = b.dataset.mcPlat; renderWatchLater(); }));
    host.querySelectorAll("[data-mc-flt]").forEach((b) => b.addEventListener("click", () => { state.filter = b.dataset.mcFlt; renderWatchLater(); }));
    host.querySelectorAll("[data-mc-digest]").forEach((b) => b.addEventListener("click", () => digestItem(b.dataset.mcDigest)));
    host.querySelectorAll("[data-mc-organize]").forEach((b) => b.addEventListener("click", () => organizeViaMcp(b.dataset.mcOrganize)));
    host.querySelectorAll("[data-mc-nudge]").forEach((b) => b.addEventListener("click", () => nudgeItemToAstrBot(b.dataset.mcNudge)));
    host.querySelectorAll("[data-mc-open-notes]").forEach((b) => b.addEventListener("click", () => state.hooks.setActiveView?.("notes-library")));
    updateSidebarBadges();
  }

  async function digestItem(id) {
    const it = state.items.find((x) => x.id === id);
    if (!it || it.status === "digested") return;
    it.status = "digested";
    it.folder = "个人知识库 · 已消化";
    if (window.MindClipDemoDB) {
      window.MindClipDemoDB.notes.unshift({
        id: "note_" + Date.now(),
        title: it.title,
        platform: it.platform,
        author: it.author,
        url: `https://demo.mindclip.local/${it.id}`,
        tags: it.tags,
        summary: it.bullets.join(" "),
        anchors: it.bullets.map((b, i) => ({ id: "a_" + i, timeSec: (i + 1) * 45, label: `要点 0${i + 1}`, content: b })),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
      window.MindClipDemoDB.audit.unshift({
        id: "aud_" + Date.now(),
        timestamp: new Date().toISOString(),
        action: "knowledge.digest_archive",
        actor: "MindClip Watch Later",
        status: "success",
        detail: `已将「${it.title}」转为结构化知识卡并入库`
      });
      if (state.hooks.refreshNotes) await state.hooks.refreshNotes();
    }
    renderWatchLater();
  }

  function organizeViaMcp(id) {
    const it = state.items.find((x) => x.id === id);
    if (!it) return;
    it.folder = "AI 产品精选收藏夹 (MCP 自动归类)";
    state.mcpLogs.unshift({
      time: new Date().toTimeString().slice(0, 8),
      level: "L2",
      status: "ok",
      tool: `mcp.${it.platform}.move_to_collection`,
      req: JSON.stringify({ item_id: it.id, target_folder: "AI 产品精选收藏夹" }),
      res: JSON.stringify({ ok: true, moved: true, level: "L2_AUTO_AUDIT" })
    });
    renderWatchLater();
    renderMcpHub();
  }

  function nudgeItemToAstrBot(id) {
    const it = state.items.find((x) => x.id === id);
    if (!it) return;
    const ch = state.imChannel === "qq" ? "QQ" : "微信";
    state.imMessages.push({
      who: "bot",
      ch,
      time: new Date().toTimeString().slice(0, 5),
      text: `⏰ [稍后再看提醒] 你收藏的《${it.title}》已经准备好 30 秒速读卡：\n• ${it.bullets[0]}\n• ${it.bullets[1]}`,
      actions: ["📌 归档到知识库", "⏰ 今晚 21:30 再叫我"]
    });
    renderAstrBotIm();
    state.hooks.setActiveView?.("astrbot-im");
  }

  function renderMcpHub() {
    const host = document.querySelector("#mcpHubRoot");
    if (!host) return;
    host.innerHTML = `
      <div class="mc-adapter-grid">
        <div class="mc-adapter"><strong>小红书 MCP</strong><span>在线 · L1 采集 / L2 整理收藏夹</span></div>
        <div class="mc-adapter"><strong>B站 MCP</strong><span>在线 · L1 稍后再看 / L2 分组</span></div>
        <div class="mc-adapter"><strong>抖音 MCP</strong><span>在线 · L1 收藏提取 / L2 标签</span></div>
        <div class="mc-adapter"><strong>微信公众号</strong><span>在线 · L1 收藏长文同步</span></div>
        <div class="mc-adapter"><strong>AstrBot 网关</strong><span>在线 · QQ / 微信双向指令</span></div>
      </div>

      <div class="mc-split">
        <div>
          <div class="sectionHead" style="margin-bottom:10px">
            <h3 style="margin:0;font-size:15px">三级权限门控（AI 真实操作社交软件的安全边界）</h3>
          </div>
          <div class="mc-gate-list">
            <div class="mc-gate-item">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span class="mc-tag ok">L1 · 只读采集</span><strong>自动静默执行</strong></div>
                <div style="font-size:12px;color:var(--text-secondary)">允许 MCP 读取多平台收藏夹、稍后再看列表、视频字幕与关键帧，不修改任何线上状态。</div>
              </div>
              <span class="mc-tag ok">已放行</span>
            </div>
            <div class="mc-gate-item">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span class="mc-tag">L2 · 个人资产整理</span><strong>策略放行 + 全量审计</strong></div>
                <div style="font-size:12px;color:var(--text-secondary)">允许 MCP 真实操作你账号下的私密收藏夹：新建分类、移动视频归档、清理失效条目，每次动作写入审计日志。</div>
              </div>
              <button type="button" class="secondary" id="toggleL2Btn">${state.gates.L2 ? "已开启 · 点击暂停" : "已暂停 · 点击开启"}</button>
            </div>
            <div class="mc-gate-item">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px"><span class="mc-tag danger">L3 · 外部发布与互动</span><strong>默认锁定 · 强制人工二次审批</strong></div>
                <div style="font-size:12px;color:var(--text-secondary)">涉及公开评论、点赞转发或对外私信时，MCP 网关必须硬拦截并弹出审批确认，杜绝 Agent 越权社死。</div>
              </div>
              <span class="mc-tag danger">人工审批锁</span>
            </div>
          </div>

          <div class="sectionHead" style="margin:18px 0 10px">
            <h3 style="margin:0;font-size:15px">点击试跑 MCP 真实社交工具调用（JSON-RPC）</h3>
          </div>
          <div class="mc-actions">
            <button type="button" class="secondary" data-mcp-run="sync_bili">▶ L1 · 同步 B站稍后再看</button>
            <button type="button" class="secondary" data-mcp-run="org_xhs">▶ L2 · MCP 整理小红书收藏夹</button>
            <button type="button" class="secondary" data-mcp-run="digest_dy">▶ L1 · 提取抖音视频速读</button>
            <button type="button" data-mcp-run="comment_l3">🔒 测试 L3 · 触发对外评论审批拦截</button>
          </div>

          ${state.pendingApproval ? `
            <div class="mc-card" style="margin-top:14px;border-color:var(--orange)">
              <div class="mc-meta-row">
                <span class="mc-tag danger">⚠ L3 高危动作已拦截 · 等待人工放行</span>
                <span style="font-size:11px;color:var(--text-secondary)">Tool: ${esc(state.pendingApproval.tool)}</span>
              </div>
              <div style="font-size:13px;color:var(--text-primary)">AI 请求通过小红书 MCP 向笔记发布公开评论：「${esc(state.pendingApproval.text)}」</div>
              <div class="mc-actions">
                <button type="button" id="approveL3Btn">✓ 人工确认放行本次执行</button>
                <button type="button" class="secondary" id="rejectL3Btn">✕ 拒绝并记录审计</button>
              </div>
            </div>
          ` : ""}
        </div>

        <div>
          <div class="sectionHead" style="margin-bottom:10px">
            <h3 style="margin:0;font-size:15px">实时 MCP JSON-RPC 执行与门控日志</h3>
          </div>
          <div class="mc-console">
            ${state.mcpLogs.map((l) => `
              <div class="mc-console-line ${l.status === "blocked" ? "blocked" : l.status === "approved" ? "approved" : ""}">
                <div style="display:flex;justify-content:space-between;opacity:.8;margin-bottom:3px">
                  <span>[${esc(l.time)}] <strong>${esc(l.tool)}</strong></span>
                  <span>${esc(l.level)} · ${esc(l.status.toUpperCase())}</span>
                </div>
                <div style="color:#93c5fd">→ REQ: ${esc(l.req)}</div>
                <div style="color:${l.status === "blocked" ? "#fbbf24" : "#86efac"}">← RES: ${esc(l.res)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    host.querySelector("#toggleL2Btn")?.addEventListener("click", () => { state.gates.L2 = !state.gates.L2; renderMcpHub(); });
    host.querySelectorAll("[data-mcp-run]").forEach((b) => b.addEventListener("click", () => runMcpDemo(b.dataset.mcpRun)));
    host.querySelector("#approveL3Btn")?.addEventListener("click", () => resolveL3(true));
    host.querySelector("#rejectL3Btn")?.addEventListener("click", () => resolveL3(false));
  }

  function runMcpDemo(kind) {
    const time = new Date().toTimeString().slice(0, 8);
    if (kind === "sync_bili") {
      state.mcpLogs.unshift({ time, level: "L1", status: "ok", tool: "mcp.bilibili.sync_watch_later", req: '{ "folder": "watch_later", "with_ai_digest": true }', res: '{ "synced": 3, "new_cards": 1, "latency_ms": 480 }' });
    } else if (kind === "org_xhs") {
      if (!state.gates.L2) {
        state.mcpLogs.unshift({ time, level: "L2", status: "blocked", tool: "mcp.xiaohongshu.organize_collections", req: '{ "auto_group": true }', res: '{ "blocked": true, "reason": "L2_POLICY_PAUSED_BY_USER" }' });
      } else {
        state.mcpLogs.unshift({ time, level: "L2", status: "ok", tool: "mcp.xiaohongshu.organize_collections", req: '{ "move_unclassified": true, "target": "AI 产品精选" }', res: '{ "moved_count": 4, "audit_recorded": true }' });
      }
    } else if (kind === "digest_dy") {
      state.mcpLogs.unshift({ time, level: "L1", status: "ok", tool: "mcp.douyin.extract_video_digest", req: '{ "item_id": "wl_3", "mode": "asr+keyframes" }', res: '{ "bullets": 3, "saved_watch_time_sec": 255 }' });
    } else if (kind === "comment_l3") {
      state.pendingApproval = { tool: "mcp.xiaohongshu.post_comment", text: "这套 MCP 三级权限分层太清晰了，已用 MindClip 收进知识库！" };
      state.mcpLogs.unshift({ time, level: "L3", status: "blocked", tool: "mcp.xiaohongshu.post_comment", req: JSON.stringify({ text: state.pendingApproval.text }), res: '{ "intercepted": true, "awaiting_human_approval": true }' });
    }
    renderMcpHub();
  }

  function resolveL3(approved) {
    if (!state.pendingApproval) return;
    const time = new Date().toTimeString().slice(0, 8);
    state.mcpLogs.unshift({
      time,
      level: "L3",
      status: approved ? "approved" : "blocked",
      tool: state.pendingApproval.tool,
      req: JSON.stringify({ approval: approved ? "GRANTED_ONCE" : "REJECTED" }),
      res: approved ? '{ "executed": true, "comment_id": "cmt_demo_882" }' : '{ "aborted": true, "reason": "USER_REJECTED" }'
    });
    state.pendingApproval = null;
    renderMcpHub();
  }

  function renderAstrBotIm() {
    const host = document.querySelector("#astrbotImRoot");
    if (!host) return;
    const chLabel = state.imChannel === "qq" ? "QQ 机器人 (AstrBot 插件)" : "微信助手 (AstrBot 插件)";
    host.innerHTML = `
      <div class="mc-split">
        <div class="mc-card">
          <h3 style="margin-bottom:4px">AstrBot 多端消息网关配置</h3>
          <div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px">替代原本单一受限的桌面微信链路：将 MindClip 作为 AstrBot 插件运行，在你日常停留的 QQ / 微信里主动汇总收藏、推送「稍后再看」速读卡，并接收你的自然语言回传指令。</div>
          <div class="mc-pills" style="margin-bottom:10px">
            <button type="button" class="mc-pill ${state.imChannel === "qq" ? "active" : ""}" id="imChQq">🐧 QQ 机器人通道</button>
            <button type="button" class="mc-pill ${state.imChannel === "wechat" ? "active" : ""}" id="imChWx">💬 微信助手通道</button>
          </div>
          <div class="mc-digest-box">
            <strong style="color:var(--text-primary)">当前触发策略</strong>
            <ul>
              <li>每日 21:00 汇总搁置超过 48 小时的「稍后再看」视频（每次最多 3 条，防打扰）。</li>
              <li>每条推送自带 30 秒速读要点，支持在聊天窗口直接回复「归档」「稍后提醒」「让 MCP 分类」。</li>
              <li>所有由聊天指令触发的 MCP 社交操作依然严格走 L1/L2/L3 权限门控与审计。</li>
            </ul>
          </div>
          <div class="mc-actions" style="margin-top:12px">
            <button type="button" id="pushAstrDigestBtn">⚡ 立即模拟推送一条「稍后再看」速读提醒</button>
          </div>
        </div>

        <div class="mc-im-shell">
          <div class="mc-im-head">
            <span>${esc(chLabel)}</span>
            <span class="mc-tag ok">双向指令已连接</span>
          </div>
          <div class="mc-im-body" id="mcImBody">
            ${state.imMessages.map((m) => `
              <div class="mc-bubble ${m.who === "me" ? "me" : ""}">
                <div style="white-space:pre-line">${esc(m.text)}</div>
                <div style="font-size:11px;opacity:.7;margin-top:4px">${esc(m.ch)} · ${esc(m.time)}</div>
                ${m.actions?.length ? `<div class="mc-actions" style="margin-top:8px">${m.actions.map((a) => `<button type="button" class="secondary" data-im-act="${esc(a)}">${esc(a)}</button>`).join("")}</div>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    host.querySelector("#imChQq")?.addEventListener("click", () => { state.imChannel = "qq"; renderAstrBotIm(); });
    host.querySelector("#imChWx")?.addEventListener("click", () => { state.imChannel = "wechat"; renderAstrBotIm(); });
    host.querySelector("#pushAstrDigestBtn")?.addEventListener("click", () => {
      const ch = state.imChannel === "qq" ? "QQ" : "微信";
      const pending = state.items.filter((x) => x.status === "pending");
      const first = pending[0] || state.items[0];
      state.imMessages.push({
        who: "bot",
        ch,
        time: new Date().toTimeString().slice(0, 5),
        text: `📌 [MindClip 稍后再看速递] 你还有 ${pending.length} 条未消化收藏，优先推荐这条（${first.platformLabel}）：\n《${first.title}》\n• ${first.bullets[0]}`,
        actions: ["📌 归档到知识库", "🤖 让 MCP 帮我整理进精选夹", "⏰ 明晚 21:00 再叫我"]
      });
      renderAstrBotIm();
      const b = document.querySelector("#mcImBody"); if (b) b.scrollTop = b.scrollHeight;
    });
    host.querySelectorAll("[data-im-act]").forEach((btn) => btn.addEventListener("click", () => handleImReply(btn.dataset.imAct)));
  }

  function handleImReply(act) {
    const ch = state.imChannel === "qq" ? "QQ" : "微信";
    const time = new Date().toTimeString().slice(0, 5);
    state.imMessages.push({ who: "me", ch, time, text: act });
    const pendingFirst = state.items.find((x) => x.status === "pending");
    if (act.includes("归档") && pendingFirst) {
      digestItem(pendingFirst.id);
      state.imMessages.push({ who: "bot", ch, time, text: `✅ 已将《${pendingFirst.title}》沉淀进「知识资产库」，并更新你的本周防吃灰消化率！` });
    } else if (act.includes("MCP") && pendingFirst) {
      organizeViaMcp(pendingFirst.id);
      state.imMessages.push({ who: "bot", ch, time, text: `🤖 已通过 L2 MCP 工具将《${pendingFirst.title}》移入「AI 产品精选收藏夹」，审计日志已同步留痕。` });
    } else {
      state.imMessages.push({ who: "bot", ch, time, text: "⏰ 好的，已登记延后至明晚 21:00 再次轻推，免打扰时段不会打扰你。" });
    }
    renderAstrBotIm();
    const b = document.querySelector("#mcImBody"); if (b) b.scrollTop = b.scrollHeight;
  }

  window.MindClipV3 = {
    init(hooks) {
      state.hooks = { ...state.hooks, ...(hooks || {}) };
      renderWatchLater();
      renderMcpHub();
      renderAstrBotIm();
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => window.MindClipV3.init());
  } else {
    window.MindClipV3.init();
  }
})();
