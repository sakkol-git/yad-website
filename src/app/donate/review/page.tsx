import { redirect } from "next/navigation";

// Older bookmarks can reach this route without a donation draft.
export default function DonateReviewPage() {
  redirect("/donate/flow");
}
