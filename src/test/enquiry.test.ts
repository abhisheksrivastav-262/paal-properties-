import { describe, expect, it } from "vitest";
import { business, enquiryUrl, validateEnquiry, type Enquiry } from "@/lib/enquiry";
const valid: Enquiry = {
  name: "अमित शर्मा",
  phone: "9871783272",
  intent: "Property Buy",
  type: "Residential",
  location: "द्वारका",
  message: "घर की जानकारी चाहिए",
};
describe("Property enquiries", () => {
  it("sends enquiries to the provided business WhatsApp number", () => {
    expect(new URL(enquiryUrl(valid)).pathname).toBe("/919871783272");
  });
  it("includes every enquiry field in the pre-filled WhatsApp message", () => {
    const text = new URL(enquiryUrl(valid)).searchParams.get("text");
    for (const value of Object.values(valid)) expect(text).toContain(value);
  });
  it("validates enquiries before sending them", () => {
    expect(validateEnquiry(valid)).toEqual({});
    expect(
      Object.keys(
        validateEnquiry({
          name: "",
          phone: "123",
          intent: "",
          type: "",
          location: "",
          message: "",
        }),
      ),
    ).toEqual(["name", "phone", "intent", "type", "location"]);
  });
  it("keeps both provided call numbers", () => {
    expect([business.phone, business.secondaryPhone]).toEqual(["+91 9871783272", "+91 7678156299"]);
  });
});
