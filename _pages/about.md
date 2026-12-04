---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---
{% if site.google_scholar_stats_use_cdn %}
{% assign gsDataBaseUrl = "https://cdn.jsdelivr.net/gh/" | append: site.repository | append: "@" %}
{% else %}
{% assign gsDataBaseUrl = "https://raw.githubusercontent.com/" | append: site.repository | append: "/" %}
{% endif %}
{% assign url = gsDataBaseUrl | append: "google-scholar-stats/gs_data_shieldsio.json" %}

<span class='anchor' id='about-me'></span>

I am (Andrew) Zhanke Zhou, a Ph.D. student in the [TMLR Group](https://bhanml.github.io/group.html) at Hong Kong Baptist University, advised by [Prof. Bo Han](https://bhanml.github.io/).

My research advances **trustworthy machine reasoning with foundation models** to solve complex problems and accelerate scientific discovery. I study reasoning capability together with reliability, robustness, safety, interpretability, and computational cost.

# The Alpha Systems
{: #alpha-systems}

My current work centers on three complementary systems for **solving tasks, measuring results, and improving future performance**.

<div class="alpha-systems">
  <section class="alpha-system alpha-system--apollo" aria-labelledby="alpha-apollo-title">
    <p class="alpha-system__role">01 · Solve</p>
    <h2 id="alpha-apollo-title"><a href="https://alphaapollo.org/">AlphaApollo</a></h2>
    <p>Deep agentic reasoning across mathematics, software, biology, and robotics, combining models, tools, skills, and verifiable execution workflows.</p>
    <p class="alpha-system__links"><a href="https://alphaapollo.org/">Website</a> · <a href="https://github.com/tmlr-group/AlphaApollo">Code</a> · <a href="https://arxiv.org/abs/2510.06261">Paper</a></p>
  </section>
  <section class="alpha-system alpha-system--diana" aria-labelledby="alpha-diana-title">
    <p class="alpha-system__role">02 · Measure</p>
    <h2 id="alpha-diana-title"><a href="https://alphadiana.org/">AlphaDiana</a></h2>
    <p>Evaluate agents on verifiable reasoning tasks; compare models and harnesses through scores, resource use, failure diagnostics, and execution traces.</p>
    <p class="alpha-system__links"><a href="https://alphadiana.org/">Website</a> · <a href="https://github.com/tmlr-group/AlphaDiana">Code</a> · <a href="https://arxiv.org/abs/2610.20675">Paper</a></p>
  </section>
  <section class="alpha-system alpha-system--hebe" aria-labelledby="alpha-hebe-title">
    <p class="alpha-system__role">03 · Optimize</p>
    <h2 id="alpha-hebe-title"><a href="https://alphahebe.org/">AlphaHebe</a></h2>
    <p>Improve agent harnesses and models using task feedback, candidate evaluation, and version selection within a defined budget.</p>
    <p class="alpha-system__links"><a href="https://alphahebe.org/">Website</a> · <a href="https://github.com/tmlr-group/AlphaHebe">Code</a></p>
  </section>
</div>

Apollo produces solutions and execution evidence; Diana measures their quality and cost; Hebe uses feedback to improve the models and workflows used in subsequent runs.

# Other Research
{: #research}

- **Reasoning and learning:** reinforcement learning, tool use, and multi-agent coordination, including [CoDaPO](https://arxiv.org/abs/2606.07950), [RewardFlow](https://arxiv.org/abs/2603.18859), [Co-rewarding](https://openreview.net/forum?id=fDk95XPsCU), and [ECON](https://arxiv.org/abs/2506.08292).
- **Evaluation and understanding:** capability boundaries, robustness, and interpretability, including [AR-Bench](https://arxiv.org/abs/2506.08295), [NoRa](https://arxiv.org/abs/2410.23856), [Landscape of Thoughts](https://arxiv.org/abs/2503.22165), and [SATBench](https://aclanthology.org/2025.emnlp-main.1716/).
- **Scientific and structured reasoning:** molecular optimization, symbolic regression, spatial reasoning, and knowledge graphs, including [RePO](https://arxiv.org/abs/2603.05900), [Deliberate Evolution](https://arxiv.org/abs/2606.04360), [Spatial Harness](https://spatial-harness.github.io/), [Neural Atoms](https://arxiv.org/abs/2311.01276), and [AdaProp](https://arxiv.org/abs/2205.15319).

I lead the reasoning team in the TMLR Group. **We welcome collaborations with visiting Ph.D. students, research assistants, and undergraduate trainees.** Please email [Prof. Bo Han](mailto:bhanml@comp.hkbu.edu.hk) and [me](mailto:cszkzhou@comp.hkbu.edu.hk) to discuss opportunities.

# 📖 Education and Experience
- *2022.09 - present*, Ph.D. Student, TMLR Group, Hong Kong Baptist University, advised by [Prof. Bo Han](https://bhanml.github.io/).
- *2025.01 - 2025.07*, Visiting Student, STAIR Lab, Stanford University, advised by [Prof. Sanmi Koyejo](https://cs.stanford.edu/~sanmi/).
- *2021.01 - 2024.05*, Visiting Student, LARS Group, Tsinghua University, advised by [Prof. Quanming Yao](https://lars-group.github.io/) and [Prof. Yongqi Zhang](https://yzhangee.github.io/).
- *2017.09 – 2021.06*, B.E. in Electronics and Information Engineering (SeedClass), Huazhong University of Science and Technology.

# 📝 Core Publications

\* Co-first author, ✉️ Corresponding author.

Conference and journal papers appear below; [workshop papers](#workshop-papers) and [technical reports](#technical-reports) are listed separately. [Google Scholar](https://scholar.google.com/citations?user=GVXErr0AAAAJ&hl=en) provides the full publication record.

<!-- Publication status checked against all 42 Scholar records on 2026-12-05: 28 conference/journal papers and 5 workshop papers. Existing media links are retained. Preprint years are not used as venue years. -->


<!-- CoDaPO -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/CoDaPO.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

The Easy, the Hard, and the Learnable: Confidence and Difficulty-Adaptive Policy Optimization for LLM Reasoning.  
**Zhanke Zhou\***, Xiangyu Lu\*, Chentao Cao, Brando Miranda, Tongliang Liu, Bo Han✉️, Sanmi Koyejo  
ICML 2026.
[[paper]](https://arxiv.org/abs/2606.07950)
[[code]](https://github.com/tmlr-group/CoDaPO)
<!-- [[slides]]() -->
<!-- [[poster]]() -->
</div>
</div>

<!-- Landscape of thoughts -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/Landscape.png' alt="sym" width="100%"></div></div>
<!-- <img src='/_pages/data/poster-landscape.png' alt="sym" width="100%"></div></div> -->
<div class='paper-box-text' markdown="1">

Landscape of Thoughts: Visualizing the Reasoning Process of Large Language Models.  
**Zhanke Zhou\***, Zhaocheng Zhu\*, Xuan Li\*, Mikhail Galkin, Xiao Feng, Sanmi Koyejo, Jian Tang, Bo Han✉️  
ICLR 2026.
<!-- on Reasoning and Planning for Large Language Models. -->
[[paper]](https://arxiv.org/abs/2503.22165)
[[code]](https://github.com/tmlr-group/landscape-of-thoughts)
[[website]](https://landscape-of-thoughts.github.io/)
[[tutorial]](https://www.youtube.com/watch?v=Zb8CfYxSvik)
[[slides]](/_pages/data/slides-landscape.pdf)
[[poster]](/_pages/data/poster-landscape.pdf)
<!-- [[EN-video]]() -->
[[CN-video]](https://www.bilibili.com/video/BV1uVdgBSE34/?t=1872)
[[CN-blog]](https://mp.weixin.qq.com/s/KC39I5XOwhSN4Jo8e3g12A)
[[twitter]](https://x.com/zhankezhou/status/1942730655034675426)
</div>
</div>

<!-- ICML 2025 AR-Bench -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/AR-Bench.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

From Passive to Active Reasoning: Can Large Language Models Ask the Right Questions under Incomplete Information?  
**Zhanke Zhou\***, Xiao Feng\*, Zhaocheng Zhu, Jiangchao Yao, Sanmi Koyejo, Bo Han✉️  
ICML 2025.
[[paper]](https://arxiv.org/abs/2506.08295)
[[code]](https://github.com/tmlr-group/AR-Bench)
[[slides]](https://docs.google.com/presentation/d/1lFvnGzM6QsVUFlOe_CM6WqX8qPnNMtMkoefObJv4FAA/edit?usp=sharing)
[[poster]](/_pages/data/poster-ARBench.pdf)
[[EN-video]](https://recorder-v3.slideslive.com/?share=102661&s=59c868a3-9715-4031-a690-6128a9befc18)
[[CN-video]](https://www.bilibili.com/video/BV1i4KozXETv/)
[[CN-blog]](https://mp.weixin.qq.com/s/zU8HcZ1q9Dt0KfTRPNcowg)
<!-- [[twitter]]() -->
</div>
</div>

<!-- NeurIPS 2024 - NoRa -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <img src='/_pages/data/figures/NoRa.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-NoRa.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Can Language Models Perform Robust Reasoning in Chain-of-thought Prompting with Noisy Rationales?  
**Zhanke Zhou**, Rong Tao, Jianing Zhu, Yiwen Luo, Zengmao Wang, Bo Han✉️  
NeurIPS 2024.
[[paper]](https://arxiv.org/abs/2410.23856)
[[code]](https://github.com/tmlr-group/NoisyRationales)
[[slides]](/_pages/data/slides-NoRa.pdf)
[[poster]](/_pages/data/poster-NoRa.pdf)
[[EN-video]](https://recorder-v3.slideslive.com/#/share?share=95130&s=5b5533e4-0c3e-45a1-83a7-87a2fd7b4f54)
[[CN-video]](https://www.bilibili.com/video/BV1vaUNYTEr3/?t=4700)
[[CN-blog]](https://mp.weixin.qq.com/s/7igsb3yOW5UYd_Ox47Q0wA)
[[twitter]](https://x.com/tmlrgroup/status/1877546137395278231)
</div>
</div>

# 📝 Selected Publications

## 2026

<!-- Scholar: mB3voiENLucC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

RewardFlow: Can Action-Level Reward Be Estimated from State-Graph Topology in Agentic RL?  
Xiao Feng, Bo Han, **Zhanke Zhou**, Jiaqi Fan, Jiangchao Yao, Ka Ho Li, Dahai Yu, Michael Kwok-Po Ng  
NeurIPS 2026.  
[[paper]](https://arxiv.org/abs/2603.18859)
[[code]](https://github.com/tmlr-group/RewardFlow)

</div>
</div>

<!-- Scholar: kRWSkSYxWN8C -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Bayes-Sufficient Compression Is Not Enough: How Does Communication Help Multi-Agent Systems?  
Yi Xie, **Zhanke Zhou**, Yi Fan, Yong Ge, Bo Han, Bo Liu  
NeurIPS 2026.  
[[paper]](https://arxiv.org/abs/2610.03769)

</div>
</div>

<!-- Scholar: bnK-pcrLprsC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Spatial Harness: Grounding Spatial Reasoning in Executable World States with Physics Engines.  
Chentao Cao\*, **Zhanke Zhou\***, Sangni Duan, Bo Han✉️, Hang Li  
NeurIPS 2026.  
[[paper]](https://arxiv.org/abs/2611.11344)
[[website]](https://spatial-harness.github.io/)

</div>
</div>

<!-- Scholar: Mojj43d5GZwC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

On the Information Loss of Multi-Token Prediction: Origin and Solution.  
Tangyu Jiang, **Zhanke Zhou**, Haodi Wang, Yiu-ming Cheung, Xiaohua Jia, Bo Han  
NeurIPS 2026.  
[[paper]](https://arxiv.org/abs/2611.31966)

</div>
</div>

<!-- Scholar: XiVPGOgt02cC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

When Credit Turns Against Tools: Transition-Aware Credit Assignment in Agentic Reinforcement Learning.  
Xiangyu Lu, **Zhanke Zhou**, Jiazhe Ning, Chentao Cao, Jiangchao Yao, Bo Han  
NeurIPS 2026.  
[[paper]](https://arxiv.org/abs/2611.11330)

</div>
</div>


<!-- Deliberate Evolution -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/DeliberateEvolution.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Deliberate Evolution: Agentic Reasoning for Sample-Efficient Symbolic Regression with LLMs  
Xinyu Pang\*, **Zhanke Zhou\***, Xuan Li, Fangrui Lv, Shanshan Wei, Sen Cui, Bo Han, Changshui Zhang✉️  
ICML 2026.
[[paper]](https://arxiv.org/abs/2606.04360)
[[code]](https://github.com/Xinyu-Pang/Deliberate-Evolution)

</div>
</div>

<!-- RePO -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/RePO.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Reference-Guided Policy Optimization for Molecular Optimization via LLM Reasoning.  
Xuan Li, **Zhanke Zhou**, Zongze Li, Jiangchao Yao, Yu Rong, Lu Zhang, Bo Han✉️  
ICLR 2026.
[[paper]](https://arxiv.org/abs/2603.05900)
[[code]](https://github.com/tmlr-group/RePO)
</div>
</div>

<!-- Scholar: ZeXyd9-uunAC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Co-rewarding: Stable Self-supervised RL for Eliciting Reasoning in Large Language Models.  
Zizhuo Zhang\*, Jianing Zhu\*, Xinmu Ge\*, Zihua Zhao\*, **Zhanke Zhou**, Xuan Li, Xiao Feng, Jiangchao Yao✉️, Bo Han✉️  
ICLR 2026.  
[[paper]](https://openreview.net/forum?id=fDk95XPsCU)
[[code]](https://github.com/tmlr-group/Co-rewarding)

</div>
</div>

## 2025

<!-- Scholar: 4TOpqqG69KYC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

SATBench: Benchmarking LLMs' Logical Reasoning via Automated Puzzle Generation from SAT Formulas.  
Anjiang Wei\*, Yuheng Wu\*, Yingjia Wan, Tarun Suresh, Huanmi Tan, **Zhanke Zhou**, Sanmi Koyejo, Ke Wang, Alex Aiken  
EMNLP 2025.  
[[paper]](https://aclanthology.org/2025.emnlp-main.1716/)
[[code]](https://github.com/Anjiang-Wei/SATBench)

</div>
</div>

<!-- ICML 2025 ECON -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/ECON.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

From Debate to Equilibrium: Belief-Driven Multi-Agent LLM Reasoning via Bayesian Nash Equilibrium.  
Yi Xie\*, **Zhanke Zhou\***, Chentao Cao, Qiyu Niu, Tongliang Liu, Bo Han✉️  
ICML 2025.
[[paper]](https://arxiv.org/abs/2506.08292)
[[code]](https://github.com/tmlr-group/ECON)
[[slides]](https://drive.google.com/file/d/1CgjI5oxIYN7NqTaSSCPpSQxyGL3bBE6J/view)
[[poster]](/_pages/data/poster-ECON.pdf)
[[EN-video]](https://drive.google.com/file/d/1NvKsT6J57R_OlkYvC1qRoOqdhyd8R4bG/view)
[[CN-video]](https://www.bilibili.com/video/BV1i4KozXETv/?t=5108)
<!-- [[CN-blog]]() -->
<!-- [[twitter]]() -->
</div>
</div>


<!-- ICLR 2025 - G-effect -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/G-effect.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Rethinking LLM Unlearning Objectives: A Gradient Perspective and Go Beyond.  
Qizhou Wang, Jin Peng Zhou, **Zhanke Zhou**, Saebyeol Shin, Bo Han✉️, Kilian Q. Weinberger  
ICLR 2025.
[[paper]](https://arxiv.org/abs/2502.19301)
[[code]](https://github.com/tmlr-group/G-effect)
[[poster]](/_pages/data/poster-GEffect.pdf)
<!-- [[EN-video]]() -->
<!-- [[CN-video]]() -->
[[CN-blog]](https://www.jiqizhixin.com/articles/2025-04-28-10)
<!-- [[twitter]]() -->
</div>
</div>

<!-- ICLR 2025 - NTTA -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/NTTA.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Noisy Test-Time Adaptation in Vision-Language Models.  
Chentao Cao, Zhun Zhong, **Zhanke Zhou**, Tongliang Liu, Yang Liu, Kun Zhang, Bo Han✉️  
ICLR 2025.
[[paper]](https://arxiv.org/abs/2502.14604)
[[code]](https://github.com/tmlr-group/ZS-NTTA)
<!-- [[slides]](/_pages/data/slides-.pdf) -->
[[poster]](/_pages/data/poster-NTTA.pdf)
<!-- [[EN-video]]() -->
<!-- [[CN-video]]() -->
[[CN-blog]](https://www.jiqizhixin.com/articles/2024-07-01-16)
<!-- [[twitter]]() -->
</div>
</div>


<!-- Scholar: kNdYIx-mwKoC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Eliciting Causal Abilities in Large Language Models for Reasoning Tasks.  
Yajing Wang, Zongwei Luo✉️, Jingzhe Wang, **Zhanke Zhou**, Yongqiang Chen, Bo Han  
AAAI 2025.  
[[paper]](https://ojs.aaai.org/index.php/AAAI/article/view/33669)

</div>
</div>

<!-- Scholar: 3fE2CSJIrl8C -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Physics Reasoner: Knowledge-Augmented Reasoning for Solving Physics Problems with Large Language Models.  
Xinyu Pang, Ruixin Hong, **Zhanke Zhou**, Fangrui Lv, Xinwei Yang, Zhilong Liang, Bo Han, Changshui Zhang  
COLING 2025.  
[[paper]](https://aclanthology.org/2025.coling-main.747/)

</div>
</div>

## 2024

<!-- Cross-domain Finetuning -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/CoPA.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Mind the Gap Between Prototypes and Images in Cross-domain Finetuning.  
Hongduan Tian, Feng Liu, **Zhanke Zhou**, Tongliang Liu, Chengqi Zhang, Bo Han✉️  
NeurIPS 2024.
[[paper]](https://arxiv.org/abs/2410.12474)
[[code]](https://github.com/tmlr-group/CoPA)
[[CN-video]](https://www.bilibili.com/video/BV1vaUNYTEr3/?t=629)
<!-- [[CN-blog]]() -->
<!-- [[twitter]]() -->
</div>
</div>


<!-- ICML - EOE -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <img src='/_pages/data/figures/EOE.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-EOE.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Envisioning Outlier Exposure by Large Language Models for Out-of-Distribution Detection.  
Chentao Cao, Zhun Zhong, **Zhanke Zhou**, Yang Liu, Tongliang Liu, Bo Han✉️  
ICML 2024.
[[paper]](https://arxiv.org/abs/2406.00806)
[[code]](https://github.com/tmlr-group/EOE/)
[[slides]](./_pages/data/slides-EOE.pdf)
[[poster]](/_pages/data/poster-EOE.pdf)
[[CN-video]](https://www.bilibili.com/video/BV1k4421X7zK?t=1272.0)
[[CN-blog]](https://www.jiqizhixin.com/articles/2024-07-01-16)
</div>
</div>

<!-- ICLR 2024 - One-shot-subgraph -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <div class="badge">ICLR 2024</div> -->
<!-- <img src='/_pages/data/figures/one-shot-subgraph.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-one-shot-subgraph.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Less is More: One-shot Subgraph Reasoning on Large-scale Knowledge Graphs.  
**Zhanke Zhou**, Yongqi Zhang, Jiangchao Yao, Quanming Yao, Bo Han✉️  
ICLR 2024.
[[paper]](https://arxiv.org/abs/2403.10231.pdf)
[[code]](https://github.com/tmlr-group/one-shot-subgraph)
[[slides]](/_pages/data/slides-one-shot-subgraph.pdf)
[[poster]](/_pages/data/poster-one-shot-subgraph.pdf)
[[EN-video]](https://iclr.cc/virtual/2024/poster/18681)
</div>
</div>


<!-- ICLR 2024 - Neural Atoms -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <div class="badge">ICLR 2024</div> -->
<!-- <img src='/_pages/data/figures/neural-atoms.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-neural-atoms.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Neural Atoms: Propagating Long-range Interaction in Molecular Graphs   
through Efficient Communication Channel.  
Xuan Li\*, **Zhanke Zhou\***, Jiangchao Yao, Yu Rong, Lu Zhang, Bo Han✉️  
ICLR 2024.
[[paper]](https://arxiv.org/abs/2311.01276.pdf)
[[code]](https://github.com/tmlr-group/NeuralAtom)
[[slides]](/_pages/data/slides-neural-atoms.pdf)
[[poster]](/_pages/data/poster-neural-atoms.pdf)
[[EN-video]](https://iclr.cc/virtual/2024/poster/19172)
[[CN-video]](https://www.bilibili.com/video/BV1qH4y1L7mb/?share_source=copy_web&vd_source=65ec14228a98f635bf0406f14c7f8660&t=5342)  
</div>
</div>

<!-- TMLR 2024 - Fairness Surrogate -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/fairness.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Understanding Fairness Surrogate Functions in Algorithmic Fairness.  
Wei Yao\*, **Zhanke Zhou\***, Zhicong Li, Bo Han, Yong Liu✉️  
TMLR 2024.
[[paper]](https://arxiv.org/abs/2310.11211.pdf)
[[code]](https://github.com/yw101004244/Understanding-Fairness-Surrogate-Functions)
</div>
</div>


## 2023

<!-- NeurIPS 2023 - RGIB -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <div class="badge">NeurIPS 2023</div> -->
<!-- <img src='/_pages/data/figures/RGIB.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-RGIB.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Combating Bilateral Edge Noise for Robust Link Prediction.  
**Zhanke Zhou**, Jiangchao Yao✉️, Jiaxu Liu, Xiawei Guo, Quanming Yao,  
Li He, Liang Wang, Bo Zheng, Bo Han✉️  
NeurIPS 2023.
[[paper]](https://arxiv.org/abs/2311.01196.pdf)
[[code]](https://github.com/tmlr-group/RGIB)
[[slides]](/_pages/data/slides-RGIB.pdf)
[[poster]](/_pages/data/poster-RGIB.pdf)
[[EN-video]](https://slideslive.com/39010502/combating-bilateral-edge-noise-for-robust-link-prediction?ref=search-presentations)
[[CN-video]](https://www.bilibili.com/video/BV1cQ4y1x76L/?t=4490)
[[CN-blog]](https://mp.weixin.qq.com/s/0GypXaICRLrJFywLpdW8bA)  
</div>
</div>


<!-- ICML 2023 - MC-GRA -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <div class="badge">ICML 2023</div> -->
<!-- <img src='/_pages/data/figures/MCGRA.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-GRA.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

On Strengthening and Defending Graph Reconstruction Attack with Markov Chain Approximation.  
**Zhanke Zhou**, Chenyu Zhou, Xuan Li, Jiangchao Yao✉️, Quanming Yao, Bo Han✉️  
ICML 2023.
[[paper]](https://arxiv.org/abs/2306.09104.pdf)
[[code]](https://github.com/tmlr-group/MC-GRA)
[[slides]](/_pages/data/slides-GRA.pdf)
[[poster]](/_pages/data/poster-GRA.pdf)
[[EN-video]](https://slideslive.com/39003755/on-strengthening-and-defending-graph-reconstruction-attack-with-markov-chain-approximation?ref=search-presentations)
[[CN-video]](https://www.bilibili.com/video/BV1ag4y1Q7ye/?t=7945)
[[CN-blog]](https://mp.weixin.qq.com/s/hKSEMuNx6-g5SXfLjveDlw)  
</div>
</div>


<!-- KDD 2023 - AdaProp -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <div class="badge">KDD 2023</div> -->
<!-- <img src='/_pages/data/figures/AdaProp.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/poster-AdaProp.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Adaprop: Learning Adaptive Propagation for Graph Neural Network Based Knowledge Graph Reasoning.  
Yongqi Zhang\*, **Zhanke Zhou\***, Quanming Yao✉️, Xiaowen Chu, Bo Han  
KDD 2023.
[[paper]](https://arxiv.org/abs/2205.15319.pdf)
[[code]](https://github.com/LARS-research/AdaProp)
[[slides]](/_pages/data/slides-AdaProp.pdf)
[[poster]](/_pages/data/poster-AdaProp.pdf)
[[EN-video]](https://www.youtube.com/watch?v=4YggNGOcTOk)
[[CN-video]](https://www.bilibili.com/video/BV1EP411p7fP/?t=2078)  
</div>
</div>

## 2022

<!-- ACL 2022 - KGTuner -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/KGTuner.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

KGTuner: Efficient Hyper-parameter Search for Knowledge Graph Learning.  
Yongqi Zhang, **Zhanke Zhou**, Quanming Yao✉️, Yong Li  
ACL 2022 (long paper).
[[paper]](https://arxiv.org/abs/2205.02460.pdf)
[[code]](https://github.com/LARS-research/KGTuner)
[[slides]](/_pages/data/slides-KGTuner.pdf)
[[poster]](/_pages/data/poster-KGTuner.pdf)
[[EN-video]](https://www.youtube.com/watch?v=wSbJKPtUNjo/&t=1h52m)
[[CN-blog]](https://mp.weixin.qq.com/s/Pt9j7Zm0ujVQHzt650zYvA)  
</div>
</div>

## 2020

<!-- Scholar: 9yKSN-GCB0IC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Enhancing WiFi Multiple Access Performance with Federated Deep Reinforcement Learning.  
Lyutianyang Zhang, Hao Yin, **Zhanke Zhou**, Sumit Roy, Yaping Sun  
VTC2020-Fall.  
[[paper]](https://ieeexplore.ieee.org/document/9348485/)
[[arXiv]](https://arxiv.org/abs/2102.07019)

</div>
</div>

# Workshop Papers
{: #workshop-papers}

<!-- Scholar: g5m5HwL7SMYC; use the Scholar workshop record, not the differently titled ICLR workshop version. -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

Learning to Evolve: Open-ended Molecular Optimization with Progress-shaped RL.  
Xuan Li, **Zhanke Zhou**, Zongze Li, Jiangchao Yao, Tongliang Liu, Bo Han  
ICML 2026 · 3rd AI for Math Workshop: Toward Self-Evolving Scientific Agents.  
[[Scholar]](https://scholar.google.com/citations?view_op=view_citation&user=GVXErr0AAAAJ&citation_for_view=GVXErr0AAAAJ:g5m5HwL7SMYC)

</div>
</div>


<!-- Scholar: M05iB0D1s5AC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

CertJudge: Evaluating Lean Formal-Code With Falsifiable Properties.  
Ethan S. Hersch\*, Brando Miranda\*, Elyas Obbad, Srivatsava Daruru, **Zhanke Zhou**, Kirill Acharya, Sanmi Koyejo  
ICML 2026 · 3rd AI for Math Workshop: Toward Self-Evolving Scientific Agents.  
[[paper]](https://openreview.net/pdf?id=xmHP3UhGQ8)

</div>
</div>


<!-- Scholar: aqlVkmm33-oC; abbreviated author list follows the 2025 record. -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

VeriBench: End-to-End Formal Verification Benchmark for AI Code Generation in Lean 4.  
Brando Miranda, **Zhanke Zhou**, Allen Nie, et al.  
ICML 2025 · 2nd AI for Math Workshop.  
[[Scholar]](https://scholar.google.com/citations?view_op=view_citation&user=GVXErr0AAAAJ&citation_for_view=GVXErr0AAAAJ:aqlVkmm33-oC)

</div>
</div>


<!-- Scholar: 9ZlFYXVOiuMC -->
<div class="paper-box paper-box--text-only">
<div class="paper-box-text" markdown="1">

DyPO: Dynamic Policy Optimization for Multi-Turn Interactive Reasoning.  
Xiao Feng, Bo Han✉️, **Zhanke Zhou**, Jiaqi Fan, Jiangchao Yao, Ka Ho Li, Dahai Yu, Michael Kwok-Po Ng  
ICML 2025 · Workshop on Programmatic Representations for Agent Learning.  
[[paper]](https://openreview.net/pdf?id=OWDBiMKYdo)

</div>
</div>


<!-- DeepInception -->
<div class='paper-box'><div class='paper-box-image'><div>
<!-- <img src='/_pages/data/figures/DeepInception.png' alt="sym" width="100%"></div></div> -->
<img src='/_pages/data/figures/DeepInception.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

DeepInception: Hypnotize Large Language Model to Be Jailbreaker.  
Xuan Li\*, **Zhanke Zhou\***, Jianing Zhu\*, Jiangchao Yao, Tongliang Liu, Bo Han✉️  
NeurIPS 2024 SafeGenAI Workshop.
[[paper]](https://arxiv.org/abs/2311.03191.pdf)
[[code]](https://github.com/tmlr-group/DeepInception)
<!-- [[website]](https://deepinception.github.io/) -->
[[slides]](./_pages/data/slides-DeepInception.pdf)
[[twitter]](https://twitter.com/Jianing9810/status/1721894260231098812)
[[CN-video]](https://www.bilibili.com/video/BV16N4y1i7Rw/?t=2477)
[[CN-blog]](https://mp.weixin.qq.com/s/PufSBheCrJsjzkC4LD20Nw)
[[DeepTech]](https://mp.weixin.qq.com/s/kN_tmAADSHLHEbgNB7Z3Ng)
</div>
</div>

# Technical Reports and Preprints
{: #technical-reports}

<!-- AlphaApollo -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/AlphaApollo.png' alt="AlphaApollo system overview" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

AlphaApollo: A System for Deep Agentic Reasoning.  
**Zhanke Zhou**, Chentao Cao, Xiao Feng, Xuan Li, Zongze Li, Xiangyu Lu, Jiangchao Yao,  
Weikai Huang, Tian Cheng, Jianghangfan Zhang, Tangyu Jiang, Linrui Xu, Yiming Zheng,  
Brando Miranda, Tongliang Liu, Sanmi Koyejo, Masashi Sugiyama, Bo Han✉️  
arXiv:2510.06261. Technical report.
[[paper]](https://arxiv.org/abs/2510.06261)
[[code]](https://github.com/tmlr-group/AlphaApollo)
[[website]](https://alphaapollo.org/)
<!-- [[slides]]() -->
<!-- [[poster]]() -->
<!-- [[EN-video]]() -->
<!-- [[CN-video]]() -->
<!-- [[CN-blog]]() -->
<!-- [[twitter]]() -->
</div>
</div>

<!-- AlphaDiana -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/AlphaDiana.png' alt="AlphaDiana system overview" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

AlphaDiana: A Measurement System for Agents in Verifiable Reasoning Tasks.  
**Zhanke Zhou**, Zongze Li, Weikai Huang, Xuan Li, Chentao Cao, Xiao Feng, Xiangyu Lu,  
Jinbo Hu, Yi Xie, Nico Pelleriti, Shiyang Liu, Menghan Lu, Max Zimmer, Brando Miranda,  
Jiangchao Yao, Bo Liu, Sanmi Koyejo, Sebastian Pokutta, Bo Han✉️  
arXiv:2610.20675. Technical report.
[[paper]](https://arxiv.org/abs/2610.20675)
[[code]](https://github.com/tmlr-group/AlphaDiana)
[[website]](https://alphadiana.org/)

</div>
</div>

<!-- Arxiv 2024 - Model Inversion Attacks -->
<div class='paper-box'><div class='paper-box-image'><div>
<img src='/_pages/data/figures/MIA-survey.png' alt="sym" width="100%"></div></div>
<div class='paper-box-text' markdown="1">

Model Inversion Attacks: A Survey of Approaches and Countermeasures.  
**Zhanke Zhou\***, Jianing Zhu\*, Fengfei Yu\*, Xuan Li, Xiong Peng, Tongliang Liu, Bo Han✉️  
arXiv 2024. Survey preprint.
[[paper]](https://arxiv.org/abs/2411.10023)
[[code]](https://github.com/AndrewZhou924/Awesome-model-inversion-attack)
<!-- [[slides]]() -->
<!-- [[poster]]() -->
<!-- [[EN-video]]() -->
<!-- [[CN-video]]() -->
[[CN-blog]](https://mp.weixin.qq.com/s/9B5tFIFfDpu0njeTGBGWxQ)
<!-- [[twitter]]() -->
</div>
</div>

# 🎖 Awards
- *2026.06*, Best Poster Award by COMP of HKBU.
- *2025.10*, Top Reviewer of NeurIPS.
- *2025.03*, Madam Hui Tang Shing Yan Fellowship (only two awardees in HKBU).
- *2024.11*, Research Performance Award by COMP of HKBU.
- *2024.10*, Excellent Research Gold Award of TMLR Group.
- *2024.06*, Best Poster Award by COMP of HKBU.
- *2024.05*, Best Research Performance Award by COMP of HKBU.
- *2023.11*, Research Excellence Award by COMP of HKBU.
- *2021.06*, Honorary degree of HUST (Top 2%, highest honour for undergrad).
- *2021.06*, Outstanding Graduate Award of HUST.

# 💬 Talks
- *2026.06*, Trustworthy and Efficient Machine Reasoning with Foundation Models
Tutorial at PAKDD 2026, Hong Kong. 
[[Website]](https://trustworthy-machine-reasoning.github.io/pakdd26-tutorial.html)
- *2026.06*, Trustworthy Reasoning with Foundation Models: Robustness, Autonomy, and Interpretability, Doctoral Consortium at PAKDD 2026. 
- *2026.01*, Trustworthy Machine Reasoning with Foundation Models, Tutorial at AAAI 2026, Singapore. 
[[Website]](https://trustworthy-machine-reasoning.github.io/aaai26-tutorial.html)
[[Slides]](https://trustworthy-machine-reasoning.github.io/AAAI2026Tutorial-TH10-slides-20260120-v6.pdf)
- *2025.10*, Towards Trustworthy Reasoning Agents: Understanding, Learning, and Systematizing, @LARS Group, THU.
- *2025.07*, Towards Trustworthy Machine Reasoning: Noisy Rationales, Incomplete Information, and Interpretability, @Rose ML Lab, UCSD.
- *2025.06*, Can Large Language Models Ask the Right Questions under Incomplete Information?, @AI Time, Online.
[[Video]](https://www.bilibili.com/video/BV1i4KozXETv/?t=0)
- *2024.11*, Seminar on Trustworthy Machine Learning and Foundation Models @AI Time, Online.
[[Video]](https://www.bilibili.com/video/BV1vaUNYTEr3/?t=4700)
- *2023.11*, Seminar on Trustworthy Machine Learning with Imperfect Data @TechBeat, Online.
[[Video]](https://www.bilibili.com/video/BV1cQ4y1x76L/?t=4490)
- *2023.11*, Youth PhD Talk on Trustworthy Machine Learning @AI Time, Online.
[[Video]](https://www.bilibili.com/video/BV1ag4y1Q7ye/?t=7945)

# 💻 Services
- Conference Reviewer for NeurIPS, ICML, ICLR, AISTATS, ACML, AAAI, IJCAI, COLM, ARR, CIKM, SIGKDD.
- Journal Reviewer for TPAMI, TMLR, NEUNET, TNNLS, TKDE.

# 🏫 Teaching
- Speaker for Master of Technology Entrepreneurship (MTE), PolyU.
- Teaching Assistant for COMP7250: Machine Learning, HKBU.
- Teaching Assistant for COMP7070: Advanced Topics in Artificial Intelligence and Machine Learning, HKBU.


<!-- # 📖 Experiences
- *2022.09 - present*, PhD student @HKBU-[TMLR Group](https://bhanml.github.io/group.html), advised by Prof. Bo Han.
- *2025.01 - present*, Visiting student @Stanford-[STAIR Lab](https://cs.stanford.edu/~sanmi/), advised with Prof. Sanmi Koyejo.
- *2022.02 - 2022.09*, Research assistant @HKBU-[TMLR Group](https://bhanml.github.io/group.html), advised by Prof. Bo Han and Prof. Jiangchao Yao.
- *2021.01 - 2024.05*, Visiting student @THU-[LARS Group](https://lars-group.github.io/pages/group.html), advised by Prof. Quanming Yao and Prof. Yongqi Zhang.
- *2020.06 - 2020.09*, Research intern @SJTU-[MVIG Group](https://mvig.org/), advised by Prof. Cewu Lu and Prof. Yonglu Li.
- *2018.03 - 2021.01*, Core Member @HUST-[Dian Group](https://dian.org.cn/), advised by Prof. Yayu Gao, Prof. Chengwei Zhang, and Prof. Xiaojun Hei. -->

<!-- # 💻 Resources

I champion open-source research and hope the following resources can benefit you :)

## Projects
- [Awesome-model-inversion-attack](https://github.com/AndrewZhou924/Awesome-model-inversion-attack)
<img src="https://img.shields.io/github/stars/AndrewZhou924/Awesome-model-inversion-attack?color=yellow&label=Star" alt="Stars" >
- [DeepInception](https://github.com/tmlr-group/DeepInception)
<img src="https://img.shields.io/github/stars/tmlr-group/DeepInception?color=yellow&label=Star" alt="Stars" >
- [FLDRL-in-Wireless-Communication](https://github.com/Mauriyin/FLDRL-in-Wireless-Communication)
<img src="https://img.shields.io/github/stars/Mauriyin/FLDRL-in-Wireless-Communication?color=yellow&label=Star" alt="Stars" >
- [AutoSF](https://github.com/AutoML-4Paradigm/AutoSF)
<img src="https://img.shields.io/github/stars/AutoML-4Paradigm/AutoSF?color=yellow&label=Star" alt="Stars" >
- [MC-GRA](https://github.com/tmlr-group/MC-GRA)
<img src="https://img.shields.io/github/stars/tmlr-group/MC-GRA?color=yellow&label=Star" alt="Stars" >
- [RGIB](https://github.com/tmlr-group/RGIB)
<img src="https://img.shields.io/github/stars/tmlr-group/RGIB?color=yellow&label=Star" alt="Stars" >
- [AdaProp](https://github.com/LARS-research/AdaProp)
<img src="https://img.shields.io/github/stars/LARS-research/AdaProp?color=yellow&label=Star" alt="Stars" >
- [KGTuner](https://github.com/LARS-research/KGTuner)
<img src="https://img.shields.io/github/stars/LARS-research/KGTuner?color=yellow&label=Star" alt="Stars" >
- [graph-ood-detection](https://github.com/AndrewZhou924/graph-ood-detection)
<img src="https://img.shields.io/github/stars/AndrewZhou924/graph-ood-detection?color=yellow&label=Star" alt="Stars" >
- [one-shot-subgraph](https://github.com/tmlr-group/one-shot-subgraph)
<img src="https://img.shields.io/github/stars/tmlr-group/one-shot-subgraph?color=yellow&label=Star" alt="Stars" >
- [NeuralAtom](https://github.com/tmlr-group/NeuralAtom)
<img src="https://img.shields.io/github/stars/tmlr-group/NeuralAtom?color=yellow&label=Star" alt="Stars" >
- [Awesome-Graph-Prompting](https://github.com/AndrewZhou924/Awesome-Graph-Prompting)
<img src="https://img.shields.io/github/stars/AndrewZhou924/Awesome-Graph-Prompting?color=yellow&label=Star" alt="Stars" > -->


<!-- ## Source Files of My Talks or Posters
- All my posters are here.
[[slides-pdf]](/_pages/data/all-the-posters.pdf)
[[slides-pptx]](/_pages/data/all-the-posters.pptx)
- 20240420: Less is more: One-shot subgraph reasoning on large-scale knowledge graphs.
[[slides-pdf]](/_pages/data/talks/20240420-one-shot-subgraph.pdf)
[[slides-pptx]](/_pages/data/talks/20240420-one-shot-subgraph.pptx)
- 20240327: Experience sharing on my research career.
[[slides-pdf]](/_pages/data/talks/20240327-experience-sharing.pdf)
[[slides-pptx]](/_pages/data/talks/20240327-experience-sharing.pptx)
- 20231214: Robust graph information bottleneck.
[[slides-pdf]](/_pages/data/talks/20231214-robust-GIB.pdf)
[[slides-pptx]](/_pages/data/talks/20231214-robust-GIB.pptx)
- 20231114: Graph reconstruction attack.
[[slides-pdf]](/_pages/data/talks/20231114-graph-reconstruction-attack.pdf)
[[slides-pptx]](/_pages/data/talks/20231114-graph-reconstruction-attack.pptx)
- 20231109: Recent advances on LLM reasoning with graphs.
[[slides-pdf]](/_pages/data/talks/20231109-Recent-Advances-on-LLM-Reasoning-with-Graphs.pdf)
[[slides-pptx]](/_pages/data/talks/20231109-Recent-Advances-on-LLM-Reasoning-with-Graphs.pptx)
- 20230705: Paper reading of [AAGOD](http://shichuan.org/doc/150.pdf).
[[slides-pdf]](/_pages/data/talks/20230705-paper-reading-AAGOD.pdf)
[[slides-pptx]](/_pages/data/talks/20230705-paper-reading-AAGOD.pptx)
- 20230705: Paper reading of [CFLP](https://proceedings.mlr.press/v162/zhao22e/zhao22e.pdf).
[[slides-pdf]](/_pages/data/talks/20230209-paper-reading-CFLP.pdf)
[[slides-pptx]](/_pages/data/talks/20230209-paper-reading-CFLP.pptx)
- 20230207: Model inversion attack: From images to graphs.
[[slides-pdf]](/_pages/data/talks/20230207-model-inversion-attack.pdf)
[[slides-pptx]](/_pages/data/talks/20230207-model-inversion-attack.pptx)
- 20221028: A review of GNN explanation methods.
[[slides-pdf]](/_pages/data/talks/20221028-explainable-GNN.pdf)
[[slides-pptx]](/_pages/data/talks/20221028-explainable-GNN.pptx)
- 20221026: Paper reading of [CoLE](https://arxiv.org/abs/2208.09828.pdf).
[[slides-pdf]](/_pages/data/talks/20221026-paper-reading-CoLE.pdf)
[[slides-pptx]](/_pages/data/talks/20221026-paper-reading-CoLE.pptx)
- 20220630: Paper reading of [GSAT](https://arxiv.org/abs/2201.12987.pdf).
[[slides-pdf]](/_pages/data/talks/20220630-paper-reading-GSAT.pdf)
[[slides-pptx]](/_pages/data/talks/20220630-paper-reading-GSAT.pptx)
- 20220325: Learning query-dependent propagation for knowledge graph reasoning.
[[slides-pdf]](/_pages/data/talks/20220325-structual-learning.pdf)
[[slides-pptx]](/_pages/data/talks/20220325-structual-learning.pptx)
- 20211112: Paper reading of [GraIL](http://proceedings.mlr.press/v119/teru20a/teru20a.pdf).
[[slides-pdf]](/_pages/data/talks/20211112-paper-reading-GraIL.pdf)
[[slides-pptx]](/_pages/data/talks/20211112-paper-reading-GraIL.pptx)
- 20210709: Understanding and benchmarking model search for knowledge graph embedding.
[[slides-pdf]](/_pages/data/talks/20210709-benchmarking-KGE.pdf)
[[slides-pptx]](/_pages/data/talks/20210709-benchmarking-KGE.pptx)
- 20211112: Paper reading of [interstellar](https://neurips.cc/virtual/2020/public/poster_722caafb4825ef5d8670710fa29087cf.html).
[[slides-pdf]](/_pages/data/talks/20210401-paper-reading-interstellar.pdf)
[[slides-pptx]](/_pages/data/talks/20210401-paper-reading-interstellar.pptx)
- 20201213: Paper reading of [UAMT](https://arxiv.org/abs/1907.07034).
[[slides-pdf]](/_pages/data/talks/20201213-paper-reading-UAMT.pdf)
[[slides-pptx]](/_pages/data/talks/20201213-paper-reading-UAMT.pptx) -->


<!-- ## References
I benefit a lot from these awesome materials. Thanks!
- TODO -->


<!-- <div align=center> -->
<!-- <a href='https://clustrmaps.com/site/1byjf'  title='Visit tracker'><img src='//clustrmaps.com/map_v2.png?cl=080808&w=400&t=tt&d=EuVM39DBt0G0cQJh20EJFBL7BHU5A5hzsTXUdCbe7Ic&co=ffffff&ct=808080'/></a> -->
<!-- <a href='https://clustrmaps.com/site/1byjf'  title='Visit tracker'><img src='//clustrmaps.com/map_v2.png?cl=080808&w=a&t=m&d=EuVM39DBt0G0cQJh20EJFBL7BHU5A5hzsTXUdCbe7Ic&co=ffffff&ct=808080'/></a> -->
<!-- </div> -->
