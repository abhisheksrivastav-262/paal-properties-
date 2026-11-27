import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "./index";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Pal Properties & Associates | Delhi NCR" },
      {
        name: "description",
        content:
          "पाल प्रोपर्टीज एण्ड एसोसिएट्स के दृष्टिकोण, मूल्यों और दिल्ली NCR में property guidance के बारे में जानें।",
      },
      {
        name: "keywords",
        content: "Pal Properties Delhi NCR, property guidance Delhi NCR, real estate consultation",
      },
      { property: "og:title", content: "About Pal Properties & Associates" },
      { property: "og:description", content: "प्रॉपर्टी के हर कदम पर भरोसे का साथ।" },
      { property: "og:image", content: "/images/about/consultation.jpg" },
    ],
  }),
  component: () => <SitePage page="about" />,
});
