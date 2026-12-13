import PolicyTable from "../policy-table";
import PolicyText from "../policy-text";
import { IPolicyContentProps } from "./policy-content.interface";

export default function PolicyContent(props: IPolicyContentProps) {
  const { content } = props;
  const { paragraphs, listIntro, list, ordered, table, closing } = content;

  return (
    <>
      {paragraphs?.map((text) => (
        <p key={text}>
          <PolicyText text={text} />
        </p>
      ))}
      {listIntro && (
        <p className="text-white-secondary">
          <PolicyText text={listIntro} />
        </p>
      )}
      {list && !ordered && (
        <ul className="flex flex-col gap-3">
          {list.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-[0.65em] size-2 shrink-0 rounded-full bg-primary"
              />
              <span>
                <PolicyText text={item} />
              </span>
            </li>
          ))}
        </ul>
      )}
      {list && ordered && (
        <ol className="flex flex-col gap-3">
          {list.map((item, index) => (
            <li key={item} className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary font-heading text-lg leading-none text-white-secondary"
              >
                {index + 1}
              </span>
              <span>
                <PolicyText text={item} />
              </span>
            </li>
          ))}
        </ol>
      )}
      {table && <PolicyTable table={table} />}
      {closing?.map((text) => (
        <p key={text}>
          <PolicyText text={text} />
        </p>
      ))}
    </>
  );
}
