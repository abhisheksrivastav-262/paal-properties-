import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Building2, ChevronRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { EnquiryForm } from "@/components/enquiry-form";
import { business } from "@/lib/enquiry";
import {
  AboutContent,
  ContactContent,
  HomeContent,
  PropertiesContent,
  ServicesContent,
} from "@/components/long-form-pages";

const title = "Pal Properties & Associates | Property in Delhi NCR";
const description =
  "पाल प्रोपर्टीज एण्ड एसोसिएट्स के साथ दिल्ली NCR में प्रॉपर्टी खरीदने, बेचने और residential तथा commercial property जरूरतों पर चर्चा करें।";
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content:
          "Pal Properties, Property in Delhi NCR, Real Estate Delhi NCR, Property Buying Delhi NCR, Property Selling Delhi NCR",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/images/hero/hero-villa.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "/images/hero/hero-villa.jpg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "RealEstateAgent",
          name: business.name,
          alternateName: "Pal Properties & Associates",
          telephone: [business.phone, business.secondaryPhone],
          address: {
            "@type": "PostalAddress",
            streetAddress: "द्वारका सेक्टर 19, नजफगढ़ रोड, गोयला डेयरी",
            addressLocality: "नई दिल्ली",
            postalCode: "110071",
            addressCountry: "IN",
          },
          areaServed: "Delhi NCR",
        }),
      },
    ],
  }),
  component: HomePage,
});

const navigation = [
  ["Home", "/", "home"],
  ["About Us", "/about", "about"],
  ["Services", "/services", "services"],
  ["Properties", "/properties", "properties"],
  ["Contact", "/contact", "contact"],
] as const;

function Logo({ footer = false }: { footer?: boolean }) {
  return (
    <a
      href="/"
      className={`brand ${footer ? "brand-footer" : ""}`}
      aria-label="Pal Properties & Associates home"
    >
      <span className="brand-mark">
        <Building2 strokeWidth={1.2} />
      </span>
      <span>
        <strong>पाल प्रोपर्टीज</strong>
        <small>एण्ड एसोसिएट्स</small>
      </span>
    </a>
  );
}

export function SitePage({
  page,
}: {
  page: "home" | "about" | "services" | "properties" | "contact";
}) {
  const [menu, setMenu] = useState(false);
  const [intent, setIntent] = useState("");
  const [enquiryOpen, setEnquiryOpen] = useState(page === "home");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach(
          (entry) => entry.isIntersecting && entry.target.classList.add("is-visible"),
        ),
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [page]);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;

  return (
    <div className={`site-page page-${page}`}>
      <header className="site-header">
        <div className="nav-inner">
          <Logo />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(([label, href, key]) => (
              <a
                key={href}
                href={href}
                className={page === key ? "active" : ""}
                aria-current={page === key ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <Button asChild variant="luxury" className="nav-contact">
            <a href="/contact">
              Contact Us <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={menu ? "Close menu" : "Open menu"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
        </div>
        {menu && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navigation.map(([label, href, key]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenu(false)}
                aria-current={page === key ? "page" : undefined}
              >
                {label}
                <ChevronRight size={16} />
              </a>
            ))}
          </nav>
        )}
      </header>

      <main>
        {page === "home" && (
          <HomeContent
            onEnquire={(value) => {
              setIntent(value);
              setEnquiryOpen(true);
            }}
          />
        )}
        {page === "about" && <AboutContent />}
        {page === "services" && <ServicesContent />}
        {page === "properties" && <PropertiesContent />}
        {page === "contact" && <ContactContent />}
        {page === "home" && intent && (
          <span className="sr-only" aria-live="polite">
            {intent}
          </span>
        )}
      </main>

      {page === "home" && (
        <Dialog open={enquiryOpen} onOpenChange={setEnquiryOpen}>
          <DialogContent className="welcome-enquiry-dialog">
            <DialogHeader className="welcome-enquiry-header">
              <span className="welcome-enquiry-kicker">PAL PROPERTIES &amp; ASSOCIATES</span>
              <DialogTitle className="welcome-enquiry-title">
                Welcome to Pal Properties &amp; Associates
              </DialogTitle>
              <DialogDescription className="welcome-enquiry-description">
                अपनी प्रॉपर्टी की जरूरत बताएं। enquiry भरकर WhatsApp पर भेजें।
              </DialogDescription>
            </DialogHeader>
            <EnquiryForm id="home-popup" intent={intent} />
            <DialogClose asChild>
              <button type="button" className="welcome-enquiry-skip">
                अभी नहीं, वेबसाइट देखें
              </button>
            </DialogClose>
          </DialogContent>
        </Dialog>
      )}

      <footer className="site-footer">
        <div className="page-width footer-grid">
          <div className="footer-brand-column">
            <Logo footer />
            <p>
              दिल्ली NCR में प्रॉपर्टी खरीदने और बेचने के लिए आपका भरोसेमंद सहयोगी। आपकी जरूरत और
              पसंद से शुरू होती है बातचीत।
            </p>
            <div className="footer-social">
              <a
                href="https://wa.me/919871783272"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <MessageCircle />
              </a>
              <a href="tel:+919871783272" aria-label="Call">
                <Phone />
              </a>
            </div>
          </div>
          <div>
            <h3>EXPLORE</h3>
            {navigation.map(([label, href]) => (
              <a href={href} key={href}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <h3>OUR SERVICES</h3>
            <a href="/services">Property Buying</a>
            <a href="/services">Property Selling</a>
            <a href="/services">Residential Properties</a>
            <a href="/services">Commercial & Plots</a>
          </div>
          <div>
            <h3>GET IN TOUCH</h3>
            <a href="tel:+919871783272">+91 9871783272</a>
            <a href="tel:+917678156299">+91 7678156299</a>
            <a href="https://wa.me/919871783272" target="_blank" rel="noreferrer">
              WhatsApp <ArrowUpRight size={14} />
            </a>
            <p>{business.address}</p>
            <a href={mapUrl} target="_blank" rel="noreferrer">
              Get Directions <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="page-width footer-bottom">
          <span>© 2026 Pal Properties & Associates. All Rights Reserved.</span>
          <span>डील्स इन - दिल्ली N.C.R में सेल परचेज के लिए संपर्क करें</span>
        </div>
      </footer>
      <div className="floating-contact">
        <Button asChild size="icon" className="whatsapp-float">
          <a
            href="https://wa.me/919871783272"
            target="_blank"
            rel="noreferrer"
            aria-label="Contact on WhatsApp"
            title="WhatsApp"
          >
            <MessageCircle />
          </a>
        </Button>
        <Button asChild size="icon" className="call-float">
          <a href="tel:+919871783272" aria-label="Call Pal Properties" title="Call Now">
            <Phone />
          </a>
        </Button>
      </div>
    </div>
  );
}

function HomePage() {
  return <SitePage page="home" />;
}
