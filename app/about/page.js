import About from "@/components/About";
import BgLines from "@/components/BgLines";
import CallToAction from "@/components/CallToAction";
import Faq from "@/components/Faq";
import PageBanner from "@/components/PageBanner";
import Resume from "@/components/Resume";
import Screenshot from "@/components/Screenshot";
import Skills from "@/components/Skills";
import { projects } from "@/lib/content";

export const metadata = {
  title: "About",
  description:
    "Harsh Shah's experience, skills, education and certificates in digital products, automation and marketing.",
};

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Me" />
      <About />
      <Resume full />
      <Skills />
      <section id="faqs" className="faqs-area py-130 rpy-100 rel z-1">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="faq-image-part rmb-55 wow fadeInUp delay-0-2s">
                <div className="image-one">
                  <Screenshot project={projects[2]} />
                </div>
                <div className="image-two">
                  <Screenshot project={projects[1]} />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="faq-content-part rel z-2">
                <div className="section-title mb-40 wow fadeInUp delay-0-2s">
                  <h2>
                    Common <span>Questions</span>
                  </h2>
                </div>
                <Faq />
              </div>
            </div>
          </div>
        </div>
        <BgLines />
      </section>
      <CallToAction />
    </>
  );
}
