import type { Lang } from "@/lib/i18n";
import {
  WRAP_BUBBLES,
  WRAP_DONE,
  WRAP_DONE_TITLE,
  WRAP_DROPPED,
  WRAP_DROPPED_TITLE,
  WRAP_NOTES,
  WRAP_NOTES_TITLE,
  WRAP_NUMBERS_TITLE,
  WRAP_PACK,
  WRAP_RETRO,
  WRAP_PATTERNS,
  WRAP_PATTERNS_TITLE,
  WRAP_QUARTERS,
  WRAP_SKILLS,
  WRAP_SKILLS_TITLE,
  WRAP_SUMMARY,
  WRAP_TIMELINE_TITLE,
  leadSplit,
  noteParts,
  say
} from "@/lib/wrap2026";

function Line({ rule = false, children }: { rule?: boolean; children: React.ReactNode }) {
  return (
    <span className="yir-line">
      <span className="yir-row">
        {rule ? <span className="yir-join" aria-hidden="true" /> : null}
        {children}
      </span>
    </span>
  );
}

function Named({ text }: { text: string }) {
  const { name, rest } = leadSplit(text);
  return (
    <p className="yir-wrap-copy">
      {name ? <span className="yir-name">{name}</span> : null}
      {rest}
    </p>
  );
}

export function YearWrap({ lang }: { lang: Lang }) {
  const done = WRAP_DONE[lang];
  const dropped = WRAP_DROPPED[lang];
  const patterns = WRAP_PATTERNS[lang];
  const notes = WRAP_NOTES[lang];

  return (
    <>
      <section className="yir-spread yir-wrap">
        <Line>
          <p className="yir-lede">{say(lang, WRAP_SUMMARY)}</p>
        </Line>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_NUMBERS_TITLE)}</h2>
        <ul
          className="yir-pack"
          style={{
            ["--pw" as string]: `${WRAP_PACK.pw}px`,
            ["--ph" as string]: `${WRAP_PACK.ph}px`,
            ["--mw" as string]: `${WRAP_PACK.mw}px`,
            ["--mh" as string]: `${WRAP_PACK.mh}px`,
            ["--w" as string]: `${WRAP_PACK.w}px`,
            ["--h" as string]: `${WRAP_PACK.h}px`
          }}
        >
          {WRAP_BUBBLES.map((bubble, index) => (
            <li
              key={bubble.lines[0].zh}
              className={index === 0 ? "yir-bubble yir-bubble-lead" : "yir-bubble"}
              style={{
                ["--d" as string]: `${bubble.d}px`,
                ["--x" as string]: `${bubble.x}px`,
                ["--y" as string]: `${bubble.y}px`,
                ["--md" as string]: `${bubble.md}px`,
                ["--mx" as string]: `${bubble.mx}px`,
                ["--my" as string]: `${bubble.my}px`,
                ["--pd" as string]: `${bubble.pd}px`,
                ["--px" as string]: `${bubble.px}px`,
                ["--py" as string]: `${bubble.py}px`
              }}
            >
              <span>
                {bubble.lines.map((line, lineIndex) => {
                  const text = say(lang, line);
                  if (!text) return null;
                  return (
                    <span key={lineIndex} className="yir-chunk">
                      {text}
                    </span>
                  );
                })}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_TIMELINE_TITLE)}</h2>
        <div className="yir-wrap-list">
          {WRAP_QUARTERS.map((quarter) => (
            <div key={quarter.q} className="yir-q">
              <p className="yir-tl-when">{quarter.q}</p>
              <div>
                {quarter[lang].map((item) => (
                  <Line key={item} rule>
                    <p className="yir-wrap-copy">{item}</p>
                  </Line>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_DONE_TITLE)}</h2>
        <div className="yir-wrap-list">
          {done.map((item, index) => (
            <Line key={item} rule>
              <div className="yir-idx-row">
                <span className="yir-idx">{index + 1}</span>
                <p className="yir-wrap-copy">{item}</p>
              </div>
            </Line>
          ))}
        </div>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_DROPPED_TITLE)}</h2>
        <div className="yir-wrap-list">
          {dropped.map((item) => (
            <Line key={item} rule>
              <Named text={item} />
            </Line>
          ))}
        </div>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_PATTERNS_TITLE)}</h2>
        <div className="yir-wrap-list">
          {patterns.map((item) => (
            <Line key={item} rule>
              <Named text={item} />
            </Line>
          ))}
        </div>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_SKILLS_TITLE)}</h2>
        <div className="yir-compare">
          <Line>
            <p className="yir-wrap-copy">{say(lang, WRAP_SKILLS.start)}</p>
          </Line>
          <Line>
            <p className="yir-wrap-copy">{say(lang, WRAP_SKILLS.end)}</p>
          </Line>
        </div>
        <Line>
          <p className="yir-wrap-copy yir-gap">{say(lang, WRAP_SKILLS.gap)}</p>
        </Line>
      </section>

      <section className="yir-spread yir-wrap">
        <h2 className="yir-label">{say(lang, WRAP_NOTES_TITLE)}</h2>
        <div className="yir-wrap-list">
          {notes.map((item, index) => {
            const parts = noteParts(lang, item);
            return (
              <Line key={item} rule>
                <div className="yir-idx-row">
                  <span className="yir-idx">{index + 1}</span>
                  <p className="yir-wrap-copy">
                    {parts.body}
                    {parts.check ? <span className="yir-criterion">{parts.check}</span> : null}
                  </p>
                </div>
              </Line>
            );
          })}
        </div>
      </section>

      <section className="yir-spread yir-wrap">
        <Line>
          <p className="yir-retro">{say(lang, WRAP_RETRO)}</p>
        </Line>
      </section>
    </>
  );
}
