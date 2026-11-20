import { createFileRoute } from "@tanstack/react-router";
import { GalleryPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/gallery")({
  head: () =>
    pageHead(
      "Fine Jewelry Gallery",
      "Discover original M Bee Jewelry photographs of rings, necklaces, bracelets and earrings in our inspiration gallery.",
      "/gallery",
    ),
  component: GalleryPage,
});
