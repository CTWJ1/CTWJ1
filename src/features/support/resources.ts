// Crisis and support resources. Have a qualified professional review these
// before launch, and add more regions as the app expands.

export interface Resource {
  name: string;
  detail: string;
  href: string;
}

export interface RegionResources {
  region: string;
  emergency: string;
  hotlines: Resource[];
}

export const US_RESOURCES: RegionResources = {
  region: "US",
  emergency: "Call your local emergency number (911 in the US) or go to the nearest emergency room.",
  hotlines: [
    { name: "988 Suicide & Crisis Lifeline", detail: "Call or text 988 · 24/7", href: "tel:988" },
    {
      name: "National Maternal Mental Health Hotline",
      detail: "Call or text 1-833-TLC-MAMA (1-833-852-6262) · 24/7",
      href: "tel:18338526262",
    },
    {
      name: "Postpartum Support International",
      detail: "Helpline, support groups and local providers · postpartum.net",
      href: "https://postpartum.net",
    },
  ],
};
