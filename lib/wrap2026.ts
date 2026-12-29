import type { Lang } from "@/lib/i18n";

/** Iris's 2026 Wrap. Chinese strings are her wording, character for character. */

export const WRAP_WORDS = {
  zh: ["收敛、", "开源、", "探索"],
  en: ["Convergence,", "Open source,", "Exploration"]
} as const;

export const WRAP_SUMMARY = {
  zh: "开了七条线，只有开源和内容真正跑起来了。",
  en: "I opened seven threads; only open source and content actually took off."
} as const;

export const WRAP_NUMBERS_TITLE = {
  zh: "年度关键数字",
  en: "Key numbers"
} as const;

/** Largest first. d/x/y desktop, md/mx/my from 1000px, pd/px/py below that. */
export const WRAP_PACK = {
  w: 1006,
  h: 476,
  mw: 895,
  mh: 510,
  pw: 347,
  ph: 672
} as const;

/** Each line is an unbreakable piece. Joined, the characters match Iris's text. */
export const WRAP_BUBBLES: {
  lines: { zh: string; en: string }[];
  d: number;
  x: number;
  y: number;
  md: number;
  mx: number;
  my: number;
  pd: number;
  px: number;
  py: number;
}[] = [
  {
    lines: [
      { zh: "13年产品经验", en: "13 years of " },
      { zh: "", en: "product " },
      { zh: "", en: "experience" }
    ],
    d: 372,
    x: 316,
    y: 104,
    md: 352,
    mx: 245,
    my: 0,
    pd: 236,
    px: 1,
    py: 0
  },
  {
    lines: [
      { zh: "Platform PM Skill ", en: "Platform PM Skill " },
      { zh: "30k+ views", en: "30k+ views" }
    ],
    d: 312,
    x: 692,
    y: 158,
    md: 292,
    mx: 603,
    my: 53,
    pd: 196,
    px: 150,
    py: 198
  },
  {
    lines: [
      { zh: "Verbatim ", en: "Verbatim " },
      { zh: "11个GEO实验", en: "11 GEO " },
      { zh: "", en: "experiments" }
    ],
    d: 260,
    x: 56,
    y: 216,
    md: 244,
    mx: 0,
    my: 107,
    pd: 168,
    px: 0,
    py: 299
  },
  {
    lines: [
      { zh: "9次IEEE", en: "9 IEEE " },
      { zh: "同行评审", en: "peer reviews" }
    ],
    d: 220,
    x: 144,
    y: 0,
    md: 208,
    mx: 494,
    my: 302,
    pd: 148,
    px: 150,
    py: 396
  },
  {
    lines: [
      { zh: "1次交付过的", en: "1 paid expert " },
      { zh: "付费专家咨询", en: "consultation " },
      { zh: "", en: "delivered" }
    ],
    d: 188,
    x: 619,
    y: 4,
    md: 180,
    mx: 204,
    my: 326,
    pd: 132,
    px: 2,
    py: 470
  },
  {
    lines: [
      { zh: "zeai-triage ", en: "zeai-triage, " },
      { zh: "1个开源", en: "1 open-source " },
      { zh: "工具发布", en: "tool released" }
    ],
    d: 164,
    x: 842,
    y: 1,
    md: 156,
    mx: 734,
    my: 342,
    pd: 120,
    px: 224,
    py: 534
  },
  {
    lines: [
      { zh: "上架1个", en: "1 consumer " },
      { zh: "toC产品", en: "product " },
      { zh: "零推广", en: "launched, " },
      { zh: "零下载", en: "zero promotion, " },
      { zh: "", en: "zero downloads" }
    ],
    d: 148,
    x: 0,
    y: 94,
    md: 140,
    mx: 52,
    my: 357,
    pd: 112,
    px: 110,
    py: 559
  }
];

export const WRAP_TIMELINE_TITLE = { zh: "时间线", en: "Timeline" } as const;

export const WRAP_QUARTERS: { q: string; zh: string[]; en: string[] }[] = [
  {
    q: "Q1",
    zh: [
      "1–2 月：重新申请工作签证，获批",
      "3 月：全职投入 ZEAI，任 CPO",
      "双语绘本方向停滞。原因是 OpenAI/Google 让用户自己就能生成"
    ],
    en: [
      "Jan–Feb: Reapplied for my work visa and got it approved",
      "Mar: Went full-time on ZEAI as CPO",
      "The bilingual picture-book direction stalled, because OpenAI and Google let users generate these themselves"
    ]
  },
  {
    q: "Q2",
    zh: ["4–6 月：回国陪孩子和家人", "5 月：职场情绪打卡 App 上线，0 推广，0 下载"],
    en: [
      "Apr–Jun: Went back to China to be with my child and family",
      "May: The workplace mood check-in app launched, with zero promotion and zero downloads"
    ]
  },
  {
    q: "Q3",
    zh: [
      "7 月：回美国，从纽约搬到南方",
      "Verbatim 推进到 pre-Alpha。Experience Graph 没找到产品形态",
      "8 月：Platform PM Skill 开源，小红书帖子爆了",
      "重写 CV，用 ikigai 框架梳理出自己的核心能力。拒绝了一个事务所的合伙邀请",
      "9 月底：亲子沟通教练「彼此」进入 TestFlight"
    ],
    en: [
      "Jul: Returned to the US and moved from New York to the South",
      "Verbatim reached pre-Alpha. Experience Graph never found a product form",
      "Aug: Open-sourced Platform PM Skill, and the Xiaohongshu post took off",
      "Rewrote my CV and used the ikigai framework to map my core strengths. Turned down a partnership offer from a firm",
      'Late Sep: The parent-child communication coach "彼此" entered TestFlight'
    ]
  },
  {
    q: "Q4",
    zh: [
      "10 月：AI PM 咨询服务上线，交付了一次付费专家咨询",
      "10 月：Verbatim 改成非商业的 SEO/GEO 实验",
      "10 月底：论文开始跑真实实验。11 月底 zeai-triage 开源发布",
      "pm-workbench 基础功能基本完成，evals 还没跑",
      "12 月：zeai-triage 发布到 PyPI",
      '12 月：自我复盘之后，方向收敛到"平台工具 + AI 辅助内容审核"'
    ],
    en: [
      "Oct: Launched the AI PM consulting service and delivered one paid expert consultation",
      "Oct: Turned Verbatim into a non-commercial SEO/GEO experiment",
      "Late Oct: The paper started running real experiments. Late Nov: Released zeai-triage as open source",
      "pm-workbench's basic features are mostly done; evals haven't been run",
      "Dec: Published zeai-triage to PyPI",
      'Dec: After a self-review, my direction narrowed to "platform tools + AI-assisted content moderation"'
    ]
  }
];

export const WRAP_DONE_TITLE = {
  zh: "我做成的事（Top 5）",
  en: "What I got done (Top 5)"
} as const;

export const WRAP_DONE = {
  zh: [
    "签证获批：这是全年其他事情的前提，而且是一次就办成的",
    "Platform PM Skill 开源、爆帖：全年唯一有外部规模反馈的作品，直接带来了大量粉丝",
    "zeai-triage 开源发布：说好的事按期交付了，而且正好落在长期主线（内容审核）上",
    '交付一次付费专家咨询：有人愿意为"平台 PM 视角 + 公开研究"付钱，这是市场给的真实信号',
    "论文实验跑起来，同时做 IEEE 审稿：在 AI 研究这条线上有了可以验证的产出和外部身份"
  ],
  en: [
    "Visa approved: the precondition for everything else this year, and it went through on the first try",
    "Platform PM Skill open source and viral post: the only work this year with outside feedback at scale, and it directly brought many followers",
    "zeai-triage open-source release: delivered on schedule as promised, and it sits right on my long-term focus (content moderation)",
    'One paid expert consultation delivered: someone was willing to pay for "a platform PM\'s perspective + public research", a real signal from the market',
    "Paper experiments up and running, plus IEEE reviewing: verifiable output and an outside role on the AI research track"
  ]
} as const;

export const WRAP_DROPPED_TITLE = {
  zh: "我放弃 / 失败的事",
  en: "What I dropped or failed at"
} as const;

export const WRAP_DROPPED = {
  zh: [
    '双语绘本：原本是学习引擎的切入点。结果停滞了。真实原因是护城河建在"生成能力"上，而大模型厂商把这层能力免费送给了用户',
    '职场情绪打卡 App：上线了，0 下载。真实原因是 0 推广，产品没有经过任何分发就判了死刑，所以这个失败连"需求不成立"都证明不了',
    'Verbatim：8 个 case，12 档播客，8 个用户访谈，最后 0 真实用户，降级成了实验。真实原因是内容少、全是中文，和"做国际市场"的目标自相矛盾；中间还重新定位过一次，没有进入过真实的使用环节',
    "Experience Graph：做了验证工具和用户评测。结果停在原地。真实原因是没找到产品形态，也没有训练自己的模型，概念一直没能落到具体场景里",
    "事务所合伙邀请：谈判后我主动放弃了。真实原因是对方的分成机制不给营销和管理付钱，放弃是对的判断",
    "「彼此」：从 9 月底一直停在 TestFlight，模型还在调，没有结论",
    'pm-workbench：基础功能基本完成，evals 没跑。真实原因是"没腾出时间"，本质上是排期把它排在了后面'
  ],
  en: [
    "Bilingual picture books: meant to be the entry point for a learning engine. It stalled. The real reason: the moat was built on generation, and the model makers gave that capability to users for free",
    "Workplace mood check-in app: launched, 0 downloads. The real reason: zero promotion. The product was written off without any distribution, so this failure doesn't even prove there was no demand",
    "Verbatim: 8 cases, 12 podcast episodes, 8 user interviews, and finally 0 real users, downgraded to an experiment. The real reason: little content, all in Chinese, which contradicted the goal of going international; it was also repositioned once along the way and never reached real usage",
    "Experience Graph: built a validation tool and ran user evaluations. It stayed where it was. The real reason: no product form was found, and I didn't train my own model, so the concept never landed in a concrete scenario",
    "Partnership offer from a firm: after negotiating, I walked away. The real reason: their revenue split paid nothing for marketing and management, so walking away was the right call",
    '"彼此": stuck in TestFlight since late September; the model is still being tuned, no conclusion yet',
    'pm-workbench: basic features mostly done, evals not run. The real reason: "couldn\'t find the time", which really means scheduling kept pushing it back'
  ]
} as const;

export const WRAP_PATTERNS_TITLE = {
  zh: "反复出现的模式",
  en: "Patterns that kept repeating"
} as const;

export const WRAP_PATTERNS = {
  zh: [
    "起头多，收尾少：一年里起了 7 条以上的产品线，真正发布、有外部反馈的只有开源工具和一篇帖子",
    "用 PRD 和改名代替验证：Threadwise 改成 Verbatim，PM 工具写了好几版 PRD、换了好几次名字，但这些都不产生用户数据",
    "上线即终点：情绪打卡 0 推广，Verbatim 0 用户，分发一直缺位",
    "目标和资源错位：目标是国际 SaaS，个人网络 90% 在国内，Verbatim 也是全中文。这个矛盾全年都没有处理",
    "真正有效的路径其实已经出现了：开源 + 小红书内容，Platform PM Skill 已经证明过一次，但没有被当成主策略复制"
  ],
  en: [
    "Many starts, few finishes: I started more than 7 product lines this year; only the open-source tools and one post were actually released and got outside feedback",
    "PRDs and renames in place of validation: Threadwise became Verbatim, and the PM tool went through several PRD versions and several names, but none of that produced user data",
    "Launch treated as the finish line: the mood check-in had zero promotion, Verbatim had zero users; distribution was always missing",
    "Goals and resources out of line: the goal was international SaaS, but 90% of my personal network is in China, and Verbatim was entirely in Chinese. This contradiction went unaddressed all year",
    "The path that actually worked had already shown up: open source + Xiaohongshu content. Platform PM Skill proved it once, but it was never copied as the main strategy"
  ]
} as const;

export const WRAP_SKILLS_TITLE = {
  zh: "能力变化：年初 vs 年末",
  en: "How my skills changed: start vs end of year"
} as const;

export const WRAP_SKILLS_LABEL = {
  start: { zh: "年初", en: "Start of year" },
  end: { zh: "年末", en: "End of year" }
} as const;

export const WRAP_SKILLS = {
  start: {
    zh: "年初：大厂平台 PM，依赖团队来交付",
    en: "Start of year: a platform PM at a big tech company, relying on a team to deliver"
  },
  end: {
    zh: "年末：能一个人把 AI 工具做出来并开源（Skill、CLI、pm-workbench），能跑校准实验、写单作者论文，也能审 IEEE 稿件",
    en: "End of year: able to build AI tools solo and open-source them (Skill, CLI, pm-workbench), run calibration experiments, write a single-author paper, and review IEEE manuscripts"
  },
  gap: {
    zh: "离 AI PM 还差两项核心能力：一是 evals，pm-workbench 至今没跑；二是基于真实用户数据做决策，全年没有一个产品拿到持续的使用数据。会做 AI 产品已经证明了，能判断 AI 产品做得好不好还没有证明",
    en: "Two core AI PM skills are still missing: first, evals, which pm-workbench still hasn't run; second, making decisions from real user data, since no product got sustained usage data all year. I've proven I can build AI products; I haven't yet proven I can judge whether an AI product is good"
  }
} as const;

export const WRAP_NOTES_TITLE = {
  zh: "给 2027 的 3 条建议",
  en: "3 notes for 2027"
} as const;

export const WRAP_NOTES = {
  zh: [
    "Q1 结束前给 pm-workbench 跑完第一轮 evals 并公开结果：先建一个评测集，写清指标、跑出基线，发到 GitHub 和 X。验证标准是有一份公开的 eval 报告",
    '同时进行的项目不超过 2 个，并且都要挂在"平台工具 + 内容审核"这条主线上：想开新项目，先停掉一个。验证标准是任何时候都列得出这 2 个项目的名字',
    '每次发布都要带分发计划和停止信号：发布前写好在哪些渠道发、发多少条，以及多少周内达不到多少用户就停。验证标准是 2027 年不再出现"0 推广"的发布'
  ],
  en: [
    "Before Q1 ends, finish the first round of evals for pm-workbench and publish the results: build an eval set, define the metrics, run a baseline, and post it on GitHub and X. Done when there is a public eval report",
    'No more than 2 projects at a time, both on the "platform tools + content moderation" track: to start a new one, stop one first. Done when I can name those 2 projects at any moment',
    'Every launch comes with a distribution plan and a stop signal: before launch, write down which channels, how many posts, and the user count that, if not reached within a set number of weeks, means stopping. Done when 2027 has no launch with "zero promotion"'
  ]
} as const;

export const WRAP_RETRO = {
  zh: "2026 年是我离开字节跳动、开始自由探索的第一年。从签证、回家陪伴家人，到 experience graph、Verbatim 和 ZEAI，我在一次次实验里做出想法、验证想法；也完成了 9 次同行评审。这一年生活质量有所下降，精神世界却异常充实。",
  en: "2026 was my first year after leaving ByteDance, a year of free exploration. From the visa process and months at home with family to experience graph, Verbatim and ZEAI, I built and tested ideas through experiment after experiment, and completed nine peer reviews. Life got a little harder this year; my inner world was unusually full."
} as const;

const NOTE_MARK = { zh: "验证标准", en: "Done when" } as const;

export function noteParts(lang: Lang, text: string) {
  const mark = NOTE_MARK[lang];
  const at = text.indexOf(mark);
  if (at < 0) return { body: text, check: "" };
  return { body: text.slice(0, at), check: text.slice(at) };
}

/** Name is the text through the first colon, kept in the sentence. */
export function leadSplit(text: string) {
  const colon = text.includes("：") ? "：" : text.indexOf(": ") >= 0 ? ": " : "";
  if (!colon) return { name: "", rest: text };
  const at = text.indexOf(colon);
  const end = at + colon.length;
  return { name: text.slice(0, end), rest: text.slice(end) };
}

export function say(lang: Lang, copy: { zh: string; en: string }) {
  return lang === "zh" ? copy.zh : copy.en;
}
