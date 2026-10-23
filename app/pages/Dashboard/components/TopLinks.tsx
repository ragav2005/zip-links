import ShortLink from "~/components/ShortLink";
import type { StatsData } from "~/types/Stats";

const TopLinks = ({ links }: { links: StatsData["topLinks"] }) => (
  <table className="w-full table-fixed">
    <thead className="border-b text-left text-muted-foreground">
      <tr>
        <th className="pb-3 font-normal">Link</th>
        <th className="w-18 pb-3 text-right font-normal sm:w-28">Clicks</th>
        <th className="w-20 pb-3 text-right font-normal sm:w-28">Visitors</th>
      </tr>
    </thead>
    <tbody className="divide-y">
      {links.map(({ shortCode, title, clicks, uniqueVisitors }) => (
        <tr key={shortCode}>
          <td className="py-3">
            <ShortLink shortCode={shortCode} codeOnly />
            {title && (
              <span className="block truncate text-muted-foreground">
                {title}
              </span>
            )}
          </td>
          <td className="py-3 text-right font-bold tabular-nums">
            {clicks.toLocaleString()}
          </td>
          <td className="py-3 text-right tabular-nums">
            {uniqueVisitors.toLocaleString()}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default TopLinks;
