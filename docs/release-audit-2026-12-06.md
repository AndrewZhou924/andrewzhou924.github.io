# 发布前检查 — 2026-12-06

检查对象：个人网站首页、论文详情页、导航与主题、发布配置和静态资源。检查起点为本地提交 69965e9。本次只修改本地网站仓库，未 push 或发布，未修改 GitHub profile 仓库。

## 结论

本次发现的确定性问题已修正。在已检查的范围内，没有剩余的发布阻断问题。论文记录的题名、作者顺序、年份和主会／workshop／技术报告分类已逐条对照原始来源；没有发现需要撤掉的论文。研究简介没有超出相应论文的贡献范围。

这不是对所有个人经历的独立认证，也不是论文实验复现。下文区分公开证据、本人确认和仍沿用既有资料的内容。

## 已修正的问题

| 问题 | 修正 |
| --- | --- |
| 生产模式自动推断出 /pages/AndrewZhou924 前缀，样式、图标和导航路径失效 | 明确设置根站点 baseurl 为空；重新构建并验证实际产物 |
| 两个历史备份页和一个模板页进入构建及 sitemap，其中含旧内容和失效资源 | 将三个源文件排除出发布；本地源文件保留 |
| NTTA、EOE、SATBench、VeriBench 缺少部分通讯作者标记 | 分别补齐 Zhun Zhong、Zhun Zhong、Anjiang Wei、Brando Miranda，依据原始论文 |
| AlphaApollo、AlphaDiana 未列出论文中的团队负责人及等贡献标记 | 增加 † 和相应 *；将图例统一为 Equal contribution / Team lead / Corresponding author |
| “Honorary degree” 容易被理解为名誉学位 | 按本人确认的荣誉学士学位，改为 Bachelor's degree with honours，并附中文名称 |
| Fellowship 的两位获奖者没有明确时间范围 | 按本人确认写为 one of two HKBU awardees in 2025 |
| NoRa 简介未限定研究情境 | 明确是 prompting examples 中的 noisy rationales |
| Learning to Evolve、VeriBench 只有 Scholar 条目链接 | 增加经过核对的官方 workshop 页面和对应 OpenReview 条目；首页指向官方 workshop 页面 |
| KGTuner YouTube 视频 ID 多出斜杠 | 修正视频参数；未声称已验证完整视频播放 |
| G-effect、NTTA、EOE 的机器之心链接已返回通用数据服务页面 | 移除三处链接，保留论文、代码和其他资源 |
| 论文详情页 SEO 描述保留旧姓名，分享标题缺少页面名称 | 移除过时姓名副本，使 Open Graph 标题与浏览器标题一致 |
| 论文图片替代文本为 “sym”，全部立即加载 | 为实际渲染的图片设置有意义的预览说明，启用 lazy loading 和 async decoding |
| 论文详情页加载不需要的旧脚本和 MathJax | 与首页一致关闭这些脚本 |
| 旧 Scholar 核对注释的数量已不适用于当前精选列表 | 改为说明精选记录及分类原则；删除重复锚点声明 |
| AdaProp 标题大小写不一致 | 按论文统一为 AdaProp |

## 论文核对

论文详情页共 34 条：27 篇会议／期刊论文、4 篇 workshop 论文、3 篇技术报告／预印本。首页精选 31 项，三个 More in this topic 列表分别为 5、8、4 项，按年份倒序。此前明确删除的 DyPO 和 Federated RL for WiFi 保持删除。

以下为本次使用的主要核对来源。题名变化按当前论文或正式出版版本处理，未用 arXiv 首次上传年份代替发表年份。

| 工作 | 当前分类 | 主要核对来源 |
| --- | --- | --- |
| CoDaPO | ICML 2026 | [正式论文集](https://proceedings.mlr.press/v306/zhou26ah.html) |
| Landscape of Thoughts | ICLR 2026 | [正式论文集](https://proceedings.iclr.cc/paper_files/paper/2026/hash/79201c5a56d6f39520fb8a06b1ec415c-Abstract-Conference.html) |
| RewardFlow | NeurIPS 2026 | [arXiv v3 及接收说明](https://arxiv.org/abs/2603.18859)、[会议目录](https://neurips.cc/Downloads/2026) |
| Multi-agent Communication | NeurIPS 2026 | [当前论文](https://arxiv.org/abs/2610.03769)、[会议目录](https://neurips.cc/Downloads/2026) |
| Spatial Harness | NeurIPS 2026 | [当前论文及作者注释](https://arxiv.org/html/2611.11344v1)、[会议目录](https://neurips.cc/Downloads/2026) |
| Multi-token Prediction | NeurIPS 2026 | [当前论文](https://arxiv.org/abs/2611.31966)、[会议目录](https://neurips.cc/Downloads/2026) |
| TACA | NeurIPS 2026 | [当前论文](https://arxiv.org/abs/2611.11330)、[会议目录](https://neurips.cc/Downloads/2026) |
| Deliberate Evolution | ICML 2026 | [正式论文集](https://proceedings.mlr.press/v306/pang26f.html) |
| RePO | ICLR 2026 | [正式论文集](https://proceedings.iclr.cc/paper_files/paper/2026/hash/6aef7804ba7374e447f2a74b8469543e-Abstract-Conference.html) |
| Co-rewarding | ICLR 2026 | [正式论文集](https://proceedings.iclr.cc/paper_files/paper/2026/hash/8587c39571f3e327725e2812749a9389-Abstract-Conference.html) |
| AR-Bench | ICML 2025 | [正式论文集](https://proceedings.mlr.press/v267/zhou25e.html) |
| ECON | ICML 2025 | [正式论文集](https://proceedings.mlr.press/v267/yi25c.html)、[原始论文作者页](https://arxiv.org/pdf/2506.08292) |
| SATBench | EMNLP 2025 | [ACL Anthology](https://aclanthology.org/2025.emnlp-main.1716/)、[作者页](https://aclanthology.org/2025.emnlp-main.1716.pdf) |
| G-effect | ICLR 2025 | [原始论文](https://arxiv.org/pdf/2502.19301) |
| NTTA | ICLR 2025 | [正式论文](https://openreview.net/attachment?id=iylpeTI0Ql&name=pdf)、[arXiv](https://arxiv.org/pdf/2502.14604) |
| Causal Reasoning | AAAI 2025 | [AAAI 原始论文](https://ojs.aaai.org/index.php/AAAI/article/download/33669/35824) |
| Physics Reasoner | COLING 2025 | [ACL Anthology](https://aclanthology.org/2025.coling-main.747/) |
| NoRa | NeurIPS 2024 | [正式论文](https://proceedings.neurips.cc/paper_files/paper/2024/file/dfaa29ed28dfa175bcc5e2a54aa199f8-Paper-Conference.pdf) |
| CoPA | NeurIPS 2024 | [正式论文](https://proceedings.neurips.cc/paper_files/paper/2024/file/1529a05fdff470f4e7c239c80d85e28e-Paper-Conference.pdf) |
| EOE | ICML 2024 | [正式论文集](https://proceedings.mlr.press/v235/cao24d.html)、[作者页](https://arxiv.org/pdf/2406.00806) |
| One-shot Subgraph Reasoning | ICLR 2024 | [当前正式论文集题名](https://proceedings.iclr.cc/paper_files/paper/2024/hash/c3eb94d149aea08c28505d1e5234a21a-Abstract-Conference.html) |
| Neural Atoms | ICLR 2024 | [正式论文集](https://proceedings.iclr.cc/paper_files/paper/2024/hash/8270bf9237b7d2c9a8dfce5488f000a4-Abstract-Conference.html) |
| Fairness Surrogates | TMLR 2024 | [发表版本](https://openreview.net/notes/edits/attachment?id=KgcshYq4OY&name=pdf) |
| RGIB | NeurIPS 2023 | [正式论文集](https://proceedings.neurips.cc/paper_files/paper/2023/hash/435986a8cc3e0667648df5d1c2d55c83-Abstract.html) |
| Graph Reconstruction Attacks | ICML 2023 | [正式论文](https://proceedings.mlr.press/v202/zhou23s/zhou23s.pdf) |
| AdaProp | KDD 2023 | [原始论文](https://arxiv.org/pdf/2205.15319) |
| KGTuner | ACL 2022 | [正式 PDF](https://aclanthology.org/2022.acl-long.194.pdf) |
| Learning to Evolve | ICML 2026 AI for Math Workshop | [官方 workshop poster](https://icml.cc/virtual/2026/82445) |
| CertJudge | ICML 2026 AI for Math Workshop | [七位作者的 workshop PDF](https://openreview.net/pdf/358feeff80febb0dbad411649db2ef9e26fe6947.pdf)、[Stanford SAIL 列表](https://www.robotics.stanford.edu/blog/icml-2026/) |
| VeriBench | ICML 2025 AI for Math Workshop | [官方 workshop poster](https://icml.cc/virtual/2025/52376)、[原始论文](https://openreview.net/pdf?id=rWkGFmnSNl) |
| DeepInception | NeurIPS 2024 SafeGenAI Workshop | [workshop 论文](https://openreview.net/pdf?id=bYa0BhKR4q) |
| AlphaApollo | 技术报告 | [当前记录](https://arxiv.org/abs/2510.06261)、[作者页](https://arxiv.org/pdf/2510.06261) |
| AlphaDiana | 技术报告 | [当前记录](https://arxiv.org/abs/2610.20675)、[作者页](https://arxiv.org/pdf/2610.20675) |
| Model Inversion Attacks survey | arXiv 预印本 | [当前记录及修订历史](https://arxiv.org/abs/2411.10023) |

特别处理的版本差异：

- Learning to Evolve 当前条目是六位作者的 ICML 2026 workshop 版本，对应 OpenReview qEe4ypDaQp。未替换成题名、作者和会场不同的早期 ICLR workshop 版本 WnZHbe1Gu0。
- VeriBench 保留原始 2025 workshop 版本，没有混用扩展后的 2026 版本。
- ECON 保留 Yi Xie：原始 PDF 支持该写法，未按倒置的检索元数据改名。
- One-shot Subgraph Reasoning 保留当前正式论文集题名；KGTuner 保留正式 PDF 题名，未采用其他版本的不同表述。

## 经历、报告与本人确认

- 博士毕业表述与 [TMLR Group 当前校友列表](https://bhanml.github.io/group.html) 一致。
- Stanford 访学身份与 [STAIR 的 Alumni & Visitors](https://stair.cs.stanford.edu/team/) 一致；该页面未给出 Jan–Jul 2025 的具体月份，月份沿用现有个人资料。
- Tsinghua 的 2021.01–2024.05 时间段与 [LARS Group](https://lars-group.github.io/pages/group.html) 一致；合作导师信息与现有个人资料及该组信息一致。
- [ACML tutorial 页面](https://trustworthy-machine-reasoning.github.io/acml26-tutorial.html) 确认题名、讲者、Melbourne 地点及 2026-12-01 日期；截至本次检查不属于未来活动。
- [PAKDD tutorial](https://trustworthy-machine-reasoning.github.io/pakdd26-tutorial.html) 和 [AAAI tutorial](https://trustworthy-machine-reasoning.github.io/aaai26-tutorial.html) 支持对应题名、会议、讲者及地点；没有声称独立核实了每一场受邀报告的全部日期。
- NeurIPS 2025 Top Reviewer 可在 [官方名单](https://neurips.cc/Conferences/2025/ProgramCommittee) 核对。
- HUST 荣誉学士学位、top 2% 和最高本科荣誉限定语，以及 2025 Fellowship 全校两位获奖者，由 Andrew 在本次会话明确确认。
- AlphaApollo、AlphaDiana、Model Inversion Attacks survey 三篇的 Bo Han 通讯作者标记，由 Andrew 在本次会话明确确认；未将未标注该信息的公开 PDF 描述为证明。
- 当前 reasoning-team 任职、招募范围、内部奖项、部分受邀报告和教学经历沿用 Andrew 提供或维护的资料。没有独立核实所有这些非公开细节。

## 构建、链接与排版验证

- Jekyll 生产模式本地构建成功；不依赖线上部署进行验证。
- 最终发布产物中的 113 处站内资源／锚点引用检查通过，无缺失文件、缺失目标或重复 ID。
- sitemap、canonical、Open Graph 标题、manifest 和根路径检查通过。历史备份／模板的 HTML 和原始 Markdown 均未进入产物。
- 首页与论文页各检查 10 个宽度 × 2 种主题，共 40 组：320、375、390、430、640、800、925、1024、1280、1440 CSS pixels。
- 生产产物另在 1440、390 两个宽度及两种主题下检查两页，共 8 组。
- 导航锚点未被固定顶栏遮挡；主题切换及刷新后的偏好保留正常；图片按主题显示，无未加载图片、横向溢出或检测到的文字容器溢出。
- 实际检查桌面首页、手机论文页、桌面和手机 research topic 截图。保留当前设计，没有再次改版。
- 生产浏览器检查未捕获到 JavaScript exception 或 HTTP 4xx/5xx 资源响应。
- 初始 130 个唯一外链中，128 个返回成功 HTTP 状态；CertJudge PDF 返回 403，LinkedIn 返回 999。成功 HTTP 状态不等于正文可访问：Scholar/OpenReview 部分页面是浏览器验证页，机器之心旧文章也有返回通用页面的情况。上述已失去文章内容的链接已移除；新 workshop 链接的内容已用官方来源核对。

## 检查范围的限制

Google Scholar 本次访问受到验证页限制，未声称重新完成全量 Scholar 对账。论文核对改用正式论文集、官方会议目录、原始论文和机构来源；部分检索工具无法打开的官方页面，通过普通公开 HTTP 获取完成核对，没有绕过登录或访问控制。

浏览器验证使用本机 Chrome 和移动视口模拟，未覆盖真实 iPhone／Safari／Firefox。未逐一播放全部历史视频，也未登录受限社交平台。暂存测试脚本和截图保存在本机预览目录；本报告留在已被构建排除的 docs 目录。

## 后续建议（未实施）

可以在网站仓库增加一个独立的发布检查脚本，将生产构建、根路径、站内链接和少量移动端检查固化。收益是避免“本地预览正常但生产路径失效”；代价是浏览器／Ruby 环境及断言需要随站点维护。当前未新增 CI、定时任务或外部服务。
