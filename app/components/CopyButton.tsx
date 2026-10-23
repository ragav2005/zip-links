import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "~/components/ui/button";
import { copyToClipboard, getShortUrl } from "~/lib/utils";

interface Props {
  shortCode: string;
  variant?: "default" | "outline";
}

const CopyButton = ({ shortCode, variant = "outline" }: Props) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = setTimeout(() => setIsCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [isCopied]);

  return (
    <Button
      variant={variant}
      size="sm"
      className="min-w-24"
      aria-label={`Copy ${shortCode}`}
      onClick={async () =>
        setIsCopied(
          await copyToClipboard(getShortUrl(shortCode), "Link copied")
        )
      }
    >
      {isCopied ? <Check /> : <Copy />}
      {isCopied ? "Copied" : "Copy"}
    </Button>
  );
};

export default CopyButton;
