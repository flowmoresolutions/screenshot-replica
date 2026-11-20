import { createFileRoute } from "@tanstack/react-router";
import { CollectionsPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/jewelry")({
  head: () =>
    pageHead(
      "Fine Jewelry Collections",
      "Explore bracelets, bridal jewelry, earrings, necklaces and rings, thoughtfully sourced around your style.",
      "/jewelry",
    ),
  component: CollectionsPage,
});
