import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/components/mbee/pages";
import { pageHead, siteUrl } from "@/lib/content";
export const Route = createFileRoute("/")({
  head: () => {
    const head = pageHead(
      "Personal Fine Jewelry & Custom Design in Denver",
      "Discover a more personal approach to fine jewelry with M Bee Jewelry. Thoughtful sourcing, custom design and exceptional client care with Megan.",
      "/",
    );
    return {
      ...head,
      scripts: [
        ...head.scripts,
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "JewelryStore",
            name: "M Bee Jewelry LLC",
            url: siteUrl,
            telephone: "+1-415-215-4205",
            email: "MBeeJewelry@pm.me",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Denver",
              addressRegion: "CO",
              addressCountry: "US",
            },
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                opens: "09:00",
                closes: "17:00",
              },
            ],
          }),
        },
      ],
    };
  },
  component: HomePage,
});
