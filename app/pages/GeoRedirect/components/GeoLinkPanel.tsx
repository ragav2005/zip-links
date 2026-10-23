import { Globe } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { toast } from "sonner";
import CopyButton from "~/components/CopyButton";
import DeleteDialog from "~/components/DeleteDialog";
import ShortLink from "~/components/ShortLink";
import { toastError } from "~/lib/api";
import { getShortLabel, pluralize } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";
import CountryRuleRow, { DestinationRow } from "./CountryRuleRow";
import NewCountryRuleDialog from "./NewCountryRuleDialog";

interface Props {
  link: ShortenedUrl;
  setGeoLinks: Dispatch<SetStateAction<ShortenedUrl[]>>;
  onChange: () => void;
}

const GeoLinkPanel = ({ link, setGeoLinks, onChange }: Props) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [open, setOpen] = useState(false);
  const rules = link.geoRules ?? [];

  const handleDelete = async (id: string) => {
    setIsDeleting(true);
    try {
      await authRequest(`/api/url/delete/${id}`);
      setOpen(false);
      setGeoLinks((prev) => prev.filter((item) => item._id !== id));
      onChange();
      toast.success("Geo link deleted");
    } catch (err) {
      toastError(err, "Could not delete the link");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <article className="overflow-hidden rounded-md border bg-panel">
      <header className="flex flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-5">
        <div className="min-w-0">
          <h3 className="text-xl font-bold wrap-anywhere">{link.title}</h3>
          <ShortLink shortCode={link.shortCode} className="text-lg" />
        </div>
        <div className="flex items-center gap-1">
          <span className="mr-3 font-bold">
            {pluralize(link.totalClicks, "click")}
          </span>
          <CopyButton shortCode={link.shortCode} />
          <DeleteDialog
            title="Delete this geo link?"
            description={`${getShortLabel(link.shortCode)} will stop working and its countries will be removed. You cannot undo this.`}
            id={link._id}
            handleDelete={handleDelete}
            open={open}
            setOpen={setOpen}
            isDeleting={isDeleting}
          />
        </div>
      </header>
      <ul className="divide-y border-y bg-row">
        {rules.map((rule) => (
          <CountryRuleRow
            key={rule._id}
            rule={rule}
            linkId={link._id}
            setGeoLinks={setGeoLinks}
            onChange={onChange}
          />
        ))}
        <DestinationRow
          name={
            <>
              <Globe
                className="size-6 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              {rules.length ? "Everyone else" : "Everyone"}
            </>
          }
          destinationUrl={link.defaultUrl}
        />
      </ul>
      <div className="px-4 py-4 sm:px-5">
        <NewCountryRuleDialog
          linkId={link._id}
          usedCodes={rules.map(({ countryCode }) => countryCode)}
          setGeoLinks={setGeoLinks}
          onChange={onChange}
        />
      </div>
    </article>
  );
};

export default GeoLinkPanel;
