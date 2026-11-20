import { createFileRoute } from "@tanstack/react-router";
import { TestimonialsPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/testimonials")({
  head: () =>
    pageHead(
      "Client Testimonials",
      "Read authentic stories from M Bee Jewelry clients about Megan’s fine jewelry sourcing and personal attention.",
      "/testimonials",
    ),
  component: TestimonialsPage,
});
