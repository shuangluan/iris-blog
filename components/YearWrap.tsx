import type { Lang } from "@/lib/i18n";
import {
  WRAP_DONE,
  WRAP_DONE_TITLE,
  WRAP_DROPPED,
  WRAP_DROPPED_TITLE,
  WRAP_NOTES,
  WRAP_NOTES_TITLE,
  WRAP_NUMBERS,
  WRAP_NUMBERS_TITLE,
  WRAP_PATTERNS,
  WRAP_PATTERNS_TITLE,
  WRAP_QUARTERS,
  WRAP_SKILLS,
  WRAP_SKILLS_LABEL,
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
        <div className="yir-wrap-list">
          {WRAP_NUMBERS.map((row) => (
            <Line key={row.zh} rule>
              {row.num ? (
                <div className="yir-stat-row">
                  <p className="yir-stat">{row.num}</p>
                  <p className="yir-wrap-copy">{lang === "zh" ? row.zh : row.en}</p>
                </div>
              ) : (
                <p className="yir-stat-note">{lang === "zh" ? row.zh : row.en}</p>
              )}
            </Line>
          ))}
        </div>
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
              <p className="yir-wrap-copy">
                <span className="yir-idx">{index + 1}</span>
                {item}
              </p>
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
            <div>
              <p className="yir-label">{say(lang, WRAP_SKILLS_LABEL.start)}</p>
              <p className="yir-wrap-copy">{say(lang, WRAP_SKILLS.start)}</p>
            </div>
          </Line>
          <Line>
            <div>
              <p className="yir-label">{say(lang, WRAP_SKILLS_LABEL.end)}</p>
              <p className="yir-wrap-copy">{say(lang, WRAP_SKILLS.end)}</p>
            </div>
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
                <p className="yir-wrap-copy">
                  <span className="yir-idx">{index + 1}</span>
                  {parts.body}
                  {parts.check ? <span className="yir-criterion">{parts.check}</span> : null}
                </p>
              </Line>
            );
          })}
        </div>
      </section>
    </>
  );
}
