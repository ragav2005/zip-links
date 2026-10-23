import { RefreshCw } from "lucide-react";
import { Button } from "~/components/ui/button";

interface Props {
  title: string;
  onRetry: () => void;
}

const LoadError = ({ title, onRetry }: Props) => (
  <div
    role="alert"
    className="flex flex-col items-start gap-4 rounded-md border border-danger p-5"
  >
    <div>
      <p className="font-semibold text-danger">Error: {title}</p>
      <p className="text-muted-foreground">
        Check your connection and try again.
      </p>
    </div>
    <Button variant="outline" size="sm" onClick={onRetry}>
      <RefreshCw />
      Try again
    </Button>
  </div>
);

export default LoadError;
