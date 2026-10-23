import { cn, getShortLabel, getShortUrl } from "~/lib/utils";

interface Props {
  shortCode: string;
  codeOnly?: boolean;
  className?: string;
}

const ShortLink = ({ shortCode, codeOnly, className }: Props) => (
  <a
    href={getShortUrl(shortCode)}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      "font-bold wrap-anywhere text-link underline-offset-4 hover:underline",
      className
    )}
  >
    {codeOnly ? `/${shortCode}` : getShortLabel(shortCode)}
  </a>
);

export default ShortLink;
