// Contact form submission, run in the browser. The site is a static export
// (GitHub Pages), so there is no server: inquiries go to a form service when
// NEXT_PUBLIC_FORM_ENDPOINT is set (any endpoint that accepts a JSON POST, such
// as Formspree), and otherwise open the visitor's email app with the message.

import { budgetRanges, serviceTypes, type InquiryField, type InquiryState } from "@/lib/inquiry";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000; // humans don't submit a full form in under 3s
const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

export async function submitInquiry(
  to: string,
  _prev: InquiryState,
  formData: FormData,
): Promise<InquiryState> {
  const get = (k: string) => String(formData.get(k) ?? "").trim();
  const values: Record<InquiryField, string> = {
    name: get("name"),
    email: get("email"),
    company: get("company"),
    budget: get("budget"),
    service: get("service"),
    message: get("message"),
  };

  // Spam checks. Bots get a normal-looking success so they don't adapt.
  const startedAt = Number(get("startedAt"));
  if (get("website") || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return { status: "success", message: "Thanks, your message has been sent." };
  }

  const fieldErrors: InquiryState["fieldErrors"] = {};
  if (values.name.length < 2 || values.name.length > 100) fieldErrors.name = "Please enter your name.";
  if (!EMAIL_RE.test(values.email) || values.email.length > 200) fieldErrors.email = "Please enter a valid email address.";
  if (values.company.length > 120) fieldErrors.company = "Please keep this under 120 characters.";
  if (!budgetRanges.includes(values.budget)) fieldErrors.budget = "Please choose a budget range.";
  if (!serviceTypes.includes(values.service)) fieldErrors.service = "Please choose a service.";
  if (values.message.length < 20) fieldErrors.message = "Please tell us a little more (at least 20 characters).";
  if (values.message.length > 5000) fieldErrors.message = "Please keep your message under 5,000 characters.";
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const subject = `New project inquiry from ${values.name}`;
  const text = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Company: ${values.company || "Not given"}`,
    `Budget: ${values.budget}`,
    `Service: ${values.service}`,
    "",
    values.message,
  ].join("\n");

  if (!endpoint) {
    window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
    return {
      status: "success",
      message: `Your email app should now open with the message ready. Press send there to reach us, or write to ${to} directly.`,
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...values, _subject: subject, _replyto: values.email }),
    });
    if (!res.ok) throw new Error(String(res.status));
  } catch {
    return {
      status: "error",
      message: `Sorry, your message couldn't be sent. Please email ${to} or message us on WhatsApp.`,
      values,
    };
  }
  return { status: "success", message: "Thanks, your message has been sent. We'll reply within two working days." };
}
