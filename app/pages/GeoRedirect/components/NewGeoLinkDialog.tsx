import { Plus } from "lucide-react";
import {
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import { toast } from "sonner";
import AliasInput from "~/components/AliasInput";
import Field, { describeField } from "~/components/Field";
import { Button } from "~/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";
import { Input } from "~/components/ui/input";
import { toastError } from "~/lib/api";
import { isValidUrl } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";

interface Props {
  setGeoLinks: Dispatch<SetStateAction<ShortenedUrl[]>>;
  onChange: () => void;
}

const NewGeoLinkDialog = ({ setGeoLinks, onChange }: Props) => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [defaultUrl, setDefaultUrl] = useState("");
  const [alias, setAlias] = useState("");
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      title: title.trim() ? undefined : "give this link a name",
      url: isValidUrl(defaultUrl)
        ? undefined
        : "enter a full link, like example.com/page",
    };
    setErrors(nextErrors);
    if (nextErrors.title || nextErrors.url) return;

    setIsSaving(true);
    try {
      const link = await authRequest<ShortenedUrl>("/api/url/shorten", {
        method: "POST",
        body: {
          defaultUrl: defaultUrl.trim(),
          linkType: "geo",
          title: title.trim(),
          ...(alias && { customAlias: alias }),
        },
      });
      setGeoLinks((prev) => [link, ...prev]);
      onChange();
      setOpen(false);
      setTitle("");
      setDefaultUrl("");
      setAlias("");
      toast.success("Geo link created. Now add a country.");
    } catch (err) {
      toastError(err, "Could not create the geo link");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        setErrors({});
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <Plus />
          New geo link
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>New geo link</DialogTitle>
          <DialogDescription>
            Start with the default page. You add countries after this.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field
            id="geo-title"
            label="Name"
            error={errors.title}
            hint="Only you see this."
          >
            <Input
              {...describeField("geo-title", errors.title, true)}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              autoComplete="off"
              placeholder="Summer sale"
            />
          </Field>
          <Field
            id="geo-url"
            label="Default page"
            error={errors.url}
            hint="For visitors from any country you have not added."
          >
            <Input
              {...describeField("geo-url", errors.url, true)}
              value={defaultUrl}
              onChange={(e) => setDefaultUrl(e.target.value)}
              inputMode="url"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              placeholder="https://example.com/page"
            />
          </Field>
          <Field
            id="geo-alias"
            label="Short name"
            optional
            hint="Leave it empty and we will make one."
          >
            <AliasInput id="geo-alias" value={alias} onChange={setAlias} />
          </Field>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              {isSaving ? "Creating..." : "Create geo link"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewGeoLinkDialog;
