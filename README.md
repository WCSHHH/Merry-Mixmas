[![Merry Mixmas · 圣诞微醺研究所，打开互动体验](docs/assets/cover.jpg)](https://wcshhh.github.io/Merry-Mixmas/)

# Merry Mixmas · 圣诞微醺研究所

**[开始调酒 ↗](https://wcshhh.github.io/Merry-Mixmas/)**　·　[交互设计手记](https://wcshhh.github.io/Merry-Mixmas/story.html)　·　[English](README.en.md)　·　[创作与使用说明](NOTICE.md)

今年圣诞，微醺 have fun！

想给自己留一张调饮配方，还是想把今晚的心情寄给一个人？选好口味、度数和场合，揭晓一杯饮品。手头缺材料，切到家用或便利店版。想分享，写一句祝福，保存明信片。

**64 款饮品**，其中 16 款无酒精。每款有 3 份材料表、2 幅场景插画。无需登录，打开浏览器即可体验。

## 从选一杯到送一杯

<table>
<tr><td width="33%"><img src="portfolio/choices.jpg" alt="三组偏好选项"></td><td width="33%"><img src="portfolio/drink.jpg" alt="橙灯石榴汤力配方"></td><td width="33%"><img src="portfolio/wish.jpg" alt="明信片预览与自写祝福"></td></tr>
<tr><td>01　选口味、度数和场合</td><td>02　按手头材料换配方</td><td>03　把祝福写进明信片</td></tr>
</table>

<details>
<summary>播放手机端操作演示 · 约 14 秒</summary>

<img width="320" src="portfolio/demo.gif" alt="从首页选择独自小酌，切换材料，生成两种卡片的操作录屏">

</details>

### 今晚先试哪一杯？

| 今晚的场合 | 直达配方 | 材料版本 |
| --- | --- | --- |
| 独自看一部电影 | [壁炉苹果香料饮 · 无酒精](https://wcshhh.github.io/Merry-Mixmas/?flavor=spice&level=zero&scene=solo&version=original#recipe-panel) | 原版 |
| 好友快到家了 | [红莓雪松气泡](https://wcshhh.github.io/Merry-Mixmas/?flavor=fruit&level=light&scene=friends&version=store#recipe-panel) | 便利店版 |
| 今晚开了一瓶干红 | [橙灯石榴汤力](https://wcshhh.github.io/Merry-Mixmas/?flavor=fruit&level=light&scene=solo&version=home#recipe-panel) | 家用替代版 |

## 设计案例 · 一杯酒，两种去处

最初的选择器换了场合也可能遇见同一杯。把场合纳入配方匹配后，四种口味 × 四档度数 × 四个场合，刚好组成一份 64 杯的酒单。点击生成才揭晓结果，保存按钮放在配方末尾。

| 看配方时 | 寄明信片时 |
| --- | --- |
| ![蓝底红色石榴汤力](docs/assets/recipes/ruby-vermouth.jpg) | ![雪夜灯火中的同款饮品](docs/assets/postcards/ruby-vermouth.jpg) |
| 背景为杯沿和酒体留出空间 | 加入虚化的灯火，让祝福有一个发生的地方 |

这杯的原版用红甜味美思。家里只有干红时，用橘皮香料红茶补香，用红糖糖浆补甜。三种材料表各自计算用量和估算度数。插画表现饮品主题，实物会随原料变化。

**[在设计手记里切换四种场合，对照两套插画 →](https://wcshhh.github.io/Merry-Mixmas/story.html)**

## 实现与验证

- [网页入口](docs/index.html) 和 [交互逻辑](docs/app.js) 使用 HTML、CSS 与原生 JavaScript。[配方目录](docs/catalog.js) 在本地匹配用户偏好。
- [明信片](docs/postcards.js) 通过 Canvas 导出 PNG。收藏保存在当前浏览器。分享链接只携带配方参数，手写祝福仅在导出的图片中呈现。
- 发布检查覆盖 64 个组合、192 个材料版本、128 幅插画匹配与 384 次模拟卡片绘制。另用浏览器实测两种图片导出。度数为估算值，配方未逐杯实调验证。
- 本仓库收录网页发布文件和作品展示。可在仓库根目录运行 `python -m http.server 8080 --bind 127.0.0.1 --directory docs`，访问 `http://127.0.0.1:8080/`。需要 Python 3，无需安装前端依赖。

## 扫码体验

[<img src="docs/assets/qr.png" width="152" alt="Merry Mixmas 网页二维码">](https://wcshhh.github.io/Merry-Mixmas/)

**产品构思与视觉指导 · [WCSHHH](https://github.com/WCSHHH)**
插画和部分文案由 AI 生成，AI 也参与了代码实现与测试。欢迎分享自己的明信片。复用范围和第三方参考见 [NOTICE](NOTICE.md)。

饮酒后请勿驾驶。未成年人请勿饮酒。
