import { ExternalLink } from "lucide-react";
import { useState, type Dispatch, type SetStateAction } from "react";
import { toast } from "sonner";
import CopyButton from "~/components/CopyButton";
import DeleteDialog from "~/components/DeleteDialog";
import ShortLink from "~/components/ShortLink";
import { Button } from "~/components/ui/button";
import { toastError } from "~/lib/api";
import { getShortLabel, pluralize, toAbsoluteUrl } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";

interface Props {
  item: ShortenedUrl;
  setLinks: Dispatch<SetStateAction<ShortenedUrl[]>>;
}

const LinkRow = ({ item, setLinks }: Props) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [open, setOpen] = useState(false);

  const handleDelete = async (id: string) => {
    setIsDeleting(true);
    try {
      await authRequest(`/api/url/delete/${id}`);
      setOpen(false);
      setLinks((prev) => prev.filter((link) => link._id !== id));
      toast.success("Link deleted");
    } catch (err) {
      toastError(err, "Could not delete the link");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <li className="flex flex-col gap-3 px-4 py-4 sm:px-5 md:flex-row md:items-center md:gap-6">
      <div className="min-w-0 flex-1">
        <ShortLink shortCode={item.shortCode} className="text-lg" />
        <p className="truncate text-muted-foreground" title={item.defaultUrl}>
          {item.defaultUrl}
        </p>
      </div>
      <div className="flex items-center gap-4 md:gap-6">
        <p className="mr-auto md:mr-0 md:text-right">
          <span className="font-bold">
            {pluralize(item.totalClicks, "click")}
          </span>
          <span className="block text-sm text-muted-foreground">
            {new Date(item.createdAt).toLocaleDateString([], {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </p>
        <div className="flex items-center gap-1">
          <CopyButton shortCode={item.shortCode} />
          <Button asChild variant="ghost" size="icon">
            <a
              href={toAbsoluteUrl(item.defaultUrl)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open the long link"
            >
              <ExternalLink />
            </a>
          </Button>
          <DeleteDialog
            title="Delete this link?"
            description={`${getShortLabel(item.shortCode)} will stop working. You cannot undo this.`}
            id={item._id}
            handleDelete={handleDelete}
            open={open}
            setOpen={setOpen}
            isDeleting={isDeleting}
          />
        </div>
      </div>
    </li>
  );
};

export default LinkRow;
