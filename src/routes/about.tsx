import { createFileRoute } from "@tanstack/react-router";
import { AboutPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/about")({
  head: () =>
    pageHead(
      "About Megan",
      "Meet Megan, Denver jewelry concierge, and discover the story behind her personal fine jewelry design and sourcing service.",
      "/about",
    ),
  component: AboutPage,
});
