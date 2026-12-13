import PolicyText from "../policy-text";
import { IPolicyTableProps } from "./policy-table.interface";

// A real table from md up. Below that each row stacks into a card, with the
// column name repeated above each cell so the pairs still read.
export default function PolicyTable(props: IPolicyTableProps) {
  const { table } = props;
  const { headers, rows } = table;

  return (
    <table className="w-full border-collapse text-left">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          {headers.map((header) => (
            <th
              key={header}
              scope="col"
              className="border-b border-ash pb-3 pr-6 align-bottom font-heading text-xl leading-none font-normal tracking-wide text-white-secondary uppercase last:pr-0"
            >
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr
            key={row[0]}
            className="flex flex-col gap-2 border-b border-ash py-4 md:table-row"
          >
            {row.map((cell, index) => (
              <td
                key={headers[index]}
                className="align-top md:py-4 md:pr-6 md:last:pr-0 first:text-white-secondary"
              >
                <span className="block font-heading text-base leading-none tracking-wide text-white-secondary/50 uppercase md:hidden">
                  {headers[index]}
                </span>
                <PolicyText text={cell} />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
