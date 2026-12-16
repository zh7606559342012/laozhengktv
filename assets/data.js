/* 深圳KTV订房 · Flybirdzh —— 全站数据，改这里换门店/文章，不用动页面代码。
   门店资料来自 ktv_changsuo 仓库（dongyue / xinghehui），照片在 assets/img/ 下。 */
window.SITE = {
  name: "深圳KTV订房",
  slogan: "真实探店，明白消费",
  wechat: "Flybirdzh",            // 订房微信（职业经理人）
  wechatName: "职业经理人",
  updated: "2026-12-16"
};

window.CITIES = [
  { id: "shenzhen", name: "深圳", color: "c-sz", hex: "#a7e8c5",
    intro: "深圳福田两家实探门店：车公庙東悦DY、新洲星河汇。包厢实拍都在详情页，订房直接加职业经理人微信 Flybirdzh，报日期、人数、预算，报价最准。" }
];

window.VENUES = [
  { id: "sz-dongyue", city: "shenzhen", name: "東悦DY", area: "福田 · 车公庙", type: "高奢风格",
    address: "福田泰然六路深业泰然大厦E座",
    desc: "福田车公庙高奢风格场，包厢星空主题灯光拉满，商务请客和朋友局都撑得住场面。消费预算约 2000（含演员）。",
    priceText: "约 ¥2000（含演员）",
    wechat: "Flybirdzh", contact: "职业经理人",
    photos: ["assets/img/dongyue/1.jpg","assets/img/dongyue/2.jpg","assets/img/dongyue/3.jpg","assets/img/dongyue/4.jpg","assets/img/dongyue/5.jpg","assets/img/dongyue/6.jpg","assets/img/dongyue/7.jpg","assets/img/dongyue/8.jpg","assets/img/dongyue/9.jpg","assets/img/dongyue/10.jpg","assets/img/dongyue/11.jpg"],
    review: ["车公庙商圈核心位置，深业泰然大厦E座，地铁和停车都方便，福田请客选这里位置不会错。",
             "包厢走高奢星空风，灯光和大屏效果是卖点，实拍都在上面，先看图再决定。",
             "消费预算约 2000（含演员），实际按日期、包厢大小和酒水套餐浮动。订房加微信 Flybirdzh，把日期、人数、总预算一次说清，报价含什么、到店还有没有必付项，文字确认再出发。"] },
  { id: "sz-xinghehui", city: "shenzhen", name: "星河汇 Party K", area: "福田 · 新洲", type: "轻奢派对场",
    address: "福田新洲南路阳基商业广场",
    desc: "福田新洲阳基商业广场，门头和大厅科技感强，包厢新、灯光出片，年轻人局和庆生局都合适。演员预算 1200–1500。",
    priceText: "演员 ¥1200–1500",
    wechat: "Flybirdzh", contact: "职业经理人",
    photos: ["assets/img/xinghehui/1.jpg","assets/img/xinghehui/2.jpg","assets/img/xinghehui/3.jpg","assets/img/xinghehui/4.jpg","assets/img/xinghehui/5.jpg","assets/img/xinghehui/6.jpg","assets/img/xinghehui/7.jpg","assets/img/xinghehui/8.jpg","assets/img/xinghehui/9.jpg","assets/img/xinghehui/10.jpg"],
    review: ["新洲南路阳基商业广场，福田南片位置好找，散场周边宵夜选择多。",
             "装修是星河科技风，大厅和包厢都新，拍照出片，实拍都在上面。",
             "演员预算 1200–1500，包厢和酒水另按日期、包厢大小、套餐浮动。订房加微信 Flybirdzh，把日期、人数、总预算一次说清，报价含什么、到店还有没有必付项，文字确认再出发。"] }
];

window.POSTS = [
  { id: "booking-price", cat: "talks", date: "2026-12-08",
    title: "订房报价差几百，差的到底是什么？",
    summary: "同一家店，不同人报的价能差出一截。先分清场子定价和个人报价，再谈划不划算。",
    body: [
      "订房时最容易吃亏的地方，是把所有报价都当成场子的价格。其实同一家店，包厢低消、酒水套餐、服务费这几项通常是场子定的，而台费之类可浮动的部分，报价的人不同，结果就不同。",
      "所以听到报价先别急着比大小，先问三句：这个价包含什么？到店还会不会有其他必付项？如果临时加人加酒，怎么算？把这三句问清，报价才有可比性。",
      "我的习惯是订之前把总价和包含项发微信确认，留个文字记录。真到店对不上，拿聊天记录说话，比现场扯皮强得多。"
    ] },
  { id: "first-time", cat: "talks", date: "2026-12-02",
    title: "第一次去商K，怎么选店不踩坑",
    summary: "先定预算和人数，再看类型。适合的局选适合的店，比只看店名气重要。",
    body: [
      "新手选店最容易犯的错，是只看店名气不看局的类型。朋友庆生要热闹，商务请客要稳妥，纯唱歌过瘾就选性价比高的。",
      "预算先算总账：低消、酒水、服务费加一起，再除以人数。人均心里有数，订房时才不会被各种套餐绕晕。",
      "最后一条：周末热门店提前订。临时找房，剩下的要么贵要么差，这条在每个城市都成立。"
    ] },
  { id: "weekend", cat: "talks", date: "2026-11-25",
    title: "周五周六的包厢，为什么总订不到",
    summary: "热门商圈周末满房是常态。提前一天订、错峰工作日，能省不少钱和麻烦。",
    body: [
      "热门商圈周五周六晚上基本都是满房状态。这不是饥饿营销，是真没房。临时起意去碰运气，大概率只能捡剩下的边角包。",
      "想省钱有两个办法：一是提前一天以上订，好包厢先到先得；二是把局挪到工作日，很多店工作日有套餐价，同样的包厢能便宜一截。",
      "如果局必须在周末，那就把预算往上留一档，心态放平，玩得也更尽兴。"
    ] }
];

window.ROUTES = [];
