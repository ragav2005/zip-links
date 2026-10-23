import { useCallback, useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import AppLayout from "~/components/AppLayout";
import LoadError from "~/components/LoadError";
import { RowsSkeleton } from "~/components/Skeleton";
import { Input } from "~/components/ui/input";
import { toastError } from "~/lib/api";
import type { AuthState } from "~/lib/authRedirect";
import { pluralize } from "~/lib/utils";
import { authRequest } from "~/stores/useAuth";
import type ShortenedUrl from "~/types/ShortenedUrl";
import CreateLinkForm from "./components/CreateLinkForm";
import LinkRow from "./components/LinkRow";

const SEARCH_THRESHOLD = 5;

const Shorten = () => {
  const navigate = useNavigate();
  const carriedUrl = (useLocation().state as AuthState | null)?.url;
  const [initialUrl] = useState(carriedUrl ?? "");
  const [links, setLinks] = useState<ShortenedUrl[]>([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [loadFailed, setLoadFailed] = useState(false);

  const fetchLinks = useCallback(async () => {
    setIsLoading(true);
    setLoadFailed(false);
    try {
      setLinks(await authRequest<ShortenedUrl[]>("/api/url/get-urls"));
    } catch (err) {
      setLoadFailed(true);
      toastError(err, "Could not load your links");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  useEffect(() => {
    if (carriedUrl) navigate("/shorten", { replace: true, state: null });
  }, [carriedUrl, navigate]);

  const query = search.trim().toLowerCase();
  const visibleLinks = links.filter(({ shortCode, defaultUrl }) =>
    `${shortCode} ${defaultUrl}`.toLowerCase().includes(query)
  );

  return (
    <AppLayout title="Links">
      <CreateLinkForm
        initialUrl={initialUrl}
        links={links}
        onCreated={(link) => {
          setLinks((prev) => [link, ...prev]);
          setSearch("");
        }}
      />

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-2xl font-extrabold">
            {isLoading || loadFailed || links.length === 0
              ? "Your links"
              : pluralize(links.length, "link")}
          </h2>
          {(links.length > SEARCH_THRESHOLD || query) && (
            <Input
              type="search"
              aria-label="Search your links"
              placeholder="Search your links"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="sm:w-72"
            />
          )}
        </div>

        {isLoading ? (
          <RowsSkeleton />
        ) : loadFailed ? (
          <LoadError
            title="We could not load your links"
            onRetry={fetchLinks}
          />
        ) : links.length === 0 ? (
          <p className="rounded-md border border-dashed border-input px-5 py-10 text-muted-foreground">
            No links yet. Paste a long link above and it will show up here with
            its click count.
          </p>
        ) : visibleLinks.length === 0 ? (
          <p className="rounded-md border px-5 py-10 text-muted-foreground">
            No links match “{search.trim()}”.
          </p>
        ) : (
          <ul className="divide-y rounded-md border bg-panel">
            {visibleLinks.map((item) => (
              <LinkRow key={item._id} item={item} setLinks={setLinks} />
            ))}
          </ul>
        )}
      </section>
    </AppLayout>
  );
};

export default Shorten;
