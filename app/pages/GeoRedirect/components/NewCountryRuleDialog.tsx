import { getCode, getData } from "country-list";
import { Plus } from "lucide-react";
import {
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import { toast } from "sonner";
import { Combobox } from "~/components/ComboBox";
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
import type { geoRule } from "~/types/ShortenedUrl";

interface Props {
  linkId: string;
  usedCodes: string[];
  setGeoLinks: Dispatch<SetStateAction<ShortenedUrl[]>>;
  onChange: () => void;
}

const countryList = getData();

const NewCountryRuleDialog = ({
  linkId,
  usedCodes,
  setGeoLinks,
  onChange,
}: Props) => {
  const [open, setOpen] = useState(false);
  const [country, setCountry] = useState("");
  const [destinationUrl, setDestinationUrl] = useState("");
  const [errors, setErrors] = useState<{ country?: string; url?: string }>({});
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = {
      country: country ? undefined : "choose a country",
      url: isValidUrl(destinationUrl)
        ? undefined
        : "enter a full link, like example.in/page",
    };
    setErrors(nextErrors);
    if (nextErrors.country || nextErrors.url) return;

    setIsSaving(true);
    try {
      const geoRules = await authRequest<geoRule[]>(
        `/api/url/${linkId}/add-geo-rule`,
        {
          method: "POST",
          body: { country, countryCode: getCode(country), destinationUrl },
        }
      );
      setGeoLinks((prev) =>
        prev.map((link) => (link._id === linkId ? { ...link, geoRules } : link))
      );
      onChange();
      setOpen(false);
      setCountry("");
      setDestinationUrl("");
      toast.success(`${country} added`);
    } catch (err) {
      toastError(err, "Could not add the country");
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
        <Button variant="outline" size="sm">
          <Plus />
          Add a country
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a country</DialogTitle>
          <DialogDescription>
            Visitors from this country will go to the page you choose.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <Field id="rule-country" label="Country" error={errors.country}>
            <Combobox
              id="rule-country"
              value={country}
              setValue={setCountry}
              options={countryList.filter(
                ({ code }) => !usedCodes.includes(code)
              )}
            />
          </Field>
          <Field id="rule-url" label="Send them to" error={errors.url}>
            <Input
              {...describeField("rule-url", errors.url)}
              value={destinationUrl}
              onChange={(e) => setDestinationUrl(e.target.value)}
              inputMode="url"
              autoCapitalize="none"
              autoComplete="off"
              spellCheck={false}
              placeholder="https://example.in/page"
            />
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
              {isSaving ? "Adding..." : "Add country"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default NewCountryRuleDialog;
