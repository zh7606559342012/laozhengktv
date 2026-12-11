/* 老郑KTV 全站数据 —— 改这里就能换门店/文章，不用动页面代码。
   注意：下面门店为示例数据，上线前替换成真实门店与真实微信号。 */
window.SITE = {
  name: "老郑KTV",
  slogan: "真实探店，明白消费",
  wechat: "laozhengktv",          // 站长微信（示例，替换成你的）
  wechatName: "老郑",
  updated: "2026-12-11"
};

window.CITIES = [
  { id: "chongqing", name: "重庆", color: "c-cq", hex: "#ffb3c7",
    intro: "山城夜生活密度高，游戏场和颜值场都集中在几个核心商圈。第一次来先看商圈再看店，别只盯着报价。" },
  { id: "chengdu", name: "成都", color: "c-cd", hex: "#ffd93d",
    intro: "成都场子节奏慢、服务细，适合朋友局和商务局。预算跨度大，提前把人数和总预算说清最省事。" },
  { id: "xian", name: "西安", color: "c-xa", hex: "#a7e8c5",
    intro: "西安门店数量不算多，但性价比场口碑稳。周末包厢紧，建议提前一天订。" },
  { id: "changsha", name: "长沙", color: "c-cs", hex: "#d8c7f5",
    intro: "长沙夜生活氛围拉满，年轻人局多。热门商圈周五周六基本满房，订房要趁早。" }
];

/* type: 游戏场 / 颜值场 / 性价比场 / 高端场；price 为人均参考（元，数字用于预算筛选） */
window.VENUES = [
  { id: "cq-xinghui", city: "chongqing", name: "星汇国际", area: "江北嘴", type: "高端场",
    desc: "江景包厢视野好，商务接待稳妥，服务流程规范。",
    price: 3200, people: "6-12人", minSpend: "中包低消 6880", wechat: "laozhengktv", contact: "老郑",
    review: ["包厢隔音和音响都在水准之上，江景面晚上效果最好。", "适合请客和商务局，预算要留足，酒水单价偏高，订房时先把套餐问清。"] },
  { id: "cq-yeweiyang", city: "chongqing", name: "夜未央", area: "观音桥", type: "游戏场",
    desc: "氛围组会带气氛，朋友局热闹不冷场。",
    price: 1600, people: "4-10人", minSpend: "小包低消 2980", wechat: "laozhengktv", contact: "老郑",
    review: ["游戏环节多，第一次组局怕冷场选它比较稳。", "周末要排队，提前订房并确认台费包含什么，别到店再加项。"] },
  { id: "cq-yunduan", city: "chongqing", name: "云端会", area: "解放碑", type: "颜值场",
    desc: "装修新、灯光好，出片率高，年轻人局多。",
    price: 2100, people: "4-8人", minSpend: "小包低消 3980", wechat: "laozhengktv", contact: "老郑",
    review: ["硬件是同价位里靠前的，包厢干净。", "热门时段价格浮动大，订之前把总价锁死再出发。"] },
  { id: "cq-laojie", city: "chongqing", name: "老街坊量贩", area: "沙坪坝", type: "性价比场",
    desc: "价格实在，适合学生党和纯唱歌局。",
    price: 600, people: "3-8人", minSpend: "小包低消 880", wechat: "laozhengktv", contact: "老郑",
    review: ["这个价位别要求太多，音响能打、酒水不贵就是赢。", "适合预算有限又想唱个痛快的局。"] },

  { id: "cd-jinli", city: "chengdu", name: "锦里夜宴", area: "太古里", type: "高端场",
    desc: "地段核心，包厢宽敞，商务局首选之一。",
    price: 3500, people: "6-14人", minSpend: "中包低消 7880", wechat: "laozhengktv", contact: "老郑",
    review: ["服务细节到位，适合重要接待。", "低消不低，人数少不划算，凑够人再订。"] },
  { id: "cd-xiongmao", city: "chengdu", name: "熊猫派对", area: "九眼桥", type: "游戏场",
    desc: "九眼桥夜生活核心区，氛围热闹。",
    price: 1500, people: "4-10人", minSpend: "小包低消 2680", wechat: "laozhengktv", contact: "老郑",
    review: ["位置好，散场后周边宵夜选择多。", "周末人多，订房时确认包厢位置，别被安排到边角小包。"] },
  { id: "cd-manman", city: "chengdu", name: "慢慢唱", area: "桐梓林", type: "性价比场",
    desc: "安静舒服，适合小聚聊天加唱歌。",
    price: 800, people: "3-6人", minSpend: "小包低消 1280", wechat: "laozhengktv", contact: "老郑",
    review: ["不吵不闹，小局体验很好。", "想要热闹氛围的别选这家，它走的是舒服路线。"] },

  { id: "xa-changan", city: "xian", name: "长安里", area: "高新", type: "颜值场",
    desc: "高新区新店，装修和设备都新。",
    price: 1800, people: "4-10人", minSpend: "小包低消 3380", wechat: "laozhengktv", contact: "老郑",
    review: ["新店硬件占便宜，服务还在磨合但态度好。", "工作日有套餐，比周末划算一截。"] },
  { id: "xa-qinling", city: "xian", name: "秦岭小调", area: "小寨", type: "性价比场",
    desc: "小寨商圈，学生和年轻人多，价格友好。",
    price: 700, people: "3-8人", minSpend: "小包低消 1080", wechat: "laozhengktv", contact: "老郑",
    review: ["性价比稳，适合日常局。", "大包数量少，多人局提前订。"] },

  { id: "cs-xiangjiang", city: "changsha", name: "湘江夜话", area: "五一广场", type: "游戏场",
    desc: "五一商圈核心，氛围拉满，年轻人局多。",
    price: 1700, people: "4-12人", minSpend: "中包低消 3680", wechat: "laozhengktv", contact: "老郑",
    review: ["地段无敌，散场直接宵夜一条龙。", "周五周六满房是常态，至少提前一天。"] },
  { id: "cs-juzizhou", city: "changsha", name: "橘子洲头", area: "河西", type: "高端场",
    desc: "河西高端场代表，包厢大气，适合请客。",
    price: 3000, people: "6-12人", minSpend: "中包低消 6580", wechat: "laozhengktv", contact: "老郑",
    review: ["硬件和服务都对得起价格。", "离五一广场有点距离，提前安排好交通。"] },
  { id: "cs-laochangsha", city: "changsha", name: "老长沙量贩", area: "芙蓉区", type: "性价比场",
    desc: "老牌量贩，价格透明，纯唱歌不心疼。",
    price: 550, people: "3-10人", minSpend: "小包低消 780", wechat: "laozhengktv", contact: "老郑",
    review: ["明码标价，没有那么多弯弯绕。", "装修偏旧，介意环境的新手慎选。"] }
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
    summary: "先定预算和人数，再看类型。游戏场、颜值场、性价比场，适合的局完全不一样。",
    body: [
      "新手选店最容易犯的错，是只看店名气不看局的类型。朋友庆生要热闹，选游戏场；商务请客要稳妥，选高端场；纯唱歌过瘾，性价比场完全够用。",
      "预算先算总账：低消、酒水、服务费加一起，再除以人数。人均心里有数，订房时才不会被各种套餐绕晕。",
      "最后一条：周末热门店提前订。临时找房，剩下的要么贵要么差，这条在每个城市都成立。"
    ] },
  { id: "weekend", cat: "talks", date: "2026-11-25",
    title: "周五周六的包厢，为什么总订不到",
    summary: "热门商圈周末满房是常态。提前一天订、错峰工作日，能省不少钱和麻烦。",
    body: [
      "每个城市的热门商圈，周五周六晚上基本都是满房状态。这不是饥饿营销，是真没房。临时起意去碰运气，大概率只能捡剩下的边角包。",
      "想省钱有两个办法：一是提前一天以上订，好包厢先到先得；二是把局挪到工作日，很多店工作日有套餐价，同样的包厢能便宜一截。",
      "如果局必须在周末，那就把预算往上留一档，心态放平，玩得也更尽兴。"
    ] },
  { id: "cq-food", cat: "city-life", city: "chongqing", date: "2026-12-05",
    title: "重庆散场后吃什么：本地人宵夜清单",
    summary: "唱完别急着回家。火锅、烧烤、小面，山城的夜宵和夜生活是连在一起的。",
    body: [
      "重庆的夜生活是连贯的：唱完歌出来，街边火锅和烧烤摊正热闹。我的习惯是散场先吃一顿，再决定要不要续摊。",
      "人多选火锅，人均不高还热闹；人少就烧烤加啤酒，或者一碗小面收尾，舒服又不贵。",
      "具体店就不点名了，商圈周边排队最长的那几家，基本不会错。唯一提醒：别开车，提前叫好代驾或打车。"
    ] },
  { id: "cd-slow", cat: "city-life", city: "chengdu", date: "2026-11-28",
    title: "成都慢生活：白天喝茶，晚上唱歌",
    summary: "成都的节奏适合把一天排满：下午茶馆，晚上火锅，深夜再去唱一场。",
    body: [
      "成都适合慢玩。下午找个茶馆坐坐，傍晚吃顿火锅，晚上再去唱歌，一天下来不赶不累。",
      "住宿建议选春熙路或太古里周边，几个热门商圈都近，打车十几分钟能到。",
      "成都场子服务细，订房时把需求说清，比如包厢位置、酒水套餐，基本都能安排到位。"
    ] }
];

window.ROUTES = [
  { city: "chongqing", name: "重庆", color: "c-cq",
    crumb: "解放碑 → 观音桥 → 江北嘴",
    stay: "住解放碑或观音桥，商圈和夜生活都集中，步行加打车都能覆盖。",
    eat: "火锅选社区老店，烧烤看人气摊，散场小面收尾。",
    play: "白天洪崖洞、李子坝打卡，晚上再进包厢，节奏刚好。",
    tip: "山城导航容易绕，提前把定位发给同行的人，集合点定在商圈地标。" },
  { city: "chengdu", name: "成都", color: "c-cd",
    crumb: "春熙路 → 太古里 → 九眼桥",
    stay: "住春熙路/太古里周边，去九眼桥和桐梓林都不远。",
    eat: "火锅、串串、冒菜轮着来，微辣是对外地人最后的温柔。",
    play: "下午茶馆掏耳朵，晚上九眼桥散步，再去唱一场。",
    tip: "成都局节奏慢，别把行程排太满，留出聊天的时间。" }
];
