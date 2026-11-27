import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { enquiryUrl, validateEnquiry, type Enquiry } from "@/lib/enquiry";

export function EnquiryForm({ id, intent = "" }: { id: string; intent?: string }) {
  const [errors, setErrors] = useState<Partial<Record<keyof Enquiry, string>>>({});
  const [url, setUrl] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const data: Enquiry = {
      name: String(form.get("name") || ""),
      phone: String(form.get("phone") || ""),
      intent: String(form.get("intent") || ""),
      type: String(form.get("type") || ""),
      location: String(form.get("location") || ""),
      message: String(form.get("message") || ""),
    };
    const nextErrors = validateEnquiry(data);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    const destination = enquiryUrl(data);
    setUrl(destination);
    window.open(destination, "_blank", "noopener,noreferrer");
  }
  const error = (field: keyof Enquiry) =>
    errors[field] ? (
      <span id={`${id}-${field}-error`} className="field-error">
        {errors[field]}
      </span>
    ) : null;
  return (
    <form onSubmit={submit} noValidate className="enquiry-form">
      <div className="form-grid">
        <label htmlFor={`${id}-name`}>
          आपका नाम <span>*</span>
          <input
            id={`${id}-name`}
            name="name"
            placeholder="पूरा नाम"
            autoComplete="name"
            required
            aria-invalid={Boolean(errors.name)}
          />
          {error("name")}
        </label>
        <label htmlFor={`${id}-phone`}>
          मोबाइल नंबर <span>*</span>
          <input
            id={`${id}-phone`}
            name="phone"
            placeholder="+91  मोबाइल नंबर"
            type="tel"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
          />
          {error("phone")}
        </label>
        <label htmlFor={`${id}-intent`}>
          आप क्या चाहते हैं? <span>*</span>
          <select
            key={intent}
            id={`${id}-intent`}
            name="intent"
            defaultValue={intent}
            required
            aria-invalid={Boolean(errors.intent)}
          >
            <option value="">खरीदें / बेचें</option>
            <option value="Property Buy">प्रॉपर्टी खरीदें</option>
            <option value="Property Sell">प्रॉपर्टी बेचें</option>
          </select>
          {error("intent")}
        </label>
        <label htmlFor={`${id}-type`}>
          प्रॉपर्टी का प्रकार <span>*</span>
          <select id={`${id}-type`} name="type" required aria-invalid={Boolean(errors.type)}>
            <option value="">प्रकार चुनें</option>
            <option>Residential</option>
            <option>Commercial</option>
            <option>Plot</option>
            <option>Other</option>
          </select>
          {error("type")}
        </label>
        <label htmlFor={`${id}-location`}>
          लोकेशन <span>*</span>
          <input
            id={`${id}-location`}
            name="location"
            placeholder="आपकी पसंद का क्षेत्र"
            required
            aria-invalid={Boolean(errors.location)}
          />
          {error("location")}
        </label>
        <label htmlFor={`${id}-message`}>
          अतिरिक्त संदेश
          <textarea
            id={`${id}-message`}
            name="message"
            placeholder="अपनी जरूरत के बारे में बताएं"
            rows={1}
          />
        </label>
      </div>
      <div className="form-bottom">
        <span>आपकी जरूरत से शुरू होती है सही प्रॉपर्टी डील।</span>
        <Button variant="luxury" type="submit" size="lg">
          Submit Enquiry <ArrowUpRight />
        </Button>
      </div>
      {url && (
        <div className="form-success" role="status">
          <CheckCircle2 size={18} />
          <span>
            आपकी जानकारी तैयार है। WhatsApp पर संदेश भेजकर संपर्क करें।{" "}
            <a href={url} target="_blank" rel="noreferrer">
              WhatsApp खोलें ↗
            </a>
          </span>
        </div>
      )}
    </form>
  );
}
