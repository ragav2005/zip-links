import { describeField } from "~/components/Field";
import { getSiteConfig, normalizeUrl, toAlias } from "~/lib/utils";

interface Props {
  id: string;
  value: string;
  onChange: (value: string) => void;
}

const AliasInput = ({ id, value, onChange }: Props) => (
  <div className="flex h-11 items-center rounded-md border border-input bg-background pl-3 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-link">
    <span className="max-w-1/2 truncate text-muted-foreground">
      {normalizeUrl(getSiteConfig().SITE_URL)}/
    </span>
    <input
      {...describeField(id, null, true)}
      value={value}
      onChange={(e) => onChange(toAlias(e.target.value))}
      placeholder="summer-sale"
      maxLength={50}
      autoComplete="off"
      autoCapitalize="none"
      spellCheck={false}
      className="h-full min-w-0 flex-1 bg-transparent pr-3 pl-0.5 outline-none placeholder:text-muted-foreground/70"
    />
  </div>
);

export default AliasInput;
