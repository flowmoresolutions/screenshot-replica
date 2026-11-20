import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/earrings")({
  head: () =>
    pageHead(
      "Earrings",
      "Explore earrings with M Bee Jewelry. Personal fine jewelry sourcing and custom design guidance from Megan in Denver.",
      "/earrings",
    ),
  component: Page,
});
function Page() {
  return <CategoryPage name="Earrings" />;
}
