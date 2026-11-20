import { createFileRoute } from "@tanstack/react-router";
import { CategoryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/rings")({
  head: () =>
    pageHead(
      "Rings",
      "Explore rings with M Bee Jewelry. Personal fine jewelry sourcing and custom design guidance from Megan in Denver.",
      "/rings",
    ),
  component: Page,
});
function Page() {
  return <CategoryPage name="Rings" />;
}
