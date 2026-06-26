import { ReviewForm } from "@/app/reviews/new/ReviewForm";

export default async function NewReviewPage({
  searchParams,
}: {
  searchParams: Promise<{ account?: string }>;
}) {
  const params = await searchParams;

  return <ReviewForm initialAccount={params.account ?? ""} />;
}
