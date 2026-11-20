import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/necklaces")({
  head: () =>
    pageHead(
      "Necklaces",
      "Explore necklaces with M Bee Jewelry. Personal fine jewelry sourcing and custom design guidance from Megan in Denver.",
      "/necklaces",
    ),
  component: Page,
});
function Page() {
  return <CategoryPage name="Necklaces" />;
}
