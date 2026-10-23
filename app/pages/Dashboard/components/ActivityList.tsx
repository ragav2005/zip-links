import { formatTimeAgo } from "~/lib/utils";
import type { RecentActivities } from "~/types/RecentActivites";

const VISIBLE_COUNT = 5;

const ActivityList = ({ activities }: { activities: RecentActivities[] }) =>
  activities.length === 0 ? (
    <p className="text-muted-foreground">Nothing has happened yet.</p>
  ) : (
    <ul className="divide-y">
      {activities.slice(0, VISIBLE_COUNT).map(({ _id, message, createdAt }) => (
        <li key={_id} className="py-3 first:pt-0 last:pb-0">
          <p className="wrap-anywhere">{message}</p>
          <time
            dateTime={createdAt}
            title={new Date(createdAt).toLocaleString()}
            className="text-sm text-muted-foreground"
          >
            {formatTimeAgo(createdAt)}
          </time>
        </li>
      ))}
    </ul>
  );

export default ActivityList;
