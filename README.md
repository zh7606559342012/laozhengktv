# 老郑KTV

重庆、成都、西安、长沙四城 KTV 探店笔记与订房消费指南站。
纯静态站（原生 HTML/CSS/JS，无构建步骤），部署在 Vercel：
https://laozhengktv.vercel.app

## 页面

| 页面 | 说明 |
| ---- | ---- |
| `index.html` | 首页：城市入口、吃喝玩乐、探店笔记分组、杂谈 |
| `chongqing.html` / `chengdu.html` / `xian.html` / `changsha.html` | 城市门店列表（类型 + 预算筛选） |
| `other-cities.html` | 其他城市占位页 |
| `city-life.html` | 城市吃喝玩乐路线与笔记 |
| `talks.html` | KTV杂谈列表 |
| `booking-guide.html` | 订房指南：四城门店汇总 + 站长微信 |
| `venue.html?id=<门店id>` | 门店详情 |
| `post.html?id=<文章id>` | 文章详情 |

## 改内容

全部数据在 `assets/data.js`：站名、站长微信、城市、门店、文章、路线。
改完提交到 GitHub，Vercel 自动重新部署。

> 当前门店与微信号为示例数据，上线前替换成真实门店与真实微信号。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://127.0.0.1:8000
```

## 部署

Vercel 导入本仓库即可（Framework Preset 选 Other，无构建命令，
输出目录为仓库根目录）。项目名设为 `laozhengktv`，
域名即 `laozhengktv.vercel.app`。
