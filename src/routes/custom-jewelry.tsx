import { createFileRoute } from "@tanstack/react-router";
import { CustomPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/custom-jewelry")({
  head: () =>
    pageHead(
      "Custom Jewelry Design in Denver",
      "Explore personalized engagement rings, necklaces and more with thoughtful custom jewelry guidance from Megan.",
      "/custom-jewelry",
    ),
  component: CustomPage,
});
