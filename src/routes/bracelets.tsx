import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/bracelets")({
  head: () =>
    pageHead(
      "Bracelets",
      "Explore bracelets with M Bee Jewelry. Personal fine jewelry sourcing and custom design guidance from Megan in Denver.",
      "/bracelets",
    ),
  component: Page,
});
function Page() {
  return <CategoryPage name="Bracelets" />;
}
