import { ExploreClient } from "@/app/explore/ExploreClient";
import { adAccounts } from "@/lib/mock-data";

export default async function ExplorePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;

  return <ExploreClient accounts={adAccounts} initialQuery={params.q ?? ""} />;
}
