import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/mbee/pages";
import { pageHead } from "@/lib/content";
export const Route = createFileRoute("/contact")({
  head: () =>
    pageHead(
      "Contact Megan",
      "Contact Megan in Denver to discuss your custom jewelry design, sourcing request or jewelry care. Call 415-215-4205.",
      "/contact",
    ),
  component: ContactPage,
});
