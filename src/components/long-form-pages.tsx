import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Handshake,
  HeartHandshake,
  Home,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { EnquiryForm } from "@/components/enquiry-form";
import { business } from "@/lib/enquiry";
import { photos } from "@/lib/site-photos";

const serviceCards = [
  {
    title: "Property Buying",
    hindi: "प्रॉपर्टी खरीदने में सहयोग",
    text: "आपकी प्राथमिकताओं के अनुरूप विकल्पों पर चर्चा और निर्णय प्रक्रिया में सहयोग।",
    image: photos.apartment,
    icon: Home,
  },
  {
    title: "Property Selling",
    hindi: "अपनी प्रॉपर्टी बेचने में सहयोग",
    text: "संपत्ति को प्रस्तुत करने और संभावित खरीदारों से जुड़ने की प्रक्रिया में मार्गदर्शन।",
    image: photos.villa,
    icon: Handshake,
  },
  {
    title: "Residential Properties",
    hindi: "घर, फ्लैट और अपार्टमेंट",
    text: "आवासीय जरूरतों के लिए घर, फ्लैट, अपार्टमेंट और प्लॉट श्रेणियों पर चर्चा।",
    image: photos.hero,
    icon: Building2,
  },
  {
    title: "Commercial Properties",
    hindi: "व्यावसायिक जगहों के विकल्प",
    text: "दुकान, ऑफिस और कमर्शियल स्पेस से जुड़ी जरूरतों के लिए जानकारी और सहयोग।",
    image: photos.commercial,
    icon: Store,
  },
];

const categories = [
  { title: "Luxury Homes", hindi: "खास जीवनशैली के लिए घर", image: photos.villa },
  { title: "Residential Apartments", hindi: "अपार्टमेंट और फ्लैट", image: photos.apartment },
  { title: "Residential Plots", hindi: "आवासीय प्लॉट", image: photos.plots },
  { title: "Commercial Properties", hindi: "व्यावसायिक संपत्तियां", image: photos.commercial },
];

const homeFaqs = [
  [
    "पाल प्रोपर्टीज एण्ड एसोसिएट्स कौन-कौन सी सेवाएं प्रदान करता है?",
    "हम प्रॉपर्टी खरीदने, बेचने और आवासीय तथा व्यावसायिक प्रॉपर्टी से संबंधित आवश्यकताओं में सहयोग प्रदान करते हैं।",
  ],
  [
    "क्या मैं दिल्ली NCR में प्रॉपर्टी खरीदने के लिए संपर्क कर सकता हूं?",
    "जी हां, दिल्ली NCR में प्रॉपर्टी खरीदने से संबंधित जानकारी और सहायता के लिए हमसे संपर्क कर सकते हैं।",
  ],
  [
    "क्या आप प्रॉपर्टी बेचने में भी सहायता करते हैं?",
    "जी हां, अपनी प्रॉपर्टी बेचने और संभावित खरीदारों से जुड़ने के लिए हमसे संपर्क कर सकते हैं।",
  ],
  [
    "क्या आप Residential और Commercial दोनों प्रकार की प्रॉपर्टी के लिए सहायता करते हैं?",
    "जी हां, आवासीय और व्यावसायिक प्रॉपर्टी से संबंधित आवश्यकताओं के लिए संपर्क करें।",
  ],
  [
    "प्रॉपर्टी के लिए संपर्क कैसे करें?",
    "आप हमारे फोन नंबर, WhatsApp या वेबसाइट के enquiry form के माध्यम से संपर्क कर सकते हैं।",
  ],
  [
    "आपका ऑफिस कहां स्थित है?",
    "हमारा ऑफिस द्वारका सेक्टर 19, नजफगढ़ रोड, गोयला डेयरी, नई दिल्ली – 110071 में स्थित है।",
  ],
  [
    "क्या प्रॉपर्टी खरीदने या बेचने के लिए enquiry कर सकते हैं?",
    "जी हां, अपनी आवश्यकता बताने के लिए enquiry form भरें या हमें WhatsApp करें।",
  ],
];

const serviceFaqs = [
  [
    "क्या आप खरीदने और बेचने दोनों में सहयोग करते हैं?",
    "जी हां, खरीद और बिक्री से जुड़ी जरूरतों पर चर्चा के लिए संपर्क करें।",
  ],
  [
    "कौन-सी property categories पर बात कर सकते हैं?",
    "Residential, Commercial और Plot श्रेणियों के बारे में अपनी जरूरत साझा करें।",
  ],
  [
    "पहली बातचीत के लिए क्या जानकारी तैयार रखें?",
    "अपनी प्राथमिक property type, पसंदीदा location और खरीद या बिक्री से जुड़ी जरूरत बताएं।",
  ],
];

const processSteps = [
  ["01", "अपनी जरूरत बताएं", "संपर्क फॉर्म या फोन पर खरीद, बिक्री और property type साझा करें।"],
  [
    "02",
    "उपयुक्त विकल्पों पर चर्चा करें",
    "अपनी प्राथमिकताओं के अनुसार संभावित विकल्पों और अगले कदमों पर बात करें।",
  ],
  [
    "03",
    "जानकारी और मुलाकात में सहयोग",
    "प्रॉपर्टी देखने और उससे जुड़ी जानकारी प्राप्त करने की प्रक्रिया पर सहयोग लें।",
  ],
  [
    "04",
    "डील की प्रक्रिया में मार्गदर्शन",
    "आगे की प्रक्रिया में जरूरत के अनुसार संवाद और सहयोग जारी रखें।",
  ],
];
const whyFeatures = [
  { icon: ShieldCheck, title: "भरोसेमंद सहयोग", text: "विश्वास और पारदर्शिता को प्राथमिकता।" },
  {
    icon: HeartHandshake,
    title: "ग्राहक-केंद्रित मार्गदर्शन",
    text: "आपकी जरूरत और पसंद पर ध्यान।",
  },
  { icon: MapPin, title: "दिल्ली NCR में सेवाएं", text: "प्रॉपर्टी से जुड़े निर्णयों में सहयोग।" },
  { icon: Handshake, title: "खरीद और बिक्री में साथ", text: "हर जरूरत को समझकर बातचीत।" },
  { icon: Sparkles, title: "सरल संपर्क प्रक्रिया", text: "अपनी जरूरत साझा करने का सहज तरीका।" },
  { icon: Home, title: "विकल्पों पर चर्चा", text: "आपकी प्राथमिकताओं के अनुसार सहयोग।" },
];
const approachPoints = [
  {
    icon: HeartHandshake,
    title: "पहले सुनना",
    text: "आपकी जरूरत, प्राथमिकता और सवालों को समझने के लिए बातचीत।",
  },
  {
    icon: Compass,
    title: "साफ अगले कदम",
    text: "विकल्पों और आगे की प्रक्रिया के बारे में स्पष्ट संवाद।",
  },
  {
    icon: Handshake,
    title: "जरूरत के साथ चलना",
    text: "खरीद या बिक्री की प्रक्रिया में उपयोगी सहयोग।",
  },
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}

function SectionHeading({
  label,
  title,
  children,
  light = false,
}: {
  label: string;
  title: React.ReactNode;
  children?: React.ReactNode;
  light?: boolean;
}) {
  return (
    <div className={`section-heading reveal${light ? " heading-light" : ""}`}>
      <div>
        <Eyebrow>{label}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {children && <p>{children}</p>}
    </div>
  );
}

function PageHero({
  label,
  title,
  description,
  image = photos.hero,
  alt = "दिल्ली NCR में आधुनिक प्रॉपर्टी और वास्तुकला",
}: {
  label: string;
  title: React.ReactNode;
  description: string;
  image?: string;
  alt?: string;
}) {
  return (
    <section className="page-hero">
      <img src={image} alt={alt} fetchPriority="high" />
      <div className="page-hero-shade" />
      <div className="page-width page-hero-content reveal">
        <Eyebrow>{label}</Eyebrow>
        <h1>{title}</h1>
        <p>{description}</p>
        <a href="/contact" className="button-link button-gold">
          अपनी जरूरत बताएं <ArrowUpRight size={17} />
        </a>
      </div>
      <span className="page-hero-index">PAL PROPERTIES & ASSOCIATES · DELHI NCR</span>
    </section>
  );
}

function FaqSection({
  title = "अक्सर पूछे जाने वाले सवाल",
  faqs,
}: {
  title?: string;
  faqs: string[][];
}) {
  return (
    <section className="faq-section section-space">
      <div className="page-width faq-layout">
        <div className="faq-intro reveal">
          <Eyebrow>HERE TO HELP</Eyebrow>
          <h2>{title}</h2>
          <p>किसी खास जरूरत या सवाल के लिए हमसे सीधे बात करें।</p>
          <a href="/contact" className="text-link">
            संपर्क करें <ArrowUpRight size={18} />
          </a>
        </div>
        <Accordion type="single" collapsible className="faq-list reveal">
          {faqs.map(([question, answer], index) => (
            <AccordionItem value={`question-${index + 1}`} key={question}>
              <AccordionTrigger>{question}</AccordionTrigger>
              <AccordionContent>
                <p>{answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

function ContactBand({
  title = "आपकी अगली प्रॉपर्टी डील का पहला कदम",
  description = "अपनी प्रॉपर्टी की जरूरत के लिए पाल प्रोपर्टीज एण्ड एसोसिएट्स से संपर्क करें।",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="premium-cta">
      <div className="page-width premium-cta-inner reveal">
        <div>
          <Eyebrow>LET’S TALK PROPERTY</Eyebrow>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="cta-actions">
          <Button asChild variant="luxury" size="lg">
            <a href="tel:+919871783272">
              <Phone /> Call Now
            </a>
          </Button>
          <Button asChild variant="glass" size="lg">
            <a href="https://wa.me/919871783272" target="_blank" rel="noreferrer">
              <MessageCircle /> WhatsApp Us
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

function PhotoCard({
  image,
  title,
  hindi,
  href = "/contact",
  number,
}: {
  image: string;
  title: string;
  hindi: string;
  href?: string;
  number?: string;
}) {
  return (
    <a href={href} className="editorial-photo-card reveal">
      <img src={image} alt={`${title} — प्रॉपर्टी और वास्तुकला का दृश्य`} loading="lazy" />
      <div className="editorial-photo-shade" />
      {number && <span className="photo-number">{number}</span>}
      <div className="editorial-photo-copy">
        <span>{title}</span>
        <p>{hindi}</p>
      </div>
      <ArrowUpRight className="photo-arrow" />
    </a>
  );
}

export function HomeContent({
  onEnquire,
  intent,
}: {
  onEnquire: (value: string) => void;
  intent: string;
}) {
  return (
    <>
      <section className="hero">
        <img
          src={photos.hero}
          alt="पूल और खुले बगीचे के साथ आधुनिक लक्ज़री विला"
          className="hero-image"
          fetchPriority="high"
        />
        <div className="hero-shade" />
        <div className="hero-content page-width">
          <Eyebrow>PAL PROPERTIES & ASSOCIATES</Eyebrow>
          <h1>
            दिल्ली NCR में
            <br />
            संपत्ति खरीदने और बेचने
            <br />
            का <span>भरोसेमंद साथी</span>
          </h1>
          <p>आपकी जरूरत, आपकी पसंद और आपकी प्रॉपर्टी के सफर में भरोसेमंद सहयोग।</p>
          <div className="hero-actions">
            <Button variant="luxury" size="lg" onClick={() => onEnquire("Property Buy")}>
              प्रॉपर्टी खरीदें <ArrowUpRight />
            </Button>
            <Button variant="glass" size="lg" onClick={() => onEnquire("Property Sell")}>
              प्रॉपर्टी बेचें <ArrowUpRight />
            </Button>
          </div>
          <div className="trust-badge">
            <ShieldCheck size={19} /> आपकी प्रॉपर्टी, हमारा भरोसा
          </div>
        </div>
        <div className="hero-bottom page-width">
          <span>
            <MapPin size={15} /> DELHI NCR · REAL ESTATE
          </span>
          <a href="#home-enquiry">
            EXPLORE THE POSSIBILITIES <ArrowDown size={16} />
          </a>
        </div>
        <span className="hero-side">EXCEPTIONAL SPACES. PERSONAL GUIDANCE.</span>
      </section>

      <section id="home-enquiry" className="enquiry-section long-enquiry">
        <div className="page-width">
          <SectionHeading
            label="A PERSONAL PROPERTY CONVERSATION"
            title="आपकी प्रॉपर्टी की तलाश यहीं से शुरू होती है"
          >
            अपनी जरूरत साझा करें। हमारी टीम WhatsApp पर तैयार संदेश के जरिए आपसे जुड़ सकेगी।
          </SectionHeading>
          <EnquiryForm id="primary" intent={intent} />
        </div>
      </section>

      <section className="intro-editorial section-space">
        <div className="page-width intro-grid">
          <div className="intro-photo reveal">
            <img
              src={photos.consultation}
              alt="प्रॉपर्टी विकल्पों पर ग्राहकों से चर्चा"
              loading="lazy"
            />
            <span>PERSONAL GUIDANCE · DELHI NCR</span>
          </div>
          <div className="intro-copy reveal">
            <Eyebrow>A PERSONAL APPROACH TO PROPERTY</Eyebrow>
            <h2>
              प्रॉपर्टी के हर कदम पर <span className="text-gold">भरोसे का साथ</span>
            </h2>
            <p>
              पाल प्रोपर्टीज एण्ड एसोसिएट्स दिल्ली NCR में प्रॉपर्टी खरीदने और बेचने से जुड़ी
              जरूरतों पर व्यक्तिगत संवाद और सहयोग प्रदान करता है। हम आपकी प्राथमिकताएं समझकर
              विकल्पों पर चर्चा करने और आगे की प्रक्रिया को स्पष्ट रखने पर ध्यान देते हैं।
            </p>
            <p>
              आवासीय घर, अपार्टमेंट, प्लॉट या व्यावसायिक जगह—हर निर्णय में आपकी जरूरत और पसंद बातचीत
              का केंद्र रहती है।
            </p>
            <div className="intro-points">
              <span>
                <Check /> खरीद और बिक्री में सहयोग
              </span>
              <span>
                <Check /> Residential और Commercial मार्गदर्शन
              </span>
            </div>
            <a href="/about" className="text-link">
              हमारे बारे में जानें <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="image-services-section section-space">
        <div className="page-width">
          <SectionHeading label="OUR SERVICES" title="हमारी प्रॉपर्टी सेवाएं">
            संपत्ति से जुड़े हर कदम पर अपनी जरूरत के अनुसार जानकारी और व्यक्तिगत सहयोग।
          </SectionHeading>
          <div className="editorial-card-grid service-photo-grid">
            {serviceCards.map((item, index) => (
              <PhotoCard
                key={item.title}
                number={`0${index + 1}`}
                image={item.image}
                title={item.title}
                hindi={item.hindi}
                href="/services"
              />
            ))}
          </div>
          <div className="section-link-row">
            <span>PERSONAL CONSULTATION · CLEAR NEXT STEPS</span>
            <a href="/services" className="text-link">
              सभी सेवाएं देखें <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="category-section section-space">
        <div className="page-width">
          <SectionHeading
            label="PROPERTY CATEGORIES"
            title="आपकी जरूरत के अनुरूप प्रॉपर्टी श्रेणियां"
          />
          <div className="editorial-card-grid category-grid">
            {categories.map((item) => (
              <PhotoCard
                key={item.title}
                image={item.image}
                title={item.title}
                hindi={item.hindi}
                href="/properties"
              />
            ))}
          </div>
          <p className="editorial-note">
            ये चित्र property categories का प्रतिनिधित्व करते हैं, उपलब्ध listings नहीं।
          </p>
        </div>
      </section>

      <section className="gallery-section section-space">
        <div className="page-width">
          <SectionHeading
            label="ARCHITECTURE & SPACES"
            title="प्रॉपर्टी की दुनिया, नए अवसरों के साथ"
          />
          <div className="story-gallery">
            <PhotoCard image={photos.villa} title="Luxury Villas" hindi="आधुनिक आवासीय वास्तुकला" />
            <PhotoCard
              image={photos.apartment}
              title="City Residences"
              hindi="अपार्टमेंट और शहरी जीवन"
            />
            <PhotoCard
              image={photos.commercial}
              title="Commercial Spaces"
              hindi="आधुनिक व्यावसायिक भवन"
            />
            <PhotoCard
              image={photos.plots}
              title="Residential Developments"
              hindi="आवासीय विकास और प्लॉट"
            />
            <PhotoCard
              image={photos.hero}
              title="Contemporary Homes"
              hindi="विचारपूर्ण आधुनिक डिजाइन"
            />
          </div>
          <div className="gallery-footer">
            <span>VISUAL INSPIRATION FOR YOUR NEXT MOVE</span>
            <a href="/properties" className="text-link">
              Property categories देखें <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="why-section section-space">
        <div className="page-width why-grid">
          <div className="reveal">
            <Eyebrow>THE PAL PROPERTIES PROMISE</Eyebrow>
            <h2>
              हमारे साथ <span>क्यों जुड़ें?</span>
            </h2>
            <p>
              प्रॉपर्टी का निर्णय बड़ा होता है। हम आपकी जरूरत को समझने और स्पष्ट बातचीत के साथ आगे
              बढ़ने को महत्व देते हैं।
            </p>
            <div className="why-emblem">
              <Building2 strokeWidth={0.8} />
              <span>आपकी प्रॉपर्टी, हमारा भरोसा</span>
            </div>
          </div>
          <div className="why-features">
            {whyFeatures.map(({ icon: Icon, title, text }) => (
              <div className="why-feature reveal" key={title}>
                <Icon strokeWidth={1.3} />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section section-space">
        <div className="page-width">
          <SectionHeading label="A CLEARER WAY FORWARD" title="प्रॉपर्टी प्रक्रिया, कदम-दर-कदम" />
          <div className="process-grid">
            {processSteps.map(([number, title, description]) => (
              <article className="process-card reveal" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ncr-feature-section">
        <div className="ncr-feature-image">
          <img src={photos.delhi} alt="नई दिल्ली का शहरी दृश्य और आवासीय विकास" loading="lazy" />
        </div>
        <div className="ncr-feature-copy reveal">
          <Eyebrow>A REGION OF POSSIBILITIES</Eyebrow>
          <h2>
            दिल्ली NCR में <span>प्रॉपर्टी के अवसर</span>
          </h2>
          <p>
            इस क्षेत्र में आवासीय इलाकों, अपार्टमेंट, प्लॉट और व्यावसायिक स्थानों की अलग-अलग जरूरतें
            देखने को मिलती हैं। सही बातचीत आपकी पसंद, उद्देश्य और अपेक्षाओं से शुरू होती है।
          </p>
          <a href="/properties" className="text-link">
            क्षेत्र और श्रेणियां देखें <ArrowRight size={18} />
          </a>
        </div>
      </section>

      <FaqSection faqs={homeFaqs} />
      <ContactBand />

      <section className="contact-preview section-space">
        <div className="page-width contact-preview-grid">
          <div className="reveal">
            <Eyebrow>GET IN TOUCH</Eyebrow>
            <h2>{business.name}</h2>
            <p>
              अपनी property की जरूरत साझा करने के लिए कॉल, WhatsApp या enquiry form का उपयोग करें।
            </p>
            <a href="/contact" className="text-link">
              Contact page देखें <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="contact-preview-details reveal">
            <a href="tel:+919871783272">
              <Phone />
              <span>
                <small>CALL US</small>+91 9871783272
              </span>
              <ArrowUpRight />
            </a>
            <a href="tel:+917678156299">
              <Phone />
              <span>
                <small>ALTERNATE NUMBER</small>+91 7678156299
              </span>
              <ArrowUpRight />
            </a>
            <a href="https://wa.me/919871783272" target="_blank" rel="noreferrer">
              <MessageCircle />
              <span>
                <small>WHATSAPP</small>हमसे बात करें
              </span>
              <ArrowUpRight />
            </a>
            <div>
              <MapPin />
              <span>
                <small>VISIT OUR OFFICE</small>
                {business.address}
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function AboutContent() {
  return (
    <>
      <PageHero
        label="ABOUT PAL PROPERTIES"
        title={
          <>
            सही प्रॉपर्टी। सही सलाह।
            <br />
            <span>सही साथ।</span>
          </>
        }
        description="पाल प्रोपर्टीज एण्ड एसोसिएट्स के साथ संपत्ति से जुड़े फैसलों में व्यक्तिगत मार्गदर्शन और स्पष्ट संवाद।"
        image={photos.consultation}
        alt="प्रॉपर्टी परामर्श के दौरान ग्राहकों से चर्चा"
      />
      <section className="section-space">
        <div className="page-width intro-grid">
          <div className="intro-copy reveal">
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2>
              पाल प्रोपर्टीज एण्ड एसोसिएट्स के <span className="text-gold">बारे में</span>
            </h2>
            <p>
              हम दिल्ली NCR में प्रॉपर्टी खरीदने, बेचने और आवासीय तथा व्यावसायिक संपत्तियों से जुड़ी
              जरूरतों पर सहायता प्रदान करते हैं। हमारी शुरुआत बातचीत से होती है—आपकी पसंद,
              प्राथमिकताओं और आगे के कदम को समझने से।
            </p>
            <p>
              हर व्यक्ति की property जरूरत अलग होती है। इसलिए हमारा दृष्टिकोण विकल्पों पर चर्चा,
              उपयोगी जानकारी और जरूरत के अनुसार साथ देने पर केंद्रित है।
            </p>
          </div>
          <div className="intro-photo reveal">
            <img src={photos.villa} alt="आधुनिक लक्ज़री आवासीय घर" loading="lazy" />
            <span>PROPERTY GUIDANCE · DELHI NCR</span>
          </div>
        </div>
      </section>
      <section className="values-editorial section-space">
        <div className="page-width">
          <SectionHeading label="OUR VISION" title="संपत्ति के फैसलों को और अधिक सहज बनाना">
            <p>
              हम चाहते हैं कि ग्राहक अपनी जरूरत समझकर, सवाल पूछकर और स्पष्ट जानकारी के साथ प्रॉपर्टी
              का अगला कदम चुन सकें।
            </p>
          </SectionHeading>
          <div className="values-grid">
            <article className="value-panel reveal">
              <Compass />
              <Eyebrow>OUR MISSION</Eyebrow>
              <h3>जरूरत से शुरू, भरोसेमंद सहयोग तक</h3>
              <p>
                सुनना, विकल्पों पर बात करना और खरीद या बिक्री की प्रक्रिया में प्रासंगिक सहयोग
                देना—यही हमारा रोजमर्रा का उद्देश्य है।
              </p>
            </article>
            <article className="value-panel value-panel-gold reveal">
              <ShieldCheck />
              <Eyebrow>OUR VALUES</Eyebrow>
              <h3>विश्वास, स्पष्टता और ग्राहक संतुष्टि</h3>
              <p>
                हम बातचीत को सम्मानजनक, जानकारी को स्पष्ट और सहयोग को ग्राहक की प्राथमिकताओं के
                अनुरूप रखने का प्रयास करते हैं।
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section-space">
        <div className="page-width">
          <SectionHeading label="HOW WE HELP" title="आपकी प्रॉपर्टी यात्रा में हमारा साथ" />
          <div className="editorial-card-grid service-photo-grid">
            {serviceCards.map((item, index) => (
              <PhotoCard
                key={item.title}
                number={`0${index + 1}`}
                image={item.image}
                title={item.title}
                hindi={item.text}
                href="/services"
              />
            ))}
          </div>
        </div>
      </section>
      <section className="journey-section section-space">
        <div className="page-width journey-grid">
          <div className="journey-copy reveal">
            <Eyebrow>PROPERTY BUYING JOURNEY</Eyebrow>
            <h2>
              खरीदारी की शुरुआत <span className="text-gold">सही सवालों से</span>
            </h2>
            <p>
              अपनी पसंदीदा property type, location और प्राथमिकताओं पर बात करें। हम संभावित विकल्पों
              को समझने, प्रश्न तैयार करने और आगे की प्रक्रिया पर चर्चा करने में सहयोग करते हैं।
            </p>
            <a href="/contact" className="text-link">
              खरीदने की जरूरत साझा करें <ArrowRight />
            </a>
          </div>
          <PhotoCard
            image={photos.apartment}
            title="A considered choice"
            hindi="खरीदने के हर पड़ाव पर व्यक्तिगत बातचीत"
          />
        </div>
      </section>
      <section className="journey-section journey-reverse section-space">
        <div className="page-width journey-grid">
          <PhotoCard
            image={photos.plots}
            title="A thoughtful sale"
            hindi="संपत्ति को प्रस्तुत करने और खरीदारों से जुड़ने में सहयोग"
          />
          <div className="journey-copy reveal">
            <Eyebrow>PROPERTY SELLING JOURNEY</Eyebrow>
            <h2>
              बिक्री की प्रक्रिया में <span className="text-gold">स्पष्ट मार्गदर्शन</span>
            </h2>
            <p>
              अपनी संपत्ति और अपेक्षाओं के बारे में बताएं। हम बिक्री की जरूरत पर चर्चा, property
              presentation और संभावित खरीदारों से जुड़ने के अगले कदमों में साथ देते हैं।
            </p>
            <a href="/contact" className="text-link">
              बेचने की जरूरत साझा करें <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      <section className="ncr-feature-section">
        <div className="ncr-feature-image">
          <img src={photos.delhi} alt="दिल्ली NCR का शहरी आवासीय दृश्य" loading="lazy" />
        </div>
        <div className="ncr-feature-copy reveal">
          <Eyebrow>LOCAL PERSPECTIVE</Eyebrow>
          <h2>दिल्ली NCR में प्रॉपर्टी</h2>
          <p>
            आवासीय इलाकों से लेकर व्यावसायिक जगहों तक, क्षेत्र की जरूरतें विविध हैं। किसी भी विकल्प
            पर आगे बढ़ने से पहले अपनी पसंद, उद्देश्य और आवश्यक जानकारी पर चर्चा करें।
          </p>
          <a href="/properties" className="text-link">
            प्रॉपर्टी श्रेणियां देखें <ArrowRight />
          </a>
        </div>
      </section>
      <section className="client-service-section section-space">
        <div className="page-width">
          <SectionHeading label="OUR APPROACH" title="सेवा जो आपकी बात से शुरू होती है" />
          <div className="approach-grid">
            {approachPoints.map(({ icon: Icon, title, text }) => (
              <article className="approach-card reveal" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBand
        title="आपकी property यात्रा, एक बातचीत से"
        description="अपनी जरूरत साझा करें और आगे के विकल्पों पर चर्चा शुरू करें।"
      />
      <FaqSection title="हमारे बारे में जानने योग्य बातें" faqs={homeFaqs.slice(0, 5)} />
    </>
  );
}

export function ServicesContent() {
  const detailedServices = [
    [
      "Property Buying",
      "खरीदने से पहले जरूरत को समझें",
      "अपनी पसंद, बजट और location priorities पर चर्चा करें। संभावित options को समझने और देखने की प्रक्रिया में सहयोग लें।",
      photos.apartment,
      "एक सोच-समझकर चुनी गई शुरुआत",
    ],
    [
      "Property Selling",
      "अपनी संपत्ति को सही तरीके से प्रस्तुत करें",
      "प्रॉपर्टी की जानकारी, बिक्री की जरूरत और संभावित खरीदारों तक पहुंचने की प्रक्रिया पर विचार-विमर्श करें।",
      photos.villa,
      "बिक्री की प्रक्रिया में संवाद",
    ],
    [
      "Residential Properties",
      "घर, फ्लैट और अपार्टमेंट",
      "आवासीय जरूरतों के लिए घर, अपार्टमेंट और flat categories पर चर्चा करें। अपनी प्राथमिकताएं बताएं ताकि बातचीत आपके उद्देश्य के अनुरूप रहे।",
      photos.hero,
      "घर की जरूरत, व्यक्तिगत मार्गदर्शन",
    ],
    [
      "Commercial Properties",
      "काम और व्यवसाय के लिए जगह",
      "दुकान, ऑफिस या अन्य commercial space से जुड़ी जरूरत साझा करें। उपयुक्त category और अगले कदमों पर बात करें।",
      photos.commercial,
      "व्यावसायिक जगहों पर विचार",
    ],
    [
      "Plots & Land",
      "प्लॉट से जुड़ी जरूरतों पर चर्चा",
      "आवासीय plot category, पसंदीदा क्षेत्र और खरीद की प्राथमिकताओं पर चर्चा कर अपनी property search को स्पष्ट करें।",
      photos.plots,
      "खुली जगह, नए विचार",
    ],
  ];
  return (
    <>
      <PageHero
        label="PROPERTY SERVICES"
        title={
          <>
            हर property जरूरत के लिए
            <br />
            <span>व्यक्तिगत सहयोग</span>
          </>
        }
        description="Property buying, selling, residential और commercial जरूरतों पर स्पष्ट बातचीत और मार्गदर्शन।"
        image={photos.commercial}
        alt="आधुनिक व्यावसायिक वास्तुकला"
      />
      <section className="section-space">
        <div className="page-width intro-grid">
          <div className="intro-photo reveal">
            <img
              src={photos.consultation}
              alt="Property consultation में ग्राहकों से संवाद"
              loading="lazy"
            />
            <span>YOUR PRIORITIES COME FIRST</span>
          </div>
          <div className="intro-copy reveal">
            <Eyebrow>HOW WE CAN HELP</Eyebrow>
            <h2>
              प्रॉपर्टी सेवाएं जो आपकी <span className="text-gold">जरूरत से शुरू हों</span>
            </h2>
            <p>
              हर enquiry अलग होती है। कोई खरीदने की तैयारी में होता है, कोई अपनी property बेचना
              चाहता है और कोई घर या commercial space की श्रेणियों को समझ रहा होता है।
            </p>
            <p>
              हम बातचीत को उपयोगी और स्पष्ट रखते हैं—ताकि आप अपनी प्राथमिकताएं साझा कर सकें और अगले
              कदम पर सोच-समझकर चर्चा कर सकें।
            </p>
            <a href="/contact" className="text-link">
              अपनी जरूरत बताएं <ArrowRight />
            </a>
          </div>
        </div>
      </section>
      {detailedServices.map(([title, subtitle, text, image, caption], index) => (
        <section
          className={`service-detail-section ${index % 2 ? "service-detail-reverse" : ""}`}
          key={title}
        >
          <div className="page-width service-detail-grid">
            <div className="service-detail-photo reveal">
              <img src={image} alt={`${title} के लिए real estate दृश्य`} loading="lazy" />
              <span>{caption}</span>
            </div>
            <div className="service-detail-copy reveal">
              <Eyebrow>SERVICE 0{index + 1} · DELHI NCR</Eyebrow>
              <h2>{title}</h2>
              <h3>{subtitle}</h3>
              <p>{text}</p>
              <ul>
                <li>
                  <Check /> अपनी प्राथमिकताएं साझा करें
                </li>
                <li>
                  <Check /> विकल्पों और जानकारी पर चर्चा करें
                </li>
                <li>
                  <Check /> अपनी जरूरत के अनुसार अगला कदम तय करें
                </li>
              </ul>
              <div className="service-detail-actions">
                <a href="/contact" className="text-link">
                  Contact करें <ArrowUpRight />
                </a>
                <a
                  href="https://wa.me/919871783272"
                  target="_blank"
                  rel="noreferrer"
                  className="text-link"
                >
                  WhatsApp <MessageCircle />
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}
      <section className="process-section section-space">
        <div className="page-width">
          <SectionHeading label="A SIMPLE PROCESS" title="सेवा प्रक्रिया, चार स्पष्ट कदम" />{" "}
          <div className="process-grid">
            {processSteps.map(([n, t, d]) => (
              <article className="process-card reveal" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="service-promise-section section-space">
        <div className="page-width">
          <SectionHeading label="WHY WORK WITH US" title="आपकी जरूरत, बातचीत के केंद्र में" />{" "}
          <div className="approach-grid">
            {[
              {
                icon: ShieldCheck,
                title: "विश्वास और स्पष्टता",
                text: "प्रक्रिया और संवाद में पारदर्शिता को महत्व।",
              },
              {
                icon: HeartHandshake,
                title: "व्यक्तिगत मार्गदर्शन",
                text: "आपकी पसंद और प्राथमिकताओं के अनुरूप चर्चा।",
              },
              {
                icon: MapPin,
                title: "दिल्ली NCR की जरूरतें",
                text: "खरीद, बिक्री और property categories पर सहयोग।",
              },
            ].map(({ icon: Icon, title, text }) => (
              <article className="approach-card reveal" key={title}>
                <Icon />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FaqSection faqs={serviceFaqs} />
      <ContactBand
        title="किसी property जरूरत पर बात करें"
        description="अपनी requirement साझा करें। हम आपकी enquiry के बारे में WhatsApp पर जुड़ सकते हैं।"
      />
    </>
  );
}

export function PropertiesContent() {
  const showcase = [
    { title: "Luxury Homes", hindi: "आधुनिक घर और खुली जगह", image: photos.villa },
    { title: "Residential Apartments", hindi: "शहरी आवास के विकल्प", image: photos.apartment },
    { title: "Residential Plots", hindi: "आवासीय प्लॉट और विकास", image: photos.plots },
    {
      title: "Commercial Properties",
      hindi: "ऑफिस और व्यावसायिक इमारतें",
      image: photos.commercial,
    },
  ];
  return (
    <>
      <PageHero
        label="PROPERTY COLLECTION"
        title={
          <>
            दिल्ली NCR की प्रॉपर्टी
            <br />
            <span>संभावनाएं देखें</span>
          </>
        }
        description="आवासीय और व्यावसायिक property categories का दृश्य परिचय—बिना काल्पनिक listings या availability के।"
      />
      <section className="section-space">
        <div className="page-width property-intro">
          <Eyebrow>SPACES FOR EVERY ASPIRATION</Eyebrow>
          <h2>
            अपनी जरूरत और पसंद के अनुसार <span className="text-gold">श्रेणियों पर विचार करें</span>
          </h2>
          <p>
            घर, apartment, plot या commercial space—शुरुआत अपनी आवश्यकता, प्राथमिकता और उद्देश्य को
            पहचानने से होती है। इन श्रेणियों के बारे में चर्चा करने के लिए हमसे संपर्क करें।
          </p>
        </div>
      </section>
      <section className="category-section section-space">
        <div className="page-width">
          <SectionHeading
            label="EXPLORE PROPERTY CATEGORIES"
            title="हर जरूरत के लिए अलग property category"
          />
          <div className="editorial-card-grid category-grid">
            {showcase.map(({ title, hindi, image }) => (
              <PhotoCard key={title} image={image} title={title} hindi={hindi} />
            ))}
          </div>
          <p className="editorial-note">
            यह visual showcase है। यहां किसी specific property listing, price या availability का
            दावा नहीं किया गया है।
          </p>
        </div>
      </section>
      <section className="architecture-showcase section-space">
        <div className="page-width">
          <SectionHeading label="MODERN ARCHITECTURE" title="वास्तुकला और रहने की जगहों की झलक" />
          <div className="architecture-grid">
            <div className="architecture-large reveal">
              <img src={photos.hero} alt="आधुनिक विला और पूल की वास्तुकला" loading="lazy" />
              <span>CONTEMPORARY RESIDENCES</span>
            </div>
            <div className="architecture-stack">
              <div className="reveal">
                <img src={photos.apartment} alt="आधुनिक apartment building" loading="lazy" />
              </div>
              <div className="reveal">
                <img
                  src={photos.commercial}
                  alt="कांच की आधुनिक commercial building"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="gallery-section section-space">
        <div className="page-width">
          <SectionHeading label="A VISUAL PROPERTY JOURNEY" title="शहर, घर और संभावनाएं" />
          <div className="story-gallery">
            <PhotoCard
              image={photos.delhi}
              title="Delhi NCR"
              hindi="शहर और आवासीय बुनियादी ढांचा"
            />
            <PhotoCard
              image={photos.villa}
              title="Luxury Homes"
              hindi="निजी जगह और आधुनिक डिजाइन"
            />
            <PhotoCard
              image={photos.plots}
              title="Residential Development"
              hindi="प्लॉट और नई आवासीय परियोजनाएं"
            />
            <PhotoCard
              image={photos.commercial}
              title="Workspaces"
              hindi="व्यावसायिक इमारतों की वास्तुकला"
            />
          </div>
        </div>
      </section>
      <section className="ncr-feature-section">
        <div className="ncr-feature-image">
          <img src={photos.delhi} alt="नई दिल्ली का शहरी दृश्य" loading="lazy" />
        </div>
        <div className="ncr-feature-copy reveal">
          <Eyebrow>DELHI · NCR</Eyebrow>
          <h2>
            एक क्षेत्र, <span>अनेक property जरूरतें</span>
          </h2>
          <p>
            दिल्ली NCR में आवासीय और व्यावसायिक स्थानों से जुड़े अलग-अलग विकल्प हैं। अपनी पसंद और
            उद्देश्य के अनुसार किन श्रेणियों पर बात करनी है, यह तय करें।
          </p>
          <a href="/contact" className="text-link">
            अपनी जरूरत साझा करें <ArrowRight />
          </a>
        </div>
      </section>
      <section className="guidance-section section-space">
        <div className="page-width">
          <SectionHeading label="PROPERTY GUIDANCE" title="खरीदने से पहले, बेचने से पहले" />
          <div className="guidance-grid">
            <article className="guidance-card reveal">
              <Home />
              <Eyebrow>BUYING GUIDANCE</Eyebrow>
              <h3>खरीदने के विकल्पों पर चर्चा</h3>
              <p>
                अपनी पसंदीदा property type, location, प्राथमिकताओं और जरूरी सवालों की सूची बनाएं।
                बातचीत को इन बातों के आसपास रखें।
              </p>
              <a href="/contact" className="text-link">
                खरीदारी की जरूरत बताएं <ArrowRight />
              </a>
            </article>
            <article className="guidance-card reveal">
              <Handshake />
              <Eyebrow>SELLING GUIDANCE</Eyebrow>
              <h3>बिक्री के अगले कदम समझें</h3>
              <p>
                अपनी संपत्ति की जानकारी और बिक्री की जरूरत साझा करें। संभावित खरीदारों से जुड़ने और
                property प्रस्तुत करने के तरीकों पर बात करें।
              </p>
              <a href="/contact" className="text-link">
                बिक्री की जरूरत बताएं <ArrowRight />
              </a>
            </article>
          </div>
        </div>
      </section>
      <ContactBand
        title="अपनी property जरूरत पर चर्चा शुरू करें"
        description="संपर्क करें और अपनी पसंदीदा property category के बारे में बताएं।"
      />
      <FaqSection faqs={serviceFaqs} />
    </>
  );
}

export function ContactContent() {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(business.address)}`;
  const mapEmbed = `https://maps.google.com/maps?q=${encodeURIComponent(business.address)}&output=embed`;
  const faqs = [
    [
      "मैं enquiry कैसे भेज सकता हूं?",
      "फॉर्म भरें या सीधे फोन और WhatsApp पर अपनी जरूरत साझा करें।",
    ],
    [
      "Enquiry भेजने के बाद क्या होगा?",
      "WhatsApp पर तैयार संदेश खुलेगा। उसे भेजने के बाद टीम आपकी जरूरत के बारे में आगे बात कर सकेगी.",
    ],
    [
      "क्या buying और selling दोनों के लिए enquiry कर सकते हैं?",
      "जी हां, enquiry form में अपनी जरूरत चुनें और property type तथा location बताएं.",
    ],
  ];
  return (
    <>
      <PageHero
        label="CONTACT PAL PROPERTIES"
        title={
          <>
            एक बातचीत से शुरू होता है
            <br />
            <span>आपका अगला कदम</span>
          </>
        }
        description="अपनी property की जरूरत, पसंदीदा location और enquiry के बारे में हमसे बात करें।"
        image={photos.consultation}
        alt="प्रॉपर्टी consultation में संवाद"
      />
      <section className="contact-intro section-space">
        <div className="page-width contact-intro-inner reveal">
          <Eyebrow>LET’S TALK PROPERTY</Eyebrow>
          <h2>पाल प्रोपर्टीज एण्ड एसोसिएट्स</h2>
          <p>
            घर खरीदने, संपत्ति बेचने या किसी property category को समझने के लिए संपर्क करें। आपकी
            प्राथमिकताओं से बातचीत शुरू होगी।
          </p>
        </div>
      </section>
      <section className="contact-options-section section-space">
        <div className="page-width">
          <SectionHeading label="REACH US DIRECTLY" title="संपर्क का तरीका चुनें" />
          <div className="contact-options-grid">
            <a className="contact-option-card reveal" href="tel:+919871783272">
              <span className="contact-option-icon">
                <Phone />
              </span>
              <Eyebrow>CALL US</Eyebrow>
              <h3>फोन पर बात करें</h3>
              <p>+91 9871783272</p>
              <ArrowUpRight />
            </a>
            <a className="contact-option-card reveal" href="tel:+917678156299">
              <span className="contact-option-icon">
                <Phone />
              </span>
              <Eyebrow>ALTERNATE NUMBER</Eyebrow>
              <h3>दूसरे नंबर पर कॉल करें</h3>
              <p>+91 7678156299</p>
              <ArrowUpRight />
            </a>
            <a
              className="contact-option-card reveal"
              href="https://wa.me/919871783272"
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-option-icon">
                <MessageCircle />
              </span>
              <Eyebrow>WHATSAPP</Eyebrow>
              <h3>WhatsApp पर लिखें</h3>
              <p>अपनी property जरूरत साझा करें</p>
              <ArrowUpRight />
            </a>
            <a
              className="contact-option-card reveal"
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              <span className="contact-option-icon">
                <MapPin />
              </span>
              <Eyebrow>OUR OFFICE</Eyebrow>
              <h3>द्वारका, नई दिल्ली</h3>
              <p>{business.address}</p>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>
      <section className="map-section">
        <div className="page-width map-section-inner">
          <div className="map-copy reveal">
            <Eyebrow>VISIT OUR OFFICE</Eyebrow>
            <h2>
              द्वारका सेक्टर 19,
              <br />
              <span className="text-gold">नई दिल्ली</span>
            </h2>
            <p>{business.address}</p>
            <a href={mapUrl} target="_blank" rel="noreferrer" className="text-link">
              Google Maps में देखें <ArrowUpRight />
            </a>
          </div>
          <iframe
            className="office-map reveal"
            title="पाल प्रोपर्टीज एण्ड एसोसिएट्स के ऑफिस का नक्शा"
            src={mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
      <section className="contact-form-section section-space">
        <div className="page-width contact-form-panel reveal">
          <div>
            <Eyebrow>PROPERTY ENQUIRY</Eyebrow>
            <h2>आपकी प्रॉपर्टी, आपकी जरूरत</h2>
            <p>
              अपनी enquiry के साथ preferred location और property type बताएं। Submit करने पर WhatsApp
              में संदेश तैयार होगा।
            </p>
            <div className="form-reassurance">
              <ShieldCheck /> आपकी जानकारी enquiry message में उपयोग होगी।
            </div>
          </div>
          <EnquiryForm id="contact-form" />
        </div>
      </section>
      <section className="intent-forms-section section-space">
        <div className="page-width">
          <SectionHeading label="START WITH YOUR REQUIREMENT" title="खरीदने या बेचने की enquiry" />
          <div className="intent-form-grid">
            <article className="intent-form-card reveal">
              <div>
                <Home />
                <Eyebrow>PROPERTY BUYING</Eyebrow>
                <h3>प्रॉपर्टी खरीदने के लिए</h3>
                <p>जिस तरह की property और जिस location में रुचि है, वह बताएं।</p>
              </div>
              <EnquiryForm id="buying-enquiry" intent="Property Buy" />
            </article>
            <article className="intent-form-card reveal">
              <div>
                <Handshake />
                <Eyebrow>PROPERTY SELLING</Eyebrow>
                <h3>प्रॉपर्टी बेचने के लिए</h3>
                <p>अपनी property और बिक्री से जुड़ी जरूरत के बारे में बताएं।</p>
              </div>
              <EnquiryForm id="selling-enquiry" intent="Property Sell" />
            </article>
          </div>
        </div>
      </section>
      <section className="after-enquiry-section section-space">
        <div className="page-width">
          <SectionHeading label="WHAT HAPPENS NEXT" title="Enquiry के बाद क्या होगा?" />
          <div className="process-grid">
            {[
              [
                "01",
                "संदेश तैयार करें",
                "फॉर्म आपकी दी हुई जानकारी के साथ WhatsApp संदेश तैयार करेगा।",
              ],
              ["02", "WhatsApp पर भेजें", "WhatsApp खुलने के बाद संदेश देखकर स्वयं भेजें।"],
              [
                "03",
                "जरूरत पर चर्चा करें",
                "आपकी प्राथमिकताओं और आगे के संभावित कदमों पर बातचीत होगी।",
              ],
            ].map(([n, t, d]) => (
              <article className="process-card reveal" key={n}>
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <FaqSection title="संपर्क से जुड़े सवाल" faqs={faqs} />
      <ContactBand
        title="आपकी अगली property बातचीत यहीं से"
        description="कॉल करें या WhatsApp पर अपनी जरूरत साझा करें।"
      />
    </>
  );
}
