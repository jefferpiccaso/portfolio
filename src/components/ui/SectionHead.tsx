import { SECTION_TAGS } from "@/lib/data";

type Props = {
  id: keyof typeof SECTION_TAGS | string;
  /** Plain text before the italic accent word. */
  lead: string;
  /** The single Instrument Serif italic word at the end. */
  accent: string;
  className?: string;
};

export default function SectionHead({ id, lead, accent, className = "" }: Props) {
  return (
    <header className={className}>
      <p className="tag rv">{SECTION_TAGS[id]}</p>
      <h2 id={`${id}-title`} className="h2">
        <span className="rv-mask">
          <span>
            {lead} <em>{accent}</em>
          </span>
        </span>
      </h2>
    </header>
  );
}
