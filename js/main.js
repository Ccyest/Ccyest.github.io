/* ========================================
   i18n Translations
   ======================================== */

const i18n = {
  'nav.research':   { en: 'Research',  zh: '研究' },
  'nav.blog':       { en: 'Blog',      zh: '博客' },
  'nav.resume':     { en: 'Resume',    zh: '简历' },

  'hero.greeting':  { en: "Hello, I'm",          zh: '你好，我是' },
  'hero.desc':      { en: 'Member of Technical Staff at RadixArk. Ex-Salesforce Software Engineer. SGLang Maintainer. Core contributor to SGLang-Omni, focused on LLM inference serving, multi-GPU inference pipelines. Community dev‑rel, blog writer.',
                      zh: 'RadixArk Member of Technical Staff。前 Salesforce 软件工程师。SGLang 维护者。SGLang-Omni 核心贡献者。专注于 LLM 推理服务、多 GPU 推理流水线。社区开发者关系，博客创作。' },

  'research.title':    { en: 'Research Interests', zh: '研究方向' },
  'research.subtitle': { en: 'Focused on making large language models faster, cheaper, and more accessible.',
                         zh: '致力于让大语言模型更快、更省、更易用。' },

  'research.infra.title':    { en: 'LLM Infrastructure',       zh: 'LLM 基础设施' },
  'research.infra.subtitle': { en: 'Building serving frameworks for TTS / Omni model architectures',
                               zh: '构建面向 TTS / Omni 模型架构的服务框架' },
  'research.infra.item1':  { en: 'Request scheduling & batching',  zh: '请求调度与批处理' },
  'research.infra.item2':  { en: 'Prefix caching strategies',      zh: '前缀缓存策略' },
  'research.infra.item3':  { en: 'Multi-modal serving pipelines',  zh: '多模态服务流水线' },
  'research.infra.item4':  { en: 'Distributed inference systems',  zh: '分布式推理系统' },
  'research.infra.item5':  { en: 'GPU cluster orchestration',      zh: 'GPU 集群编排' },
  'research.infra.item6':  { en: 'Model deployment & system reliability', zh: '模型部署与系统可靠性' },
  'research.infra.short':  { en: 'Infrastructure',  zh: '基础设施' },

  'research.opt.title':    { en: 'Optimization & Benchmarking',    zh: '优化与基准测试' },
  'research.opt.subtitle': { en: 'Runtime optimization and GPU performance profiling',
                             zh: '运行时优化与 GPU 性能分析' },
  'research.opt.item1':  { en: 'CUDA Graph capture & optimization',  zh: 'CUDA Graph 捕获与优化' },
  'research.opt.item2':  { en: 'Sampler vectorization & tensorization', zh: '采样器向量化与张量化' },
  'research.opt.item3':  { en: 'Encoder-stage optimization (LRU caching, batched encoding)', zh: '编码器阶段优化（LRU 缓存、批量编码）' },
  'research.opt.item4':  { en: 'GPU profiling & benchmarking (H100 / H200 / H20)', zh: 'GPU 性能分析与基准测试 (H100 / H200 / H20)' },
  'research.opt.short':  { en: 'Optimization',      zh: '优化' },

  'blog.title':        { en: 'Blog & Videos',                    zh: '博客与视频' },
  'blog.subtitle':     { en: 'Thoughts on LLM systems, tutorials, and project updates.',
                         zh: '关于 LLM 系统的思考、教程与项目动态。' },
  'blog.empty':        { en: 'No posts yet. Check back soon!',
                         zh: '暂无文章，敬请期待！' },

  'resume.title':      { en: 'Resume',                  zh: '简历' },
  'resume.opensource':  { en: 'Open Source & Projects',  zh: '开源项目' },
  'resume.experience': { en: 'Work Experience',          zh: '工作经历' },
  'resume.education':  { en: 'Education',                zh: '教育经历' },
  'resume.skills':     { en: 'Skills',                   zh: '技能' },
  'resume.download':   { en: 'Download PDF',             zh: '下载 PDF' },
  'resume.skills.systems': { en: 'LLM Inference & Systems', zh: 'LLM 推理与系统' },
  'resume.skills.infra':   { en: 'Infra & Tools',           zh: '基础设施与工具' },
  'resume.skills.lang':    { en: 'Programming Languages',   zh: '编程语言' },

  'resume.oss1.date':  { en: 'April 2026 – Present',    zh: '2026年4月 – 至今' },
  'resume.oss1.title': { en: 'SGLang-Omni — Core Contributor',
                         zh: 'SGLang-Omni — 核心贡献者' },
  'resume.oss2.date':  { en: 'September 2025 – Present', zh: '2025年9月 – 至今' },
  'resume.oss2.title': { en: 'SGLang — Maintainer',
                         zh: 'SGLang — 维护者' },
  'resume.oss2.desc':  { en: 'Created and presented official SGLang tutorial videos (Diffusion, Cookbook). Expanded test coverage for OpenAI-compatible API endpoints across multiple PRs.',
                         zh: '制作并发布 SGLang 官方教程视频（Diffusion、Cookbook）。通过多个 PR 扩展了 OpenAI 兼容 API 端点的测试覆盖率。' },

  'resume.exp1.date':  { en: 'Aug 2026 – Present',      zh: '2026年8月 – 至今' },
  'resume.exp1.title': { en: 'Member of Technical Staff (MTS) — RadixArk',
                         zh: '技术团队成员 (MTS) — RadixArk' },
  'resume.exp1.desc':  { en: 'Develop the official SGLang course and write technical content for the SGLang blog. Support the SGLang developer community and deliver technical talks at industry conferences.',
                         zh: '开发 SGLang 官方课程，为 SGLang 博客撰写技术内容。支持 SGLang 开发者社区，并在行业会议上做技术分享。' },
  'resume.exp2.date':  { en: 'July 2025 – July 2026',   zh: '2025年7月 – 2026年7月' },
  'resume.exp2.title': { en: 'Software Engineer (AMTS) — Salesforce',
                         zh: '软件工程师 (AMTS) — Salesforce' },
  'resume.exp2.desc':  { en: 'Led Tableau Mobile end-to-end feature efforts. Delivered TabAgent, an embedded AI assistant for Tableau serving millions of users. Built a LangGraph AI agent automating bug-blitz processes, improving UX validation efficiency by 50%+.',
                         zh: '主导 Tableau Mobile 端到端功能开发。交付了 TabAgent——服务百万级用户的 Tableau 嵌入式 AI 助手。构建 LangGraph AI 代理自动化 bug-blitz 流程，提升 UX 验证效率 50%+。' },
  'resume.exp3.date':  { en: 'May 2024 – Aug 2024',     zh: '2024年5月 – 2024年8月' },
  'resume.exp3.title': { en: 'Software Engineer Intern — Salesforce',
                         zh: '软件工程实习生 — Salesforce' },
  'resume.exp3.desc':  { en: 'Implemented Tableau-Pulse features (React Native + Redux) shipping to 100k+ customers.',
                         zh: '实现了 Tableau-Pulse 功能（React Native + Redux），面向 10 万+ 客户发布。' },
  'resume.exp4.title': { en: 'Software Engineer Intern — RevArt',
                         zh: '软件工程实习生 — RevArt' },
  'resume.exp4.desc':  { en: 'Built an AI content assistant (ChatGPT APIs) generating social posts from artist prompts, reducing content-creation time by 80% and serving 10k+ artists.',
                         zh: '构建 AI 内容助手（ChatGPT API），根据艺术家提示生成社交帖子，减少 80% 内容创作时间，服务 1 万+ 艺术家。' },
  'resume.exp5.title': { en: 'AI Engineer Intern — Inspur Group',
                         zh: 'AI 工程实习生 — 浪潮集团' },
  'resume.exp5.desc':  { en: 'Deployed production-grade extraction models on cloud inference servers. Built a LangChain + Qwen agent to normalize heterogeneous EMR formats.',
                         zh: '在云推理服务器上部署生产级抽取模型。构建 LangChain + Qwen 代理规范化异构 EMR 格式。' },

  'resume.edu1.title': { en: 'B.A. Computer Science & Mathematics (Double Major)',
                         zh: '计算机科学与数学学士（双专业）' },
  'resume.edu1.place': { en: 'University of Virginia (UVA)',
                         zh: '弗吉尼亚大学 (UVA)' },
  'resume.edu1.honor': { en: 'Graduated with High Distinction.',
                         zh: '以优异成绩毕业 (High Distinction)。' },
};

/* ========================================
   Blog / Video Folders
   Each category is one folder on the page; order here is the order on screen
   and gives the folder its number (01, 02, ...).
   color tints the folder, its number, and the rule under its heading.
   ======================================== */

const categories = [
  {
    id: 'sgl',
    color: '#d9963f',
    label: { en: 'SGLang Optimizations', zh: 'SGLang 专属优化' },
    desc:  { en: 'How SGLang gets its speed: caching, memory, CUDA Graph, speculative decoding, and the Omni pipelines.',
             zh: 'SGLang 是怎么跑快的：缓存、显存、CUDA Graph、投机解码，以及 Omni 流水线。' }
  },
  {
    id: 'arch',
    color: '#6f8fb5',
    label: { en: 'Model Architecture', zh: '模型架构解读' },
    desc:  { en: 'Guided reads of new model architectures, and what they ask of the inference stack.',
             zh: '带着读新模型的架构，以及它们对推理栈提出的要求。' }
  },
  {
    id: 'notes',
    color: '#7fa07a',
    label: { en: 'Study Notes', zh: '通用学习笔记' },
    desc:  { en: 'Plain-words primers on the fundamentals: batching, GPU kernels, storage hardware.',
             zh: '用大白话讲基础：batching、GPU kernel、存储硬件。' }
  },
  {
    id: 'video',
    color: '#c97b6b',
    label: { en: 'Videos', zh: '视频合集' },
    desc:  { en: 'Tutorial videos recorded for the SGLang community.',
             zh: '为 SGLang 社区录制的教程视频。' }
  },
];

/* ========================================
   Blog / Video Post Data
   Add new posts here — they render automatically.
   cat is one of the category ids above: 'sgl' | 'arch' | 'notes' | 'video'.
   Keep posts newest first; each group lists them in this order.
   url is a string, or { en, zh } when the target page has per-language versions.
   ======================================== */

const posts = [
  {
    cat: 'notes',
    date: '2026-12-27',
    title: { en: 'SGLang vs. vLLM: Architecture, RL Co-Design, Live Benchmarks, and Trade-Offs',
             zh: 'SGLang 与 vLLM 的区别：代码架构、RL 生态、InferenceX 实测与选型指南' },
    desc:  { en: 'An evidence-based comparison of SGLang and vLLM V1 from upstream source code and live SemiAnalysis InferenceX benchmarks: batch and CUDA Graph execution, RadixTree vs. hashed-block prefix caching, Miles MoE RL co-design vs. TRL/enterprise ecosystems, and when to pick each engine. Includes five interactive diagrams.',
             zh: '基于最新上游源码与 SemiAnalysis InferenceX 实时评测数据的客观对比：批状态与 CUDA Graph 执行路径、RadixTree 与块哈希前缀缓存、Miles 大规模 MoE RL 协同与 TRL/企业云原生生态，以及两套引擎各自的真实优势与选型场景。含五张交互图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/sglang-vs-vllm/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/sglang-vs-vllm/' },
    tags: ['SGLang', 'vLLM', 'Visualized']
  },
  {
    cat: 'video',
    date: '2026-12-09',
    title: { en: 'Smaller Weights, Bigger Cache: NVFP4 and SGLang’s RadixAttention',
             zh: '更小的权重，更大的缓存：NVFP4 与 SGLang 的 RadixAttention' },
    desc:  { en: 'A demo on DGX Spark from NVIDIA Developer shows how NVFP4 frees up space for the KV cache and how SGLang’s RadixAttention reuses shared prefixes.',
             zh: 'NVIDIA Developer 在 DGX Spark 上演示如何用 NVFP4 为 KV 缓存腾出显存，以及 SGLang 的 RadixAttention 如何复用公共前缀。' },
    url: 'https://www.youtube.com/watch?v=iFnWNQbQLCQ',
    tags: ['NVFP4', 'RadixAttention', 'DGX Spark']
  },
  {
    cat: 'arch',
    date: '2026-12-04',
    title: { en: 'MiniMax-M4: A Walkthrough of the Technical Report, from MSA2 to the Inference Stack',
             zh: 'MiniMax-M4 技术报告导读：从 MSA2 到推理栈' },
    desc:  { en: 'A guided read of the MiniMax-M4 technical report: the MSA2 sparse attention, the MFlashKV cache on SSD, the inference stack, and the training and RL pipeline behind the model. Includes 14 interactive diagrams.',
             zh: '带着读一遍 MiniMax-M4 的技术报告：MSA2 稀疏注意力、放在 SSD 上的 MFlashKV 缓存、推理栈，以及模型背后的训练和 RL 流程。含 14 张交互图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/minimax-m4/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/minimax-m4/' },
    tags: ['MiniMax-M4', 'Sparse Attention', 'Visualized']
  },
  {
    cat: 'notes',
    date: '2026-12-01',
    title: { en: 'GPU Kernels Behind SGLang: GEMM, RMSNorm, GGUF, and How a Kernel Actually Runs',
             zh: 'SGLang 背后的 GPU kernel：大白话讲透 GEMM、RMSNorm、GGUF 和它的运行原理' },
    desc:  { en: 'A plain-words primer on the names around inference kernels: which ones are operators, which are file or number formats, and how one RMSNorm kernel maps onto GPU threads and memory. Includes six interactive diagrams.',
             zh: '用大白话讲清推理 kernel 周围的名词：哪些是算子，哪些是文件格式或数值格式，以及一个 RMSNorm kernel 怎样落到 GPU 的线程和内存上。含六张交互图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/kernel-basics/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/kernel-basics/' },
    tags: ['SGLang', 'Kernels', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-11-26',
    title: { en: 'The Evolution of the SGLang Runtime: An Overview of Its Optimizations, from RadixAttention to Agent Workloads',
             zh: 'SGLang runtime 的演进：从 RadixAttention 到 agent 负载的优化总览' },
    desc:  { en: 'Based on Ying Sheng\'s MIT lecture, in four parts: the original frontend and RadixAttention design, the cache rework for hybrid models and memory tiers, the execution path, and agent and RL workloads. What the runtime can infer, and what the application still has to declare. Includes 18 animated diagrams.',
             zh: '基于 Ying Sheng 的 MIT 讲座，分四部分：最初的前端与 RadixAttention 设计，为混合模型和多级内存重做的缓存，执行路径，以及 agent 和 RL 负载。哪些信息 runtime 能自己推断，哪些仍要由应用声明。含 18 张动画图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/sglang-runtime-evolution/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/sglang-runtime-evolution/' },
    tags: ['SGLang', 'Runtime', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-11-24',
    title: { en: 'HiSparse in SGLang: Up to 5× Throughput for Sparse Attention on Long Contexts',
             zh: 'SGLang HiSparse：稀疏注意力在长上下文下吞吐最高 5 倍' },
    desc:  { en: 'How sparse attention selects its top-k tokens, why the full KV cache still fills GPU memory, and how SGLang HiSparse keeps it in CPU memory behind a small hot buffer on the GPU. Includes five interactive diagrams.',
             zh: '稀疏注意力怎样选出 top-k 个 token，为什么完整 KV cache 仍然占满 GPU 显存，以及 SGLang HiSparse 怎样把它放到 CPU 内存、GPU 上只留一个小的 hot buffer。含五张交互图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/hisparse/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/hisparse/' },
    tags: ['SGLang', 'Sparse Attention', 'Visualized']
  },
  {
    cat: 'notes',
    date: '2026-10-26',
    title: { en: 'Storage Hardware Behind SGLang HiCache: HBM, DRAM, and SSDs',
             zh: 'SGLang HiCache 的存储硬件：HBM、DRAM 与 SSD 如何分工' },
    desc:  { en: 'From DRAM cells and HBM packaging to PCIe links and NAND flash: why each HiCache tier uses different hardware, and when restoring KV beats recomputation. Includes three interactive diagrams.',
             zh: '从 DRAM 存储单元、HBM 封装到 PCIe 链路与 NAND flash，解释 HiCache 每层的硬件选择，以及何时恢复 KV 比重算更划算。含三张交互图。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/hicache-storage/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/hicache-storage/' },
    tags: ['SGLang', 'Memory', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-09-11',
    title: { en: 'HiCache in SGLang: Hybrid-Model Caching with up to 15.5× Input Throughput',
             zh: 'SGLang HiCache：支持混合模型，输入吞吐最高达 15.5 倍' },
    desc:  { en: 'How SGLang HiCache evolved from retaining more KV to recovering complete model state: hierarchical storage, overlapped transfers, branch checkpoints, speculative draft recovery, and the tradeoff between host caching and temporary buffers.',
             zh: 'SGLang HiCache 如何从保留更多 KV 演进到恢复完整模型状态：分层存储、传输与计算重叠、分支 checkpoint、投机解码的 draft 恢复，以及 host 缓存与临时缓冲之间的取舍。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/hicache/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/hicache/' },
    tags: ['SGLang', 'KV Cache', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-09-09',
    title: { en: 'Unified Memory in SGLang: 1.9× as many prefixes retained, 37.9% less time for returning requests',
             zh: 'SGLang Unified Memory：前缀保留量 1.9 倍，重复请求耗时降低 37.9%' },
    desc:  { en: 'How SGLang shares GPU capacity between KV caches and recurrent states, moves pages without breaking references, and stops eviction when enough space is available. Interactive diagrams with release history and a controlled cache-pressure benchmark.',
             zh: 'SGLang 如何让 KV 缓存与循环状态共享 GPU 容量，搬移页面后保持引用有效，并在空间足够时停止驱逐。交互图解，附发布历史和受控缓存压力基准。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/unified-memory/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/unified-memory/' },
    tags: ['SGLang', 'Memory Management', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-08-26',
    title: { en: 'DFlash to DSpark: Speculative Decoding in SGLang',
             zh: 'DFlash 到 DSpark：SGLang 的投机解码两代演进' },
    desc:  { en: 'DFlash drafts a whole block in one forward with KV injection from the target; DSpark adds a sequential head and confidence-sized per-request verify budgets that SGLang replays as genuinely smaller CUDA graphs — and both are one-flag serving options for DeepSeek-V4. An interactive visualized tutorial.',
             zh: 'DFlash 靠 KV injection 一次 forward 起草一整块；DSpark 再加 sequential head 和按置信度定的逐请求验证预算，SGLang 把裁剪后的批次回放成真正更小的 CUDA graph。两者都是 DeepSeek-V4 上一个参数即开的 serving 选项。交互式可视化教程。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/dspark-speculative-decoding/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/dspark-speculative-decoding/' },
    tags: ['SGLang', 'Speculative Decoding', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-08-22',
    title: { en: 'Unified Radix Cache: One Tree for Hybrid Model Prefix Caching',
             zh: 'Unified Radix Cache：一棵树覆盖混合模型前缀缓存' },
    desc:  { en: 'SGLang runs hybrid-model prefix caching on one radix tree: FULL/SWA/MAMBA components vote out a safe reuse boundary on a shared token topology, with tiered HiCache and session-aware eviction on the same prefix identity. An interactive visualized tutorial.',
             zh: 'SGLang 把混合模型的前缀缓存收回一棵 radix 树：FULL/SWA/MAMBA 组件在共享 token 拓扑上投票出安全复用边界，HiCache 分层与会话感知驱逐建立在同一个前缀身份上。交互式可视化教程。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/unified-radix-cache/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/unified-radix-cache/' },
    tags: ['SGLang', 'Radix Cache', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-08-18',
    title: { en: 'Advanced CUDA Graph Techniques in SGLang',
             zh: 'SGLang 的 CUDA Graph 进阶' },
    desc:  { en: 'Breakable CUDA Graph, proposed and first open-sourced in SGLang, inserts eager breaks directly during capture; full CUDA Graph for prefill pins both dynamic dimensions with token buckets and zero-length sentinels. An interactive visualized tutorial.',
             zh: 'Breakable CUDA Graph 由 SGLang 提出并率先开源，通过在 capture 过程中直接插入 eager 断点，解决了靠编译器切图带来的启动慢、兼容性差的问题；prefill 的 full CUDA Graph 也一并展开。交互式可视化教程。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/breakable-cuda-graph/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/breakable-cuda-graph/' },
    tags: ['SGLang', 'CUDA Graph', 'Visualized']
  },
  {
    cat: 'arch',
    date: '2026-07-28',
    title: { en: 'Kimi K3: Architecture and SGLang Day-0 Support',
             zh: 'Kimi K3：架构与 SGLang Day-0 Support' },
    desc:  { en: 'From MHA to DeltaNet to KDA — how Kimi K3\'s hybrid architecture supports 2.8T parameters and a 1M context, and how SGLang runs K3 efficiently with a unified memory pool, chunked PP, and DCP. An interactive visualized tutorial.',
             zh: '从 MHA 到 DeltaNet 再到 KDA，详解不同注意力机制；Kimi K3 架构如何支撑 2.8T 参数 + 1M 上下文的混合架构；以及 SGLang 如何用统一显存池、chunked PP 和 DCP 把 K3 高效跑起来。交互式可视化教程。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/kimi-k3-day0-support/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/kimi-k3-day0-support/' },
    tags: ['SGLang', 'Kimi K3', 'Visualized']
  },
  {
    cat: 'notes',
    date: '2026-07-28',
    title: { en: 'Continuous Batching: From Static to Iteration-Level Scheduling',
             zh: 'Continuous Batching：从 static 到 iteration-level scheduling' },
    desc:  { en: 'A visual walkthrough of why static batching wastes GPU time and how continuous batching fixes it, with iteration-by-iteration comparisons. An interactive visualized tutorial.',
             zh: '通过可视化工具讲解 static batching 为什么浪费 GPU，以及 continuous batching 的优化方案，提供逐 iteration 对比。交互式可视化教程。' },
    url: { en: 'https://yichizhang.dev/AI-Infra-Visualized/en/lessons/continuous-batching/',
           zh: 'https://yichizhang.dev/AI-Infra-Visualized/lessons/continuous-batching/' },
    tags: ['SGLang', 'Batching', 'Visualized']
  },
  {
    cat: 'sgl',
    date: '2026-07-19',
    title: { en: 'Optimizing ASR Models to Transcribe 90-Minute Multi-Speaker Audio',
             zh: '优化 ASR 模型：转写 90 分钟多说话人音频' },
    desc:  { en: 'Bringing MOSS-Transcribe-Diarize to SGLang-Omni — the engineering behind transcribing and diarizing up to 90-minute multi-speaker audio: profiling, chunked prefill, CUDA Graph, async decode, and benchmarks.',
             zh: '将 MOSS-Transcribe-Diarize 引入 SGLang-Omni——转写并区分长达 90 分钟多说话人音频背后的工程实践：性能分析、分块预填充、CUDA Graph、异步解码与基准测试。' },
    url: 'blog/moss-td-asr.html',
    tags: ['SGLang', 'ASR', 'Optimization']
  },
  {
    cat: 'sgl',
    date: '2026-06-05',
    title: { en: 'Optimizing TTS Inference: Engineering Lessons from Profiling to Streaming in SGLang Omni',
             zh: '优化 TTS 推理：SGLang Omni 中从性能分析到流式传输的工程实践' },
    desc:  { en: 'A deep dive into optimizing the Higgs TTS pipeline — CUDA Graph migration, LRU caching for reference audio, and async GPU-CPU decode patterns for significant latency and throughput gains.',
             zh: '深入优化 Higgs TTS 流水线——CUDA Graph 迁移、参考音频 LRU 缓存、异步 GPU-CPU 解码模式，实现显著的延迟降低与吞吐提升。' },
    url: 'blog/tts-optimization.html',
    tags: ['SGLang', 'TTS', 'Optimization']
  },
  {
    cat: 'video',
    date: '2026-02-18',
    title: { en: 'SGLang Cookbook Full Tutorial: Your One-Click Model Deployment Guide',
             zh: 'SGLang Cookbook 完整教程：一键模型部署指南' },
    desc:  { en: 'A comprehensive walkthrough of SGLang runtime configuration, server deployment, and inference pipeline setup for production workloads.',
             zh: 'SGLang 运行时配置、服务器部署与推理流水线设置的全面教程，面向生产工作负载。' },
    url: 'https://www.youtube.com/watch?v=73815NLx2s4',
    tags: ['SGLang', 'Tutorial', 'Deployment']
  },
  {
    cat: 'video',
    date: '2025-12-11',
    title: { en: 'SGLang Diffusion: Open-Source High-Performance Inference for Image & Video Generation',
             zh: 'SGLang Diffusion：开源高性能图像与视频生成推理' },
    desc:  { en: 'Exploring SGLang\'s diffusion model serving capabilities for high-performance image and video generation inference.',
             zh: '探索 SGLang 的扩散模型服务能力，实现高性能图像与视频生成推理。' },
    url: 'https://www.youtube.com/watch?v=YwNrdtoYJnc',
    tags: ['SGLang', 'Diffusion', 'Tutorial']
  },
];

/* ========================================
   App State
   ======================================== */

let currentLang = localStorage.getItem('lang') || 'en';
let blogView = null;   // null: every folder closed · 'all' · or one category id

/* ========================================
   Theme Toggle
   ======================================== */

document.getElementById('theme-toggle').addEventListener('click', window.toggleTheme);

/* ========================================
   Language Toggle
   ======================================== */

function setLang(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  localStorage.setItem('lang', lang);

  document.getElementById('lang-toggle').textContent = lang === 'en' ? 'EN' : '中';

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var key = el.getAttribute('data-i18n');
    var entry = i18n[key];
    if (entry) {
      el.textContent = entry[lang] || entry.en;
    }
  });

  renderBlog();
}

document.getElementById('lang-toggle').addEventListener('click', function () {
  setLang(currentLang === 'en' ? 'zh' : 'en');
});

/* ========================================
   Blog Folders
   The section shows one folder per category. Opening a folder lays its posts
   out in a tray below; "All" opens every folder at once.
   ======================================== */

var FLY_BACK_MS = 230;
var viewToken = 0;
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function t(entry) {
  return entry[currentLang] || entry.en;
}

function postsIn(catId) {
  return posts.filter(function (p) { return p.cat === catId; });
}

function countLabel(cat, n) {
  if (currentLang === 'zh') return n + (cat.id === 'video' ? ' 个视频' : ' 篇文章');
  return n + (cat.id === 'video' ? ' video' : ' post') + (n === 1 ? '' : 's');
}

// Categories that have posts, in page order; a folder's number is its place here.
function shelf() {
  return categories.filter(function (c) { return postsIn(c.id).length > 0; });
}

function folderNo(cat) {
  var n = shelf().indexOf(cat) + 1;
  return (n < 10 ? '0' : '') + n;
}

function folderHtml(cat) {
  return '<button class="folder folder--' + cat.id + '" data-folder="' + cat.id + '" style="--fc:' + cat.color + '"'
    + ' aria-expanded="false" aria-controls="blog-panel">'
    + '<span class="folder-art">'
    + '<span class="f-back"><span class="f-no" aria-hidden="true">' + folderNo(cat) + '</span></span>'
    + '<span class="f-sheet f-sheet--1"></span>'
    + '<span class="f-sheet f-sheet--2"></span>'
    + '<span class="f-sheet f-sheet--3"></span>'
    + '<span class="f-front"><span class="f-label">' + t(cat.label) + '</span></span>'
    + '</span>'
    + '<span class="folder-meta">' + countLabel(cat, postsIn(cat.id).length) + '</span>'
    + '</button>';
}

function cardCover(url, category) {
  var attrs = 'class="bc-cover" alt="" loading="lazy" decoding="async"';
  if (category === 'video') {
    var path = 'assets/videos/' + new URL(url).searchParams.get('v');
    return '<img ' + attrs + ' src="' + path + '.jpg" data-fallback="' + path + '-fallback.jpg">';
  }
  var lesson = url.match(/\/lessons\/([^/]+)\/$/);
  var legacy = url.match(/^blog\/([^/]+)\.html$/);
  if (!lesson && !legacy) return '';
  var cover = lesson ? '/AI-Infra-Visualized/covers/' + lesson[1] : 'assets/covers/' + legacy[1];
  return '<img ' + attrs + ' src="' + cover + '.webp">';
}

document.getElementById('blog-panel').addEventListener('error', function (event) {
  var img = event.target;
  if (!img.matches('.bc-cover')) return;
  if (!img.dataset.fallback) {
    img.remove();
    return;
  }
  img.src = img.dataset.fallback;
  delete img.dataset.fallback;
}, true);

function cardHtml(p) {
  var tags = p.tags.map(function (tag) {
    return '<span class="bc-tag">' + tag + '</span>';
  }).join('');
  var badge = p.cat === 'video'
    ? '<span class="bc-type bc-type--video">' + (currentLang === 'zh' ? '视频' : 'Video') + '</span>'
    : '';

  var url = typeof p.url === 'string' ? p.url : (p.url[currentLang] || p.url.en);
  var isExternal = url.startsWith('http');
  var linkAttrs = isExternal ? ' target="_blank" rel="noopener"' : '';
  return '<a href="' + url + '" class="blog-card" data-cat="' + p.cat + '"' + linkAttrs + '>'
    + cardCover(url, p.cat)
    + '<div class="bc-top">'
    + badge
    + '<span class="bc-date">' + p.date + '</span>'
    + '</div>'
    + '<h3 class="bc-title">' + t(p.title) + '</h3>'
    + '<p class="bc-desc">' + t(p.desc) + '</p>'
    + '<div class="bc-tags">' + tags + '</div>'
    + '<span class="bc-paper" aria-hidden="true"></span>'
    + '</a>';
}

function groupHtml(cat) {
  var items = postsIn(cat.id);
  return '<div class="blog-group" style="--fc:' + cat.color + '">'
    + '<div class="bg-head">'
    + '<span class="bg-index" aria-hidden="true">' + folderNo(cat) + '</span>'
    + '<div class="bg-heading">'
    + '<h3 class="bg-title">' + t(cat.label) + '</h3>'
    + '<p class="bg-desc">' + t(cat.desc) + '</p>'
    + '</div>'
    + '<span class="bg-count">' + countLabel(cat, items.length) + '</span>'
    + '</div>'
    + '<div class="blog-grid">' + items.map(cardHtml).join('') + '</div>'
    + '</div>';
}

function panelHtml() {
  if (posts.length === 0) return '';
  if (!blogView) {
    return '<p class="blog-hint">'
      + (currentLang === 'zh' ? '点开一个收纳夹，看看里面的文章。' : 'Open a folder to see what’s inside.')
      + '</p>';
  }
  var groups = shelf()
    .filter(function (c) { return blogView === 'all' || c.id === blogView; })
    .map(groupHtml)
    .join('');
  return groups
    + '<button class="blog-collapse" data-view="folders">'
    + (currentLang === 'zh' ? '收起' : 'Collapse') + '<span aria-hidden="true"> ↑</span></button>';
}

function viewToggleHtml() {
  var zh = currentLang === 'zh';
  return '<button class="filter-btn" data-view="folders">' + (zh ? '收纳夹' : 'Folders') + '</button>'
    + '<button class="filter-btn" data-view="all">' + (zh ? '全部' : 'All')
    + '<span class="filter-count">' + posts.length + '</span></button>';
}

// Reflect blogView on the folders and the view pills without rebuilding
// them, so their CSS transitions run.
function syncControls() {
  var single = blogView && blogView !== 'all';
  document.getElementById('blog-folders').classList.toggle('has-open', !!single);
  document.querySelectorAll('#blog-folders .folder').forEach(function (f) {
    var open = blogView === 'all' || blogView === f.getAttribute('data-folder');
    f.classList.toggle('is-open', open);
    f.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('#blog-filters .filter-btn').forEach(function (b) {
    var active = (b.getAttribute('data-view') === 'all') === (blogView === 'all');
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', active);
  });
}

// Full rebuild, no motion: first paint and language switches.
function renderBlog() {
  viewToken++;
  document.getElementById('blog-filters').innerHTML = viewToggleHtml();
  document.getElementById('blog-folders').innerHTML = shelf().map(folderHtml).join('');
  document.getElementById('blog-panel').innerHTML = panelHtml();
  document.getElementById('blog-empty').style.display = posts.length ? 'none' : 'block';
  syncControls();
}

function folderMouth(catId) {
  var art = document.querySelector('#blog-folders .folder[data-folder="' + catId + '"] .folder-art');
  if (!art) return null;
  var r = art.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height * 0.3 };
}

// Offset from a card's resting place to the mouth of its folder.
function mouthOffset(card) {
  var mouth = folderMouth(card.getAttribute('data-cat'));
  if (!mouth) return null;
  var r = card.getBoundingClientRect();
  return { x: mouth.x - (r.left + r.width / 2), y: mouth.y - (r.top + r.height / 2) };
}

function tuckedTransform(card, i) {
  var off = mouthOffset(card);
  if (!off) return 'scale(0.9)';
  var tilt = (i % 2 ? 1 : -1) * (6 + (i % 3) * 4);
  return 'translate(' + off.x + 'px,' + off.y + 'px) scale(0.12) rotate(' + tilt + 'deg)';
}

// The path of one sheet leaving its folder: tossed up out of the mouth as a
// small sheet of paper, hanging for a moment, then dropping onto its place
// while it grows into the card, with a small settle on landing. Sampled into
// keyframes so the rise, the fall and the sideways drift can each have their
// own pacing.
var TOSS_END = 0.34;      // fraction of the flight spent going up
var LAND_AT = 0.88;       // touchdown; the rest is the settle

function flightFrames(off, i) {
  var side = i % 2 ? 1 : -1;
  var lift = 96 + (i % 3) * 30;                 // px above the mouth at the top
  var fan = side * (24 + (i % 4) * 22);         // px sideways by the top
  var spin = side * (14 + (i % 3) * 7);         // deg of tilt at the top
  var topX = off.x + fan;
  var topY = off.y - lift;
  var frames = [];

  function add(at, x, y, sx, sy, deg) {
    frames.push({
      offset: at,
      transform: 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px) '
        + 'rotate(' + deg.toFixed(2) + 'deg) scale(' + sx.toFixed(4) + ',' + sy.toFixed(4) + ')',
    });
  }

  var n, k, u, e;
  // Up: fast out of the mouth, slowing to a stop at the top.
  for (n = 10, k = 0; k < n; k++) {
    u = k / n;
    e = 1 - (1 - u) * (1 - u);
    var s1 = 0.1 + 0.1 * e;
    add(u * TOSS_END, off.x + fan * e, off.y - lift * e, s1, s1, spin * e);
  }
  // Down: gathering speed like a dropped sheet, straightening and growing.
  for (n = 18, k = 0; k <= n; k++) {
    u = k / n;
    var fall = u * u;
    var across = u * u * (3 - 2 * u);
    var s2 = 0.2 + 0.8 * Math.pow(u, 1.6);
    add(TOSS_END + u * (LAND_AT - TOSS_END), topX * (1 - across), topY * (1 - fall), s2, s2, spin * (1 - across));
  }
  // Settle: it gives a little under its own weight, then rests.
  add(LAND_AT + (1 - LAND_AT) * 0.4, 0, 5, 1.012, 0.984, 0);
  add(1, 0, 0, 1, 1, 0);
  return frames;
}

function flyOut(cards) {
  var step = cards.length > 8 ? 42 : 80;
  cards.forEach(function (card, i) {
    var off = mouthOffset(card);
    if (!off) return;
    var opts = { duration: 980, delay: i * step, fill: 'backwards', easing: 'linear' };
    card.animate(flightFrames(off, i), opts);
    card.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1 }], opts);
    // It is a blank sheet in the air and turns into the card as it lands.
    var paper = card.querySelector('.bc-paper');
    if (paper) {
      paper.animate([{ opacity: 1 }, { opacity: 1, offset: 0.66 }, { opacity: 0, offset: 0.94 }, { opacity: 0 }], opts);
    }
  });
}

function flyBack(panel, cards) {
  cards.forEach(function (card, i) {
    card.animate(
      [{ transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }, { transform: tuckedTransform(card, i), opacity: 0 }],
      { duration: FLY_BACK_MS, easing: 'cubic-bezier(0.5, 0, 0.85, 0.4)', fill: 'forwards' }
    );
    var paper = card.querySelector('.bc-paper');
    if (paper) paper.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FLY_BACK_MS * 0.6, fill: 'forwards' });
  });
  panel.querySelectorAll('.bg-head, .blog-collapse').forEach(function (el) {
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FLY_BACK_MS, fill: 'forwards' });
  });
}

// Keep the folders on screen: after opening when the tray would land below
// the fold, and after closing when the reader was deep in a long tray.
function keepFoldersInView() {
  var r = document.getElementById('blog-folders').getBoundingClientRect();
  var navH = nav.offsetHeight;
  var trayBelowFold = blogView && r.bottom > window.innerHeight * 0.7;
  if (trayBelowFold || r.top < navH) {
    document.getElementById('blog-filters').scrollIntoView({ block: 'start' });
  }
}

function setView(next) {
  if (next === blogView) return;
  var token = ++viewToken;
  var panel = document.getElementById('blog-panel');
  var animate = !reduceMotion.matches && typeof panel.animate === 'function';
  var oldCards = Array.prototype.slice.call(panel.querySelectorAll('.blog-card'));
  var startH = panel.getBoundingClientRect().height;

  blogView = next;
  syncControls();

  function swap() {
    if (token !== viewToken) return;
    panel.classList.toggle('is-entering', animate);
    panel.innerHTML = panelHtml();
    if (animate) {
      var endH = panel.getBoundingClientRect().height;
      panel.animate(
        [{ height: startH + 'px' }, { height: endH + 'px' }],
        { duration: 460, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      flyOut(Array.prototype.slice.call(panel.querySelectorAll('.blog-card')));
    }
    keepFoldersInView();
  }

  // Put the open tray's cards back in their folders before swapping.
  if (animate && oldCards.length) {
    flyBack(panel, oldCards);
    setTimeout(swap, FLY_BACK_MS);
  } else {
    swap();
  }
}

document.getElementById('blog').addEventListener('click', function (e) {
  var folder = e.target.closest('[data-folder]');
  if (folder) {
    var id = folder.getAttribute('data-folder');
    setView(blogView === id ? null : id);
    return;
  }
  var view = e.target.closest('[data-view]');
  if (view) setView(view.getAttribute('data-view') === 'all' ? 'all' : null);
});

/* ========================================
   Scroll Animations
   ======================================== */

var observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.anim-item').forEach(function (el) {
  observer.observe(el);
});

/* ========================================
   Navigation
   ======================================== */

var nav = document.getElementById('nav');
var navLinks = document.getElementById('nav-links');
var hamburger = document.getElementById('nav-hamburger');

window.addEventListener('scroll', function () {
  nav.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

hamburger.addEventListener('click', function () {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(function (link) {
  link.addEventListener('click', function () {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

/* ========================================
   Active Nav Link on Scroll
   ======================================== */

var sections = document.querySelectorAll('.section, .hero');

var navObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      var id = entry.target.id;
      navLinks.querySelectorAll('a').forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + id);
      });
    }
  });
}, { threshold: 0.3 });

sections.forEach(function (s) { navObserver.observe(s); });

/* ========================================
   Init
   ======================================== */

setLang(currentLang);
