import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "./index";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Property Services in Delhi NCR | Pal Properties" },
      {
        name: "description",
        content:
          "दिल्ली NCR में property buying, selling, residential, commercial और plot जरूरतों के लिए पाल प्रोपर्टीज एण्ड एसोसिएट्स से संपर्क करें।",
      },
      {
        name: "keywords",
        content:
          "Property Buying Delhi NCR, Property Selling Delhi NCR, residential commercial property",
      },
      { property: "og:title", content: "Property Services | Pal Properties & Associates" },
      { property: "og:description", content: "आपकी property जरूरत के अनुसार व्यक्तिगत सहयोग।" },
      { property: "og:image", content: "/images/properties/commercial-office.jpg" },
    ],
  }),
  component: () => <SitePage page="services" />,
});
