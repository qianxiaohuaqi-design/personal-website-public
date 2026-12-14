export interface ResearchPaper {
  id: string;
  title: string;
  enTitle?: string;
  venue: string;
  status: string;
  authorRole: string;
  domain: string;
  /** Verified PDF page-1 cover image under /media/research/ */
  coverImage?: string;
  coverAlt?: string;
  summary: string;
  keywords: string[];
  methods?: string[];
  disclosureNote: string;
  isPlaceholder?: boolean;
}

export const RESEARCH_PAPERS: ResearchPaper[] = [
  {
    id: 'R01',
    title: 'MethaDAS-Net：面向甲烷羽流分割的解码器辅助监督网络',
    enTitle: 'MethaDAS-Net: Decoder Auxiliary Supervision for Methane Plume Segmentation',
    venue: 'IEEE TGRS（审稿中）',
    status: '已投稿审稿中',
    authorRole: '共同第一作者（排第 1 · Chunyang Li†）',
    domain: '遥感深度学习 · 高光谱甲烷羽流分割',
    coverImage: '/media/research/methadas-net-cover.webp',
    coverAlt: 'MethaDAS-Net 论文首页封面',
    summary:
      '针对卫星甲烷羽流分割中前景稀疏、局部对比度弱与复杂羽流形态导致渐进解码阶段难以完整恢复前景的问题，基于 SingleNet 骨干提出双阶段解码器辅助监督方法 MethaDAS-Net，在两个中间解码阶段引入独立辅助分割头并结合归一化加权 Dice–Focal 目标联合优化，同时在推理阶段保留原主预测路径零额外开销。',
    keywords: ['EMIT 高光谱遥感', '甲烷羽流分割', '解码器辅助监督', '深度监督', '前景召回'],
    methods: [
      '在两个中间解码阶段挂载独立辅助预测头，经分辨率对齐后使用同一真实羽流掩膜进行直接像素级监督。',
      '构建归一化加权 Dice–Focal 联合训练目标，推理阶段仅保留主预测分支，不引入额外推理开销。',
      '系统开展监督位置消融、权重消融及假阳预算（FP-budget）回放评估，验证复杂羽流结构的前景召回增益。'
    ],
    disclosureNote: '稿件处于 IEEE TGRS 审稿阶段，仅展示论文首页封面与公开方法概览，不公开正文全文与未发表实验图表。'
  },
  {
    id: 'R02',
    title: 'SingleNet：甲烷增强引导的方向多尺度羽流分割网络',
    enTitle: 'SingleNet: Methane-Enhancement-Guided Directional Feature Learning for Plume Segmentation',
    venue: 'MDPI Applied Sciences（返修审稿中）',
    status: '已投稿审稿中',
    authorRole: '共同第一作者（排第 2 · Chunyang Li†）',
    domain: '遥感深度学习 · 输入与网络结构交互分析',
    coverImage: '/media/research/singlenet-cover.webp',
    coverAlt: 'SingleNet 论文首页封面',
    summary:
      '系统探究卫星甲烷羽流分割中「纯甲烷增强图」与「RGB + 甲烷增强」两类输入在不同网络结构下的真实增益差异，提出 SingleNet 及甲烷门控方向多尺度模块（MGD-MSB），揭示额外 RGB 信息的价值显著依赖于特征提取结构设计。',
    keywords: ['甲烷羽流分割', '甲烷增强特征', '方向多尺度模块', '输入-结构交互', 'EMIT MPDataset'],
    methods: [
      '提出甲烷门控方向多尺度模块（MGD-MSB），结合水平、垂直与局部卷积分支及甲烷证据空间门控机制自适应融合细长羽流特征。',
      '在严格受控的结构配置下对比纯甲烷增强与 RGB+增强输入，定量刻画 RGB 增益随模块结构变化的交互规律。',
      '在 EMIT 衍生的 MPDataset 上与多类分割基线开展受控评测，验证纯甲烷增强输入在定向特征学习下的有效性。'
    ],
    disclosureNote: '稿件处于返修审稿阶段，仅展示论文首页封面与公开方法概览，不公开正文全文与完整实验数据表。'
  },
  {
    id: 'R03',
    title: 'DS-HBV：复杂背景下可靠甲烷羽流分割的跨模态语义证据细化网络',
    enTitle:
      'DS-HBV: Cross-Modal Semantic Evidence Refinement for Reliable Methane Plume Segmentation in Complex Backgrounds',
    venue: 'CVPR 2027（审稿中）',
    status: '已投稿审稿中',
    authorRole: '第二作者',
    domain: '跨模态视觉 · 复杂背景甲烷羽流分割',
    coverImage: '/media/research/ds-hbv-cover.webp',
    coverAlt: 'DS-HBV 论文首页封面',
    summary:
      '面向卫星观测中复杂地表光谱与观测伪影极易引发假阳响应的难题，提出深度语义困难背景校验网络 DS-HBV，通过非对称多尺度编码、光谱条件局部上下文交互与候选引导深度语义校正协同兼顾弱羽流召回与背景误检抑制。',
    keywords: ['跨模态语义细化', '困难背景抑制', '局部上下文交互', 'EMIT / Sentinel-2', '甲烷羽流分割'],
    methods: [
      '非对称多尺度编码（AME）：按视觉上下文与局部光谱对比度的模态特性分别构建互补多尺度表征。',
      '光谱条件局部上下文交互（LCI）：以深层语义与光谱特征生成查询，定向检索局部 RGB 邻域上下文信息。',
      '候选引导深度语义校正（CGC）：结合细粒度多模态特征与软监督前景候选图，以带符号残差更新深层 token 抑制背景误报。'
    ],
    disclosureNote: '稿件处于 CVPR 2027 审稿阶段，仅展示投稿首页封面与公开方法概览，不公开未发表正文与实验图表。'
  },
  {
    id: 'R04',
    title: 'MICA：基于任务语义联合学习的跨传感器统一甲烷羽流分割',
    enTitle: 'MICA: Unified Cross-Sensor Methane Plume Segmentation via Task-Semantic Joint Learning',
    venue: 'IEEE TMM（审稿中）',
    status: '已投稿审稿中',
    authorRole: '第二作者',
    domain: '跨传感器联合学习 · 多源卫星遥感分割',
    coverImage: '/media/research/mica-cover.webp',
    coverAlt: 'MICA 论文首页封面',
    summary:
      '针对 EMIT（4 通道）与 Sentinel-2（12 波段）在光谱配置、空间采样和背景响应上的异构差异，提出跨传感器规范对齐网络 MICA，利用非配对、独立标注的多源遥感数据联合训练单一共享分割模型，并系统剖析前景原型对齐与传感器私有残差通道的权衡机制。',
    keywords: ['跨传感器联合学习', '前景原型对齐', '任务语义共享', 'EMIT / Sentinel-2', '甲烷羽流分割'],
    methods: [
      '设计传感器专属输入适配器与共享羽流分割主干，单次联合训练即可独立服务 EMIT 与 Sentinel-2 两种异构传感器推理。',
      '提出前景原型对齐配置（MICA-PlumeProto），在训练阶段对齐深层羽流前景原型而非无差别对齐全局背景统计量。',
      '系统对比全局统计对齐、原型对齐及传感器私有残差路径组合，阐明异构多源联合学习中共享与私有容量的分配效应。'
    ],
    disclosureNote: '稿件处于 IEEE TMM 审稿阶段，仅展示论文首页封面与公开方法概览，不公开正文全文与未发表实验图表。'
  },
  {
    id: 'R05',
    title: 'FOCUS-Net：面向卫星弱甲烷羽流恢复的编码端前景保持框架',
    enTitle: 'Hierarchical Encoding Limits the Recovery of Weak Methane Plumes from Satellite Observations',
    venue: 'IEEE TIP（已录用，待正式发布）',
    status: '已录用 · 待正式发布',
    authorRole: '第五作者',
    domain: '弱前景分割 · Mamba · 异构卫星遥感',
    coverImage: '/media/research/focus-net-cover.webp',
    coverAlt: 'FOCUS-Net 论文首页封面',
    summary:
      '针对标准层级编码器在反复下采样与归一化过程中容易衰减稀疏弱甲烷羽流线索的问题，提出编码端前景保持框架 FOCUS-Net，在进入全局建模与解码恢复前先行保持羽流前景信息，并在 EMIT、Sentinel-2 与 GF-5 三类异构卫星数据上完成系统验证。',
    keywords: ['弱前景分割', '编码端前景保持', 'Gate-guided Mamba', 'EMIT / Sentinel-2 / GF-5', 'Shapley 归因'],
    methods: [
      '在编码阶段结合多尺度候选增强、残差前景门控与深层监督门控对齐，缓解弱羽流信号随编码深度衰减的问题。',
      '在网络瓶颈处引入门控引导的 Mamba 全局建模模块，承接编码端保留的前景线索完成长程空间建模。',
      '结合通道消融、事后 Shapley 归因与表征深度可分性诊断，在 EMIT、Sentinel-2 与 GF-5 异构观测上验证跨传感器泛化能力。'
    ],
    disclosureNote: '论文已获 IEEE TIP 录用、尚待正式在线发布，当前展示论文首页封面与公开方法概览；正式 DOI 上线后可补挂原文入口。'
  }
];
