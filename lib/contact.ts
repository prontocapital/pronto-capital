/**
 * Single source of truth for published contact details.
 *
 * The office line is for voice calls only. WhatsApp is a separate channel
 * and must never be labelled as the office line, or vice versa.
 */

export const CONTACT_PHONE_DISPLAY = "+256 761 749 762";
export const CONTACT_PHONE_TEL = "+256761749762";

export const WHATSAPP_NUMBER_DISPLAY = "+256 772 919 995";
export const WHATSAPP_URL = "https://wa.me/256772919995";

/** Human-readable office hours, used in the footer and contact page. */
export const OFFICE_HOURS_DISPLAY = [
  "Monday to Friday: 8:30am to 5:00pm",
  "Saturday: Closed",
  "Sunday: 9:00am to 12:00pm"
];

/** schema.org openingHoursSpecification for the published office hours. */
export const OFFICE_HOURS_SCHEMA = [
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "08:30",
    closes: "17:00"
  },
  {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Sunday"],
    opens: "09:00",
    closes: "12:00"
  }
];
