import Contact from "@/components/Contact";
import PageBanner from "@/components/PageBanner";

export const metadata = {
  title: "Contact",
  description: "Talk to Harsh Shah about a product, automation, website or support.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" />
      <Contact />
    </>
  );
}
