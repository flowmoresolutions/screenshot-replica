import { createFileRoute } from "@tanstack/react-router";
import { CarePage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/jewelry-care")({
  head: () =>
    pageHead(
      "Jewelry Care & Repairs",
      "Complimentary client cleaning and polishing, with repairs for M Bee Jewelry purchases, typically in 2–4 weeks.",
      "/jewelry-care",
    ),
  component: CarePage,
});
