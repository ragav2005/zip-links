import { useState, type Dispatch, type SetStateAction } from "react";
import { toast } from "sonner";
import CountryFlag from "~/components/CountryFlag";
import DeleteDialog from "~/components/DeleteDialog";
import { toastError } from "~/lib/api";
import { pluralize, toAbsoluteUrl } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";
import type { geoRule } from "~/types/ShortenedUrl";

interface RowProps {
  name: React.ReactNode;
  destinationUrl: string;
  clicks?: number;
  action?: React.ReactNode;
}

export const DestinationRow = ({
  name,
  destinationUrl,
  clicks,
  action,
}: RowProps) => (
  <li className="flex min-h-16 flex-wrap items-center gap-x-4 gap-y-1 px-4 py-3 sm:flex-nowrap sm:px-5">
    <span className="flex min-w-0 flex-1 items-center gap-3 font-semibold sm:w-56 sm:flex-none">
      {name}
    </span>
    <a
      href={toAbsoluteUrl(destinationUrl)}
      target="_blank"
      rel="noopener noreferrer"
      title={destinationUrl}
      className="order-last w-full truncate text-link underline-offset-4 hover:underline sm:order-none sm:w-auto sm:flex-1"
    >
      {destinationUrl}
    </a>
    <span className="text-right tabular-nums">
      {clicks !== undefined && pluralize(clicks, "click")}
    </span>
    <span className="flex w-10 justify-end">{action}</span>
  </li>
);

interface Props {
  rule: geoRule;
  linkId: string;
  setGeoLinks: Dispatch<SetStateAction<ShortenedUrl[]>>;
  onChange: () => void;
}

const CountryRuleRow = ({ rule, linkId, setGeoLinks, onChange }: Props) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [open, setOpen] = useState(false);

  const handleDelete = async (ruleId: string) => {
    setIsDeleting(true);
    try {
      const geoRules = await authRequest<geoRule[]>(
        `/api/url/${linkId}/remove-geo-rule/${ruleId}`
      );
      setOpen(false);
      setGeoLinks((prev) =>
        prev.map((link) => (link._id === linkId ? { ...link, geoRules } : link))
      );
      onChange();
      toast.success(`${rule.country} removed`);
    } catch (err) {
      toastError(err, "Could not remove the country");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <DestinationRow
      name={
        <>
          <CountryFlag code={rule.countryCode} />
          {rule.country}
        </>
      }
      destinationUrl={rule.destinationUrl}
      clicks={rule.clicks}
      action={
        <DeleteDialog
          label={`Remove ${rule.country}`}
          title={`Remove ${rule.country}?`}
          description="Visitors from there will go to the default page instead."
          id={rule._id}
          handleDelete={handleDelete}
          open={open}
          setOpen={setOpen}
          isDeleting={isDeleting}
        />
      }
    />
  );
};

export default CountryRuleRow;
