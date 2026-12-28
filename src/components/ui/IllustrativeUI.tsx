import type { UiVariant } from "@/lib/data";

type Props = { variant: UiVariant; labels: string[]; title: string };

/** Pure CSS/JSX grayscale sketch. Labelled so it is never mistaken for a real screenshot. */
export default function IllustrativeUI({ variant, labels, title }: Props) {
  return (
    <div className="ui" role="img" aria-label={`Illustrative UI sketch for ${title}`}>
      <span className="ui-tag">Illustrative UI</span>

      {variant === "app" && (
        <div className="ui-phone" aria-hidden>
          <div className="ui-notch" />
          <div className="ui-head" />
          {labels.map((l, i) => (
            <div key={l} className={`ui-row ${i === 0 ? "is-on" : ""}`}>
              <i />
              <span>{l}</span>
              <b />
            </div>
          ))}
          <div className="ui-tabs">
            <i />
            <i />
            <i />
            <i />
          </div>
        </div>
      )}

      {variant === "pipeline" && (
        <div className="ui-flow" aria-hidden>
          {labels.map((l, i) => (
            <div key={l} className="ui-step-wrap">
              <div className="ui-step">
                <small>{String(i + 1).padStart(2, "0")}</small>
                <span>{l}</span>
              </div>
              {i < labels.length - 1 && <div className="ui-arrow" />}
            </div>
          ))}
        </div>
      )}

      {variant === "data" && (
        <div className="ui-data" aria-hidden>
          <div className="ui-bars">
            {[38, 62, 48, 82, 56, 70, 90].map((h, i) => (
              <i key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
          <div className="ui-dots">
            {[
              [12, 70],
              [24, 52],
              [36, 58],
              [48, 36],
              [60, 40],
              [72, 22],
              [84, 26],
            ].map(([x, y], i) => (
              <i key={i} style={{ left: `${x}%`, top: `${y}%` }} />
            ))}
          </div>
          <div className="ui-legend">
            {labels.map((l) => (
              <span key={l}>{l}</span>
            ))}
          </div>
        </div>
      )}

      {variant === "voice" && (
        <div className="ui-voice" aria-hidden>
          <div className="ui-wave">
            {Array.from({ length: 21 }).map((_, i) => (
              <i key={i} style={{ animationDelay: `${i * 70}ms` }} />
            ))}
          </div>
          <div className="ui-chain">
            {labels.map((l, i) => (
              <span key={l}>
                {l}
                {i < labels.length - 1 && <em> →</em>}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
