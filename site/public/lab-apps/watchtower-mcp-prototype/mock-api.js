(() => {
  const realFetch = window.fetch.bind(window);
  const nowIso = () => new Date().toISOString();

  const db = {
    config: {
      allowRealNotifications: false,
      defaultIntervalMinutes: 15,
      dataDir: "sandbox://mindclip-demo/data",
      notifyChannel: "astrbot-bridge"
    },
    sources: [
      "agent-reach:xiaohongshu",
      "agent-reach:bilibili",
      "agent-reach:douyin",
      "agent-reach:wechat",
      "agent-reach:rss"
    ],
    tasks: [
      {
        id: "task_xhs_ai_pm",
        name: "小红书 · AI 产品与 Agent 干货收藏同步",
        enabled: true,
        profile: "production",
        sourceType: "agent-reach:xiaohongshu",
        targetType: "collection",
        target: "xhs:collections/ai-product-design",
        intervalMinutes: 15,
        notificationDeliveryMode: "single",
        notificationTemplate: "📌 [{author}] {title}\n30秒速读：{summary}\n{url}",
        lastRunAt: "2026-12-04T10:30:00Z",
        nextRunAt: "2026-12-04T11:00:00Z",
        lastStatus: "ok",
        pendingNotificationCount: 2,
        monitors: [{ label: "AI 产品设计收藏夹", target: "xhs:collections/ai-product-design" }]
      },
      {
        id: "task_bili_later",
        name: "B站 · 「稍后再看」防吃灰定时巡检",
        enabled: true,
        profile: "production",
        sourceType: "agent-reach:bilibili",
        targetType: "watch_later",
        target: "bili:me/watch-later",
        intervalMinutes: 30,
        notificationDeliveryMode: "single",
        notificationTemplate: "🎬 B站稍后再看提醒：{title}（{duration}）",
        lastRunAt: "2026-12-04T10:15:00Z",
        nextRunAt: "2026-12-04T10:45:00Z",
        lastStatus: "ok",
        pendingNotificationCount: 3,
        monitors: [{ label: "我的稍后再看队列", target: "bili:me/watch-later" }]
      },
      {
        id: "task_dy_mcp",
        name: "抖音 · 技术拆解短视频收藏自动摘要",
        enabled: true,
        profile: "production",
        sourceType: "agent-reach:douyin",
        targetType: "favorites",
        target: "douyin:me/favorites",
        intervalMinutes: 20,
        notificationDeliveryMode: "single",
        notificationTemplate: "⚡ 抖音知识提炼：{title}",
        lastRunAt: "2026-12-04T09:50:00Z",
        nextRunAt: "2026-12-04T10:50:00Z",
        lastStatus: "ok",
        pendingNotificationCount: 1,
        monitors: [{ label: "技术干货合集", target: "douyin:me/favorites" }]
      }
    ],
    modelConfigs: [
      {
        id: "mc_deepseek",
        name: "DeepSeek-V3（速读提炼与去噪主模型）",
        provider: "deepseek",
        baseUrl: "https://api.deepseek.com/v1",
        models: ["deepseek-chat"],
        enabled: true,
        isDefault: true
      },
      {
        id: "mc_qwen_vl",
        name: "Qwen2.5-VL（短视频关键帧与字幕多模态提取）",
        provider: "openai_compatible",
        baseUrl: "https://dashscope.aliyuncs.com/compatible-mode/v1",
        models: ["qwen-vl-max"],
        enabled: true,
        isDefault: false
      }
    ],
    aiReviewTasks: [
      {
        id: "rev_1",
        name: "短视频干货含金量双层审核（过滤营销号与重复搬运）",
        enabled: true,
        modelConfigId: "mc_deepseek",
        prompt: "剔除纯情绪煽动、无实操步骤的营销短视频；仅保留具备清晰框架、代码/工具实操或一手行业数据的内容进入稍后再看速读卡。",
        passCount: 42,
        rejectCount: 19,
        lastRunAt: "2026-12-04T10:30:00Z"
      }
    ],
    personas: [
      {
        id: "p_butler",
        name: "MindClip 知识管家（默认 SOUL）",
        description: "克制、结构化、先给结论再给证据。提醒「稍后再看」时绝不制造焦虑，永远先送上 30 秒提炼精华。",
        workspace: "sandbox://mindclip/personas/knowledge-butler",
        active: true,
        updatedAt: "2026-12-04T09:00:00Z"
      },
      {
        id: "p_pm",
        name: "AI 产品复盘搭档",
        description: "按「用户痛点 / 交互设计 / 商业权衡」三段式自动拆解收藏的竞品视频与小红书爆款笔记。",
        workspace: "sandbox://mindclip/personas/pm-partner",
        active: false,
        updatedAt: "2026-12-03T20:15:00Z"
      }
    ],
    notes: [
      {
        id: "note_1",
        title: "MCP 工具权限分级设计：为什么 Agent 操作社交软件必须区分 L1/L2/L3",
        platform: "bilibili",
        author: "AI工程架构笔记",
        url: "https://www.bilibili.com/video/BV1MindClipDemo01",
        tags: ["MCP", "Agent安全", "权限门控"],
        summary: "拆解了读（L1）、个人资产整理（L2）、外部公开写入（L3）三层边界，核心原则是外部发布必须锁在人工审批之后。",
        createdAt: "2026-12-03T18:20:00Z",
        updatedAt: "2026-12-04T09:10:00Z",
        anchors: [
          { id: "a1", timeSec: 48, label: "L1 只读采集边界", content: "采集收藏夹和稍后再看属于幂等读操作，可静默自动执行。" },
          { id: "a2", timeSec: 162, label: "L3 人工审批门控", content: "评论、转发、私信涉及对外社交信用，必须强制弹出人工放行确认。" }
        ]
      },
      {
        id: "note_2",
        title: "如何用 30 秒多模态速读卡终结「收藏即吃灰」",
        platform: "xiaohongshu",
        author: "产品思维实验室",
        url: "https://www.xiaohongshu.com/explore/demo02",
        tags: ["知识沉淀", "短视频摘要", "稍后再看"],
        summary: "把 12 分钟的长视频先压成 3 条结构化要点 + 关键时间戳，用户消化率从 12% 提升至 68% 以上。",
        createdAt: "2026-12-02T21:40:00Z",
        updatedAt: "2026-12-03T22:00:00Z",
        anchors: [
          { id: "a3", timeSec: 25, label: "防吃灰触发机制", content: "收藏超过 48 小时未看的内容自动进入 AstrBot 晚间轻推队列。" }
        ]
      }
    ],
    audit: [
      { id: "aud_1", timestamp: "2026-12-04T10:32:10Z", action: "mcp.bilibili.sync_watch_later", actor: "MindClip MCP (L1)", status: "success", detail: "同步 3 条新增「稍后再看」视频并生成 30 秒速读卡" },
      { id: "aud_2", timestamp: "2026-12-04T10:18:44Z", action: "mcp.xhs.organize_collections", actor: "MindClip MCP (L2)", status: "success", detail: "将 4 篇收藏笔记归入「AI 产品设计」分组" },
      { id: "aud_3", timestamp: "2026-12-04T09:45:02Z", action: "mcp.xhs.post_comment", actor: "MindClip MCP (L3)", status: "blocked", detail: "命中 L3 外部互动红线，已拦截并转交人工审批队列" },
      { id: "aud_4", timestamp: "2026-12-03T21:00:00Z", action: "astrbot.im.push_digest", actor: "AstrBot Plugin (QQ)", status: "success", detail: "推送晚间稍后再看速读卡，用户回复「归档到知识库」" }
    ]
  };

  window.MindClipDemoDB = db;

  function jsonRes(obj, status = 200) {
    return Promise.resolve(new Response(JSON.stringify(obj), {
      status,
      headers: { "Content-Type": "application/json; charset=utf-8" }
    }));
  }

  // Only catalogue entries can be previewed. Never forward requests or store credentials.
  const examples = new Map([
    ["deepseek", ["https://api.deepseek.com/v1", "deepseek-chat", "deepseek-reasoner"]],
    ["openai", ["https://api.openai.com/v1", "gpt-4o-mini", "gpt-4o"]],
    ["ollama", ["http://127.0.0.1:11434", "qwen2.5:0.5b"]],
    ["lm_studio", ["http://127.0.0.1:1234/v1", "local-model"]],
    ["moonshot", ["https://api.moonshot.cn/v1", "moonshot-v1-8k"]],
    ["zai", ["https://open.bigmodel.cn/api/paas/v4", "glm-4"]],
    ["volcengine", ["https://ark.cn-beijing.volces.com/api/v3", "demo-endpoint"]],
    ["cerebras", ["https://api.cerebras.ai/v1", "demo-model"]],
    ["openai_compatible", ["https://dashscope.aliyuncs.com/compatible-mode/v1", "qwen-vl-max"]],
    ["custom", ["https://example.com/v1", "demo-model"]]
  ]);
  let nextId = 1;
  function modelResponse(path, method, body) {
    const problem = (error) => jsonRes({ error }, 400);
    if (method === "GET" && !path) return jsonRes({ modelConfigs: db.modelConfigs });
    if (method !== "POST") return problem("演示版不支持此操作。");
    const deletion = path.match(/^\/([\w-]+)\/delete$/);
    if (deletion) {
      const id = deletion[1];
      const index = db.modelConfigs.findIndex(c => c.id === id);
      if (!body.confirmDelete || index < 0) return problem("请确认要删除的配置。");
      if (db.aiReviewTasks.some(task => task.modelConfigId === id)) return problem("该配置正在被示例审核任务使用。");
      db.modelConfigs.splice(index, 1);
      return jsonRes({ deleted: true });
    }
    const example = examples.get(body.provider);
    if (!example) return problem("请选择示例服务商。");
    const [baseUrl, ...models] = example;
    if (body.baseUrl && body.baseUrl.trim().replace(/\/$/, "") !== baseUrl) {
      return problem("仅支持示例地址。请清空 Base URL 后重试。");
    }
    if (path === "/fetch-models") return jsonRes({ models, simulated: true });
    const selected = path === "/test-model" ? [body.model] : body.models;
    if (!Array.isArray(selected) || !selected.length) return problem("请先载入示例并选择模型。");
    if (selected.some(name => !models.includes(name))) return problem("模型不在示例列表中，请载入示例并重新选择。");
    if (path === "/test-model") return jsonRes({ simulated: true, matched: true });
    if (path) return problem("演示版不支持此操作。");
    const existing = db.modelConfigs.find(c => c.id === body.id);
    if (body.id && !existing) return problem("找不到要编辑的配置。");
    const config = existing || { id: "mc_visitor_" + nextId++ };
    Object.assign(config, { name: body.name, provider: body.provider, baseUrl, models: selected });
    if (!existing) db.modelConfigs.unshift(config);
    return jsonRes({ modelConfig: config, created: !existing }, existing ? 200 : 201);
  }

  window.fetch = async function(input, init = {}) {
    const urlStr = typeof input === "string" ? input : (input?.url || "");
    const u = new URL(urlStr, location.origin);
    const p = u.pathname;
    const method = (init.method || "GET").toUpperCase();

    if (!p.startsWith("/api/")) {
      return realFetch(input, init);
    }

    let body = {};
    if (init.body && typeof init.body === "string") {
      try { body = JSON.parse(init.body); } catch {}
    }

    if (p === "/api/auth/status") return jsonRes({ required: false, authenticated: true, csrfToken: "mindclip-demo-csrf" });
    if (p === "/api/config") return jsonRes({ config: db.config });
    if (p === "/api/health") return jsonRes({ ok: true, status: "ok", mode: "mindclip-v3-demo", taskCount: db.tasks.length, enabledTaskCount: db.tasks.filter(t => t.enabled).length, pendingNotifications: 6, uptimeSec: 86420 });
    if (p === "/api/sources") return jsonRes({ sources: db.sources });
    if (p === "/api/tasks" && method === "GET") return jsonRes({ tasks: db.tasks });
    if (p === "/api/tasks" && method === "POST") {
      const t = { id: "task_" + Date.now(), ...body, lastRunAt: nowIso(), lastStatus: "ok", pendingNotificationCount: 0 };
      db.tasks.unshift(t);
      db.audit.unshift({ id: "aud_" + Date.now(), timestamp: nowIso(), action: "task.create", actor: "Web Admin", status: "success", detail: `新建监控任务：${t.name || t.id}` });
      return jsonRes({ task: t }, 201);
    }
    if (p.startsWith("/api/tasks/") && p.endsWith("/runs")) {
      return jsonRes({ runs: [{ id: "run_1", startedAt: "2026-12-04T10:30:00Z", status: "ok", itemsFetched: 6, itemsPassed: 4, durationMs: 1240 }] });
    }
    if (p.startsWith("/api/tasks/") && p.endsWith("/notifications-history")) {
      return jsonRes({ notifications: [{ id: "n1", sentAt: "2026-12-04T10:31:00Z", channel: "AstrBot · QQ", title: "稍后再看速读卡推送成功", status: "sent" }] });
    }
    if (p.startsWith("/api/tasks/") && p.includes("/notifications/")) {
      return jsonRes({ ok: true, blocked: false, preview: "📌 [MindClip × AstrBot] 本次同步发现 2 条高价值 AI 产品短视频，已生成 30 秒速读卡。" });
    }
    if (p === "/api/worker/run-due") {
      db.audit.unshift({ id: "aud_" + Date.now(), timestamp: nowIso(), action: "worker.run_due", actor: "MindClip Scheduler", status: "success", detail: "手动触发全部到期社交巡检任务（演示模式）" });
      return jsonRes({ ok: true, ran: db.tasks.length });
    }
    if (p === "/api/backup") return jsonRes({ ok: true, file: "sandbox://mindclip/backups/snapshot-demo.json" });
    const modelPath = "/api/ai-model-configs";
    if (p === modelPath || p.startsWith(modelPath + "/")) return modelResponse(p.slice(modelPath.length), method, body);
    if (p === "/api/ai-review-tasks") return jsonRes({ reviewTasks: db.aiReviewTasks });
    if (p === "/api/review/run") return jsonRes({ ok: true, reviewed: 5, passed: 3, rejected: 2 });
    if (p === "/api/personas") return jsonRes({ personas: db.personas });
    if (p === "/api/openclaw/agents") return jsonRes({ agents: [] });
    if (p === "/api/audit") return jsonRes({ entries: db.audit });
    if (p === "/api/notes" && method === "GET") return jsonRes({ notes: db.notes });
    if (p === "/api/notes" && method === "POST") {
      const note = { id: "note_" + Date.now(), title: body.title || "新建视听知识笔记", platform: body.platform || "bilibili", author: body.author || "创作者", url: body.url || "", tags: body.tags || ["稍后再看"], summary: body.summary || "", anchors: [], createdAt: nowIso(), updatedAt: nowIso() };
      db.notes.unshift(note);
      return jsonRes({ note }, 201);
    }
    if (p.startsWith("/api/notes/") && method === "GET" && !p.endsWith(".md")) {
      const id = p.split("/")[3];
      const note = db.notes.find(n => n.id === id) || db.notes[0];
      return jsonRes({ note });
    }
    if (p.startsWith("/api/notes/") && p.endsWith("/anchors") && method === "POST") {
      const id = p.split("/")[3];
      const note = db.notes.find(n => n.id === id);
      const anchor = { id: "anc_" + Date.now(), ...body };
      if (note) note.anchors.push(anchor);
      return jsonRes({ anchor }, 201);
    }
    if (p.startsWith("/api/notes/") && p.endsWith("/ai-assist")) {
      return jsonRes({ ok: true, suggestion: "AI 摘要提炼：核心方法论可归结为「统一接入 → 30 秒压缩 → AstrBot 定时唤醒 → 结构化沉淀」四步闭环。" });
    }
    if (p.startsWith("/api/notes/") && method === "DELETE") {
      const id = p.split("/")[3];
      db.notes = db.notes.filter(n => n.id !== id);
      return jsonRes({ ok: true });
    }
    return jsonRes({ ok: true });
  };
})();
