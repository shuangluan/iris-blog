import type { Lang } from "@/lib/i18n";
import {
  WRAP_BUBBLES,
  WRAP_DONE,
  WRAP_DROPPED,
  WRAP_NOTES,
  WRAP_PATTERNS,
  WRAP_QUARTERS,
  WRAP_RETRO,
  WRAP_SKILLS,
  WRAP_SUMMARY,
  WRAP_WORDS,
  leadSplit
} from "@/lib/wrap2026";

/** Pomelo English review copy, character for character. */
export const REVIEW_EN = {
  words: ["Convergence", "Open source", "Exploration"],
  ring: "Convergence · Open source · Exploration · ",
  summary: "I opened seven threads; only open source and content actually took off.",
  keyNumbers: [
    { big: "13", text: "years of product experience", size: 1 },
    { big: "30k+", text: "Platform PM Skill views", size: 2 },
    { big: "11", text: "Verbatim GEO experiments", size: 2 },
    { big: "9", text: "IEEE peer reviews", size: 3 },
    { big: "1", text: "paid expert consultation delivered", size: 3 },
    { big: "1", text: "open-source tool released: zeai-triage", size: 3 },
    { big: "1", text: "consumer product launched, zero promotion, zero downloads", size: 2 }
  ],
  quarters: [
    {
      q: "Q1",
      items: [
        "Jan–Feb: Reapplied for my work visa and got it approved",
        "Mar: Went full-time on ZEAI as CPO",
        "The bilingual picture-book direction stalled, because OpenAI and Google let users generate these themselves"
      ]
    },
    {
      q: "Q2",
      items: [
        "Apr–Jun: Went back to China to be with my child and family",
        "May: The workplace mood check-in app launched, with zero promotion and zero downloads"
      ]
    },
    {
      q: "Q3",
      items: [
        "Jul: Returned to the US and moved from New York to the South",
        "Verbatim reached pre-Alpha. Experience Graph never found a product form",
        "Aug: Open-sourced Platform PM Skill, and the Xiaohongshu post took off",
        "Rewrote my CV and used the ikigai framework to map my core strengths. Turned down a partnership offer from a firm",
        "Late Sep: The parent-child communication coach “彼此” entered TestFlight"
      ]
    },
    {
      q: "Q4",
      items: [
        "Oct: Launched the AI PM consulting service and delivered one paid expert consultation",
        "Oct: Turned Verbatim into a non-commercial SEO/GEO experiment",
        "Late Oct: The paper started running real experiments. Late Nov: Released zeai-triage as open source",
        "pm-workbench's basic features are mostly done; evals haven't been run",
        "Dec: Published zeai-triage to PyPI",
        "Dec: After a self-review, my direction narrowed to “platform tools + AI-assisted content moderation”"
      ]
    }
  ],
  done: [
    ["Visa approved", "the precondition for everything else this year, and it went through on the first try"],
    [
      "Platform PM Skill open source and viral post",
      "the only work this year with outside feedback at scale, and it directly brought many followers"
    ],
    [
      "zeai-triage open-source release",
      "delivered on schedule as promised, and it sits right on my long-term focus (content moderation)"
    ],
    [
      "One paid expert consultation delivered",
      "someone was willing to pay for “a platform PM's perspective + public research”, a real signal from the market"
    ],
    [
      "Paper experiments up and running, plus IEEE reviewing",
      "verifiable output and an outside role on the AI research track"
    ]
  ],
  dropped: [
    [
      "Bilingual picture books",
      "Meant to be the entry point for a learning engine. It stalled.",
      "The moat was built on generation, and the model makers gave that capability to users for free"
    ],
    [
      "Workplace mood check-in app",
      "Launched, 0 downloads.",
      "Zero promotion. The product was written off without any distribution, so this failure doesn't even prove there was no demand"
    ],
    [
      "Verbatim",
      "8 cases, 12 podcast episodes, 8 user interviews, and finally 0 real users, downgraded to an experiment.",
      "Little content, all in Chinese, which contradicted the goal of going international; it was also repositioned once along the way and never reached real usage"
    ],
    [
      "Experience Graph",
      "Built a validation tool and ran user evaluations. It stayed where it was.",
      "No product form was found, and I didn't train my own model, so the concept never landed in a concrete scenario"
    ],
    [
      "Partnership offer from a firm",
      "After negotiating, I walked away.",
      "Their revenue split paid nothing for marketing and management, so walking away was the right call"
    ],
    ["“彼此”", "Stuck in TestFlight since late September; the model is still being tuned, no conclusion yet", ""],
    [
      "pm-workbench",
      "Basic features mostly done, evals not run.",
      "“Couldn't find the time”, which really means scheduling kept pushing it back"
    ]
  ],
  patterns: [
    [
      "Many starts, few finishes",
      "I started more than 7 product lines this year; only the open-source tools and one post were actually released and got outside feedback"
    ],
    [
      "PRDs and renames in place of validation",
      "Threadwise became Verbatim, and the PM tool went through several PRD versions and several names, but none of that produced user data"
    ],
    [
      "Launch treated as the finish line",
      "The mood check-in had zero promotion, Verbatim had zero users; distribution was always missing"
    ],
    [
      "Goals and resources out of line",
      "The goal was international SaaS, but 90% of my personal network is in China, and Verbatim was entirely in Chinese. This contradiction went unaddressed all year"
    ],
    [
      "The path that actually worked had already shown up",
      "Open source + Xiaohongshu content. Platform PM Skill proved it once, but it was never copied as the main strategy"
    ]
  ],
  skills: {
    start: "A platform PM at a big tech company, relying on a team to deliver",
    end: "Able to build AI tools solo and open-source them (Skill, CLI, pm-workbench), run calibration experiments, write a single-author paper, and review IEEE manuscripts",
    missing:
      "Two core AI PM skills are still missing: first, evals, which pm-workbench still hasn't run; second, making decisions from real user data, since no product got sustained usage data all year. I've proven I can build AI products; I haven't yet proven I can judge whether an AI product is good"
  },
  notes: [
    "Before Q1 ends, finish the first round of evals for pm-workbench and publish the results: build an eval set, define the metrics, run a baseline, and post it on GitHub and X. Done when there is a public eval report",
    "No more than 2 projects at a time, both on the “platform tools + content moderation” track: to start a new one, stop one first. Done when I can name those 2 projects at any moment",
    "Every launch comes with a distribution plan and a stop signal: before launch, write down which channels, how many posts, and the user count that, if not reached within a set number of weeks, means stopping. Done when 2027 has no launch with “zero promotion”"
  ],
  retro:
    "2026 was my first year after leaving ByteDance, a year of free exploration. From the visa process and months at home with family to experience graph, Verbatim and ZEAI, I built and tested ideas through experiment after experiment, and completed nine peer reviews. Life got a little harder this year; my inner world was unusually full."
} as const;

const KEY_BIG = ["13", "30k+", "11", "9", "1", "1", "1"] as const;
const KEY_SIZE = [1, 2, 2, 3, 3, 3, 2] as const;

export function reviewWords(lang: Lang) {
  return lang === "zh" ? [...WRAP_WORDS.zh] : [...REVIEW_EN.words];
}

export function reviewRing(lang: Lang) {
  if (lang === "en") return REVIEW_EN.ring.repeat(4);
  const unit = `${WRAP_WORDS.zh.join("")} · `;
  let text = "";
  while (text.length < 96) text += unit;
  return text;
}

export function reviewSummary(lang: Lang) {
  return lang === "zh" ? WRAP_SUMMARY.zh : REVIEW_EN.summary;
}

export function reviewKeys(lang: Lang) {
  return KEY_BIG.map((big, index) => ({
    big,
    size: KEY_SIZE[index],
    text:
      lang === "zh"
        ? WRAP_BUBBLES[index].lines.map((line) => line.zh).join("")
        : REVIEW_EN.keyNumbers[index].text
  }));
}

export function reviewQuarters(lang: Lang) {
  if (lang === "en") return REVIEW_EN.quarters.map((quarter) => ({ q: quarter.q, items: [...quarter.items] }));
  return WRAP_QUARTERS.map((quarter) => ({ q: quarter.q, items: quarter.zh }));
}

/** Title keeps the colon so the Chinese sentence stays intact. */
function splitNamed(text: string) {
  const { name, rest } = leadSplit(text);
  if (!name) return { title: text, body: "" };
  return { title: name, body: rest };
}

export function reviewDone(lang: Lang) {
  if (lang === "en") return REVIEW_EN.done.map(([title, body]) => ({ title, body }));
  return WRAP_DONE.zh.map((item) => splitNamed(item));
}

export function reviewDropped(lang: Lang) {
  if (lang === "en") {
    return REVIEW_EN.dropped.map(([title, body, why]) => ({ title, body, why }));
  }
  return WRAP_DROPPED.zh.map((item) => {
    const { title, body } = splitNamed(item);
    const at = body.indexOf("真实原因");
    if (at < 0) return { title, body, why: "" };
    return { title, body: body.slice(0, at), why: body.slice(at) };
  });
}

export function reviewPatterns(lang: Lang) {
  if (lang === "en") return REVIEW_EN.patterns.map(([title, body]) => ({ title, body }));
  return WRAP_PATTERNS.zh.map((item) => splitNamed(item));
}

export function reviewSkills(lang: Lang) {
  if (lang === "en") return REVIEW_EN.skills;
  return {
    start: WRAP_SKILLS.start.zh,
    end: WRAP_SKILLS.end.zh,
    missing: WRAP_SKILLS.gap.zh
  };
}

export function reviewNotes(lang: Lang) {
  return lang === "zh" ? [...WRAP_NOTES.zh] : [...REVIEW_EN.notes];
}

export function reviewRetro(lang: Lang) {
  return lang === "zh" ? WRAP_RETRO.zh : REVIEW_EN.retro;
}
