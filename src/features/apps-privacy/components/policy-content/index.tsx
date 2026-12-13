import PolicyTable from "../policy-table";
import PolicyText from "../policy-text";
import { IPolicyContentProps } from "./policy-content.interface";

export default function PolicyContent(props: IPolicyContentProps) {
  const { content } = props;
  const { paragraphs, listIntro, list, table, closing } = content;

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
      {list && (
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
      {table && <PolicyTable table={table} />}
      {closing?.map((text) => (
        <p key={text}>
          <PolicyText text={text} />
        </p>
      ))}
    </>
  );
}
