import { createFileRoute } from "@tanstack/react-router";
import { SourcingPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/jewelry-sourcing")({
  head: () =>
    pageHead(
      "Personal Jewelry Sourcing",
      "Find an exceptional piece with Megan’s concierge fine jewelry sourcing and personal guidance in Denver.",
      "/jewelry-sourcing",
    ),
  component: SourcingPage,
});
