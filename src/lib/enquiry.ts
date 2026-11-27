export const business = {
  name: "पाल प्रोपर्टीज एण्ड एसोसिएट्स",
  phone: "+91 9871783272",
  secondaryPhone: "+91 7678156299",
  whatsapp: "919871783272",
  address: "द्वारका सेक्टर 19, नजफगढ़ रोड, गोयला डेयरी, नई दिल्ली – 110071",
};

export interface Enquiry {
  name: string;
  phone: string;
  intent: string;
  type: string;
  location: string;
  message: string;
}

export function validateEnquiry(data: Enquiry) {
  const errors: Partial<Record<keyof Enquiry, string>> = {};
  if (data.name.trim().length < 2) errors.name = "कृपया अपना नाम दर्ज करें।";
  if (!/^(?:\+91[\s-]?)?[6-9]\d{9}$/.test(data.phone.trim()))
    errors.phone = "कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।";
  if (!data.intent) errors.intent = "कृपया खरीदें या बेचें चुनें।";
  if (!data.type) errors.type = "कृपया प्रॉपर्टी का प्रकार चुनें।";
  if (!data.location.trim()) errors.location = "कृपया लोकेशन दर्ज करें।";
  return errors;
}

export function enquiryUrl(data: Enquiry) {
  const message = `नमस्ते पाल प्रोपर्टीज एण्ड एसोसिएट्स,\n\nनाम: ${data.name.trim()}\nमोबाइल: ${data.phone.trim()}\nजरूरत: ${data.intent}\nप्रॉपर्टी का प्रकार: ${data.type}\nलोकेशन: ${data.location.trim()}\nसंदेश: ${data.message.trim() || "—"}`;
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`;
}
