import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/bridal-jewelry")({
  head: () =>
    pageHead(
      "Bridal Jewelry",
      "Explore bridal jewelry with M Bee Jewelry. Personal fine jewelry sourcing and custom design guidance from Megan in Denver.",
      "/bridal-jewelry",
    ),
  component: Page,
});
function Page() {
  return <CategoryPage name="Bridal Jewelry" />;
}
