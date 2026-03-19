import { Suspense } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getItems } from "@/lib/supabase/queries/items";
import { getUserVotesForItems } from "@/lib/supabase/queries/votes";
import type { ItemType } from "@/types";
import type { SortOption } from "@/lib/constants/sorting";
import { ItemGrid } from "@/components/ItemGrid";
import { BrowseFilters } from "@/components/browse-filters";
import { EmptyState } from "@/components/ui/empty-state";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { SearchX, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Browse | Claudemart",
  description: "Browse agents, skills, plugins, and packs for Claude Code",
};

const ITEMS_PER_PAGE = 20;

type BrowseParams = {
  page: number
  search?: string
  sort: SortOption
  tags?: string[]
  type?: ItemType
}

async function BrowseResults({
  page,
  search,
  sort,
  tags,
  type,
}: BrowseParams) {
  const supabase = await createServerSupabaseClient();
  const { items, total } = await getItems(supabase, {
    type,
    tags,
    sort,
    search,
    page,
    limit: ITEMS_PER_PAGE,
  });

  let userVotes: Map<string, 1 | -1> | undefined
  const { data: { user: authUser } } = await supabase.auth.getUser()
  if (authUser && items.length > 0) {
    userVotes = await getUserVotesForItems(
      supabase,
      authUser.id,
      items.map((i) => i.id)
    )
  }

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  function paginationHref(p: number) {
    const ps = new URLSearchParams();
    if (type) ps.set("type", type);
    if (tags?.length) ps.set("tags", tags.join(","));
    if (sort !== "trending") ps.set("sort", sort);
    if (search) ps.set("q", search);
    if (p > 1) ps.set("page", String(p));
    const qs = ps.toString();
    return `/browse${qs ? `?${qs}` : ""}`;
  }

  if (items.length === 0) {
    return (
      <EmptyState
        icon={SearchX}
        title="No items found"
        description="Try adjusting your filters or search query."
        action={
          <Link href="/browse">
            <Button variant="outline">Clear all filters</Button>
          </Link>
        }
      />
    )
  }

  return (
    <>
      <ItemGrid items={items} userVotes={userVotes} />

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          {page > 1 ? (
            <Link href={paginationHref(page - 1)}>
              <Button variant="outline" size="sm">
                <ChevronLeft className="h-4 w-4 mr-1" />
                Previous
              </Button>
            </Link>
          ) : (
            <Button variant="outline" size="sm" disabled>
              <ChevronLeft className="h-4 w-4 mr-1" />
              Previous
            </Button>
          )}
          <span className="text-sm text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link href={paginationHref(page + 1)}>
              <Button variant="outline" size="sm">
                Next
                <ChevronRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          ) : (
            <Button variant="outline" size="sm" disabled>
              Next
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          )}
        </div>
      )}
    </>
  )
}

function BrowseResultsFallback() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="h-72 rounded-2xl" />
        ))}
      </div>
      <div className="flex items-center justify-center gap-4">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-9 w-24" />
      </div>
    </div>
  )
}

export default async function BrowsePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const type = (typeof params.type === "string" ? params.type : undefined) as ItemType | undefined;
  const tags = typeof params.tags === "string" ? params.tags.split(",").filter(Boolean) : undefined;
  const sort = (typeof params.sort === "string" ? params.sort : "trending") as SortOption;
  const search = typeof params.q === "string" ? params.q : undefined;
  const page = typeof params.page === "string" ? Math.max(1, parseInt(params.page, 10) || 1) : 1;
  const suspenseKey = JSON.stringify({ page, search, sort, tags, type })

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Browse</h1>
      <Suspense>
        <BrowseFilters />
      </Suspense>

      <div className="mt-8">
        <Suspense key={suspenseKey} fallback={<BrowseResultsFallback />}>
          <BrowseResults
            page={page}
            search={search}
            sort={sort}
            tags={tags}
            type={type}
          />
        </Suspense>
      </div>
    </div>
  );
}
