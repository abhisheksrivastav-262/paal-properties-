import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "./index";

export const Route = createFileRoute("/properties")({
  head: () => ({
    meta: [
      { title: "Property Categories in Delhi NCR | Pal Properties" },
      {
        name: "description",
        content:
          "दिल्ली NCR में luxury homes, apartments, residential plots और commercial property categories का visual showcase देखें।",
      },
      {
        name: "keywords",
        content:
          "Property in Delhi NCR, Real Estate Delhi NCR, residential apartments, plots, commercial properties",
      },
      { property: "og:title", content: "Property Categories | Pal Properties & Associates" },
      {
        property: "og:description",
        content: "दिल्ली NCR की property categories और architecture showcase।",
      },
      { property: "og:image", content: "/images/properties/apartment.jpg" },
    ],
  }),
  component: () => <SitePage page="properties" />,
});
