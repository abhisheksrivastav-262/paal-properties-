import { createFileRoute } from "@tanstack/react-router";
import { SitePage } from "./index";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Pal Properties | Delhi NCR Real Estate" },
      {
        name: "description",
        content:
          "पाल प्रोपर्टीज एण्ड एसोसिएट्स से फोन, WhatsApp या enquiry form द्वारा संपर्क करें। ऑफिस: द्वारका सेक्टर 19, नई दिल्ली।",
      },
      {
        name: "keywords",
        content:
          "Contact Pal Properties, Property enquiry Delhi NCR, real estate consultation Dwarka",
      },
      { property: "og:title", content: "Contact Pal Properties & Associates" },
      { property: "og:description", content: "अपनी property जरूरत पर चर्चा शुरू करें।" },
      { property: "og:image", content: "/images/about/consultation.jpg" },
    ],
  }),
  component: () => <SitePage page="contact" />,
});
