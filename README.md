# 郑镇涛 AI 电商技能库 · Chinese AI E-commerce Skills

[中文导航](https://zhengzhentao86.github.io/ai-ecommerce-skills/) · [随行杯实操教程](https://zhengzhentao86.github.io/ai-ecommerce-skills/guide.html) · [机器可读目录](skills.json) · [AI 索引](llms.txt)

本仓库提供中文导航和任务示例。选择需要的技能，进入各自的官方仓库安装。

## [抖音电商内容策略 · 七项资料包](https://zhengzhentao86.github.io/ai-ecommerce-skills/douyin-content.html)

[下载总包](https://github.com/zhengzhentao86/ai-ecommerce-skills/releases/download/douyin-kit-v1.0.0/douyin-content-skills.zip)。先解压外层，再按需安装。

1. [卖点转买点](https://zhengzhentao86.github.io/ai-ecommerce-skills/sell-point-to-buy-point.html) · [下载 ZIP](https://github.com/zhengzhentao86/sell-point-to-buy-point/releases/latest/download/sell-point-to-buy-point.zip)
2. [人群挖掘](https://zhengzhentao86.github.io/ai-ecommerce-skills/persona-mining.html) · [下载 ZIP](https://github.com/zhengzhentao86/persona-mining-skill/releases/latest/download/persona-mining.zip)
3. [挖掘场景](https://zhengzhentao86.github.io/ai-ecommerce-skills/scene-mining.html) · [下载 ZIP](https://github.com/zhengzhentao86/scene-mining-skill/releases/latest/download/scene-mining.zip)
4. [短视频拆解学习](https://zhengzhentao86.github.io/ai-ecommerce-skills/diagnosis.html) · [下载 ZIP](https://github.com/zhengzhentao86/doubao-video-diagnosis/releases/latest/download/doubao-video-diagnosis.zip)
5. [视频对比复盘助手](https://zhengzhentao86.github.io/ai-ecommerce-skills/comparison.html) · [下载 ZIP](https://github.com/zhengzhentao86/doubao-video-comparison/releases/latest/download/doubao-video-comparison.zip)
6. [抖音罗盘爆款采集](https://zhengzhentao86.github.io/ai-ecommerce-skills/douyin-compass-rank-collector.html) · [下载 ZIP](https://github.com/zhengzhentao86/douyin-compass-rank-collector/releases/latest/download/douyin-compass-rank-collector.zip)
7. [爆款复刻](https://zhengzhentao86.github.io/ai-ecommerce-skills/reverse-video-prompt.html) · [下载 ZIP](https://github.com/zhengzhentao86/reverse-video-prompt/releases/latest/download/reverse-video-prompt.zip)

## [问问镇涛｜AI 电商助手、商品视频提示词与爆款复刻](https://github.com/zhengzhentao86/wenwen-zhentao)

从商品事实出发，写出分镜和提示词。也能按参考片换品复刻，排查包装变形与文字错误。

> 给单手开盖的随行杯写一条 15 秒竖屏视频提示词。保留杯身文字，不添加没说过的功能。

商品事实、参考图或出错的提示词。仅写文案无需视频生成接口。　CC BY-NC 4.0 · 商用需授权

    npx skills add zhengzhentao86/wenwen-zhentao --skill wenwen-zhentao zt

## [短视频诊断 S5｜抖音爆款视频拆解、AI 拉片与带货视频分析](https://github.com/zhengzhentao86/doubao-video-diagnosis)

沿着时间线看开头、卖点和信任证据，找出下一版最值得重拍的镜头。

> 拆解这条带货视频，点出前三秒最值得改的一处，给我一版能直接补拍的镜头。

一条有权分析的本地视频或可访问的抖音链接。完整报告需要能同时读画面与声音的视频理解工具，抽帧需 FFmpeg。　MIT

    npx skills add zhengzhentao86/doubao-video-diagnosis

## [多视频对比复盘 S6｜批量视频分析、千川素材复盘与爆款规律提取](https://github.com/zhengzhentao86/doubao-video-comparison)

把好差两组放在一起，找共性也找反例，提炼可复拍的模板和下一轮测试方案。

> A 组是跑量素材，B 组是低消耗素材。对比开头和产品出场时间，找反例，再给一条下轮测试方案。

同口径的两组视频及分组依据，或带链接和指标的表格。自备素材无需蝉妈妈。抽帧需 FFmpeg，平台数据另需授权。　MIT

    npx skills add zhengzhentao86/doubao-video-comparison

安装后刷新技能列表。问问镇涛包含 zt 和主技能，其他技能可分别安装。视频与数据服务可能另需授权或付费。


## [卖点转买点 S1](https://zhengzhentao86.github.io/ai-ecommerce-skills/sell-point-to-buy-point.html) · 内容策略

把参数和功能翻译成用户在意的好处，标出证据、优先级和拍法。

> 这款杯子能单手开盖。帮我把卖点翻译成购买理由，别虚构功能。

[源仓库](https://github.com/zhengzhentao86/sell-point-to-buy-point) · [使用说明](https://github.com/zhengzhentao86/sell-point-to-buy-point/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/sell-point-to-buy-point --skill sell-point-to-buy-point

## [人群挖掘 S2](https://zhengzhentao86.github.io/ai-ecommerce-skills/persona-mining.html) · 内容策略

从买点倒推目标人群，按需求强度和内容证据排序，标出优先测试对象。

> 单手开盖这个买点，通勤人群和办公室人群先拍谁？

[源仓库](https://github.com/zhengzhentao86/persona-mining-skill) · [使用说明](https://github.com/zhengzhentao86/persona-mining-skill/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/persona-mining-skill --skill persona-mining

## [使用场景挖掘 S3](https://zhengzhentao86.github.io/ai-ecommerce-skills/scene-mining.html) · 内容策略

将人群与买点组合成可拍的场景需求卡，写清地点、触发事件、动作和冲突。

> 通勤者一手拎包，怎么用三个场景拍出单手开盖的价值？

[源仓库](https://github.com/zhengzhentao86/scene-mining-skill) · [使用说明](https://github.com/zhengzhentao86/scene-mining-skill/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/scene-mining-skill --skill scene-mining

## [抖音电商内容策略 S1–S4](https://zhengzhentao86.github.io/ai-ecommerce-skills/douyin-content-strategy-skill.html) · 内容策略

从商品资料跑完买点、人群、场景和内容策略，也能接手前三步结果，单做 S4 组合。

> 给我一份随行杯的拍摄优先级，告诉我第一条拍什么、怎么验证。

[源仓库](https://github.com/zhengzhentao86/douyin-content-strategy-skill) · [使用说明](https://github.com/zhengzhentao86/douyin-content-strategy-skill/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/douyin-content-strategy-skill --skill douyin-content-strategy-skill

## [抖音罗盘爆款榜采集](https://zhengzhentao86.github.io/ai-ecommerce-skills/douyin-compass-rank-collector.html) · 素材采集

从有权限的抖店罗盘整理竞品视频榜单，保留指标口径，交付素材清单与共性分析。

> 整理近七天杯壶类目行业视频榜前十，标明日期和排名指标。

[源仓库](https://github.com/zhengzhentao86/douyin-compass-rank-collector) · [使用说明](https://github.com/zhengzhentao86/douyin-compass-rank-collector/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/douyin-compass-rank-collector --skill douyin-compass-rank-collector

## [微信视频号下载](https://zhengzhentao86.github.io/ai-ecommerce-skills/download-wechat-channels.html) · 素材采集

从视频号分享链接保存可访问的 MP4，检查文件与画质。仅处理有权下载的内容。

> 把我自己发的视频号原片保存到本地，告诉我文件在哪里。

[源仓库](https://github.com/zhengzhentao86/download-wechat-channels) · [使用说明](https://github.com/zhengzhentao86/download-wechat-channels/blob/main/docs/INSTALLATION.md) · MIT

    npx skills add zhengzhentao86/download-wechat-channels --skill download-wechat-channels

## [商品视频提示词导演](https://zhengzhentao86.github.io/ai-ecommerce-skills/zhentao-product-video-prompt-writer.html) · 视频创作

从商品图、产品卖点或粗稿出发，写带货视频提示词，约束镜头动作和商品一致性。

> 给单手开盖的随行杯写一条 8 秒商品视频提示词，保留商标。

[源仓库](https://github.com/zhengzhentao86/zhentao-product-video-prompt-writer) · [使用说明](https://github.com/zhengzhentao86/zhentao-product-video-prompt-writer/blob/main/docs/INSTALLATION.md) · MIT

    npx skills add zhengzhentao86/zhentao-product-video-prompt-writer --skill zhentao-product-video-prompt-writer

## [视频反推提示词](https://zhengzhentao86.github.io/ai-ecommerce-skills/reverse-video-prompt.html) · 视频创作

从参考视频、连续帧或分镜反推生成提示词，对照生成失败片段做局部修正。

> 照着这条参考片的运镜换成我的随行杯，只反推提示词。

[源仓库](https://github.com/zhengzhentao86/reverse-video-prompt) · [使用说明](https://github.com/zhengzhentao86/reverse-video-prompt/blob/main/docs/INSTALLATION.md) · MIT

    npx skills add zhengzhentao86/reverse-video-prompt --skill reverse-video-prompt

## [豆包爆款复刻](https://zhengzhentao86.github.io/ai-ecommerce-skills/doubao-reverse-video-prompt.html) · 视频创作

在豆包工作环境读取参考片，拆解动作、声音和镜头，生成适配目标模型的提示词。

> 在豆包工作里拆这条参考视频，给我一版可灵能用的复刻提示词。

[源仓库](https://github.com/zhengzhentao86/doubao-reverse-video-prompt) · [使用说明](https://github.com/zhengzhentao86/doubao-reverse-video-prompt/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/doubao-reverse-video-prompt --skill doubao-reverse-video-prompt

## [品牌视频经营分析](https://zhengzhentao86.github.io/ai-ecommerce-skills/brand-video-analysis.html) · 经营复盘

把素材表现、原片证据与商品页承接放在一起，决定下一轮改创意还是改页面。

> 广告点进来的人不少，商品页下单少，帮我排查素材和页面有没有脱节。

[源仓库](https://github.com/zhengzhentao86/brand-video-analysis) · [使用说明](https://github.com/zhengzhentao86/brand-video-analysis/blob/main/docs/INSTALLATION.md) · 未声明许可

    npx skills add zhengzhentao86/brand-video-analysis --skill brand-video-analysis

## [直播切片剪辑](https://zhengzhentao86.github.io/ai-ecommerce-skills/live-stream-clip-editor.html) · 剪辑制作

从直播回放找购买理由、高光和完整原话，按时间码做套切、组合切与成片复核。

> 从两小时直播里挑出三段能独立听懂的卖点讲解，先给我剪辑清单。

[源仓库](https://github.com/zhengzhentao86/live-stream-clip-editor) · [使用说明](https://github.com/zhengzhentao86/live-stream-clip-editor/blob/main/docs/INSTALLATION.md) · MIT

    npx skills add zhengzhentao86/live-stream-clip-editor --skill live-stream-clip-editor

## [硅基新电商播客剪辑](https://zhengzhentao86.github.io/ai-ecommerce-skills/silicon-ecommerce-podcast-edit.html) · 剪辑制作

从电商访谈中提取精华开场，处理补录、配乐与剪口，保留原话上下文和修改依据。

> 这期电商访谈先剪一段精华开场，保留嘉宾对数据适用范围的说明。

[源仓库](https://github.com/zhengzhentao86/silicon-ecommerce-podcast-edit) · [使用说明](https://github.com/zhengzhentao86/silicon-ecommerce-podcast-edit/blob/main/docs/INSTALLATION.md) · MIT

    npx skills add zhengzhentao86/silicon-ecommerce-podcast-edit --skill silicon-ecommerce-podcast-edit

## 配套学习

[郑镇涛 AI 电商实战知识库](https://github.com/zhengzhentao86/ai-ecommerce-knowledge-base)
