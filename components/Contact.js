import BgLines from "@/components/BgLines";
import BookButton from "@/components/BookButton";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import Social from "@/components/Social";
import { site } from "@/lib/site";

const Contact = () => (
  <section id="contact" className="contact-area pt-95 pb-130 rpt-70 rpb-100 rel z-1">
    <div className="container">
      <div className="row">
        <div className="col-lg-4">
          <div className="contact-content-part pt-5 rpt-0 rmb-55 wow fadeInUp delay-0-2s">
            <div className="section-title mb-30">
              <span className="sub-title mb-15">Get In Touch</span>
              <h2>
                Let’s Talk About <span>Your Idea</span>
              </h2>
              <p>
                Tell me what you want to build, or what is taking up too much of
                your time.
              </p>
            </div>
            <div className="widget_contact_info mb-30">
              <ul>
                <li>
                  <Icon name="pin" /> {site.location}
                </li>
              </ul>
            </div>
            {site.calendlyUrl && (
              <div className="mb-30">
                <BookButton />
              </div>
            )}
            <Social />
          </div>
        </div>
        <div className="col-lg-8">
          <div className="contact-form contact-form-wrap form-style-one wow fadeInUp delay-0-2s">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Contact;
