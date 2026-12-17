// Site-wide settings. Everything in this file is public once the site is live.

export const site = {
  name: "Harsh Shah",
  url: "https://harsh.societalpro.com",
  description:
    "Harsh Shah, founder of ZonuLabs, helps you plan, build and launch web apps, AI tools and automations.",
  location: "Mumbai, India",

  // The Calendly booking link. If it is empty, every "Book a call"
  // button opens the contact page instead.
  calendlyUrl: "https://calendly.com/harsh2021shah/30min",

  // The Web3Forms access key. It is designed to be public.
  // If it is empty, the contact form is switched off and says so.
  web3formsKey: "ef5781a2-f468-48cb-94e1-f1be693046fb",

  // The public copy of the resume, in public/. Leave out private details.
  resumeUrl: "/harsh-shah-resume.pdf",

  linkedin: "https://www.linkedin.com/in/harshshahofficial/",
  behance: "https://www.behance.net/harsh2021shah",
  zonulabs: "https://labs.societalpro.com",
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact", href: "/contact/" },
];
