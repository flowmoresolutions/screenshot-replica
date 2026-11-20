import { createFileRoute } from "@tanstack/react-router";
import { FAQPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/faq")({
  head: () =>
    pageHead(
      "Jewelry Questions & Answers",
      "Answers about custom jewelry, materials, warranties, sourcing, jewelry cleaning and M Bee Jewelry repairs.",
      "/faq",
    ),
  component: FAQPage,
});
