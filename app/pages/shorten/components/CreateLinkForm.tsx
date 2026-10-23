import { useState, type FormEvent } from "react";
import AliasInput from "~/components/AliasInput";
import CopyButton from "~/components/CopyButton";
import Field, { describeField } from "~/components/Field";
import ShortLink from "~/components/ShortLink";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { toastError } from "~/lib/api";
import { isValidUrl } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";

interface Props {
  initialUrl: string;
  links: ShortenedUrl[];
  onCreated: (link: ShortenedUrl) => void;
}

const CreateLinkForm = ({ initialUrl, links, onCreated }: Props) => {
  const [url, setUrl] = useState(initialUrl);
  const [alias, setAlias] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [newCode, setNewCode] = useState<string | null>(null);

  const isNewLinkListed = links.some(({ shortCode }) => shortCode === newCode);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValidUrl(url)) {
      setError("enter a full link, like example.com/page");
      return;
    }
    setIsSaving(true);
    try {
      const link = await authRequest<ShortenedUrl>("/api/url/shorten", {
        method: "POST",
        body: {
          defaultUrl: url.trim(),
          linkType: "normal",
          ...(alias && { customAlias: alias }),
        },
      });
      onCreated(link);
      setNewCode(link.shortCode);
      setUrl("");
      setAlias("");
    } catch (err) {
      toastError(err, "Could not create the link");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <section aria-label="New link" className="rounded-md bg-panel p-5 sm:p-6">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_auto]"
      >
        <Field id="long-url" label="Long link" error={error}>
          <Input
            {...describeField("long-url", error)}
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError(null);
            }}
            inputMode="url"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder="https://example.com/a-long-page-address"
          />
        </Field>
        <Field
          id="alias"
          label="Short name"
          optional
          hint="Leave it empty and we will make one."
        >
          <AliasInput id="alias" value={alias} onChange={setAlias} />
        </Field>
        <Button type="submit" disabled={isSaving} className="lg:mt-6">
          {isSaving ? "Creating..." : "Create link"}
        </Button>
      </form>
      <div role="status">
        {newCode && isNewLinkListed && (
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-5">
            <p className="min-w-0">
              <span className="block text-success">✓ Your link is ready</span>
              <ShortLink shortCode={newCode} className="text-2xl" />
            </p>
            <CopyButton shortCode={newCode} variant="default" />
          </div>
        )}
      </div>
    </section>
  );
};

export default CreateLinkForm;
