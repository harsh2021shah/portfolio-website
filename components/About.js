import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

const About = () => (
  <section id="about" className="about-area rel z-1">
    <div className="for-bgc-black py-130 rpy-100">
      <div className="container">
        <div className="row gap-100 align-items-center">
          <div className="col-lg-7">
            <div className="about-content-part rel z-2 rmb-55">
              <div className="section-title mb-35 wow fadeInUp delay-0-2s">
                <span className="sub-title mb-15">About Me</span>
                <h2>
                  Part Marketer, Part <span>Product Builder</span>
                </h2>
                <p>
                  I started in digital marketing in 2021 and have since worked
                  with agencies, coaching businesses and healthcare companies in
                  the United States, the United Kingdom and India. I know both
                  the business side and the technical side of getting a product
                  in front of people.
                </p>
                <p>
                  I am also the founder of ZonuLabs, the company behind CVLift,
                  SocietalPro, ZONU! and BuildWithout.
                </p>
              </div>
              <ul className="list-style-one two-column wow fadeInUp delay-0-2s">
                <li>Web Apps &amp; AI Tools</li>
                <li>AI &amp; Automation</li>
                <li>Website Development</li>
                <li>Digital Marketing</li>
              </ul>
              <div className="about-info-box mt-25 wow fadeInUp delay-0-2s">
                <div className="info-box-item">
                  <Icon name="pin" />
                  <div className="content">
                    <span>Based In</span>
                    <br />
                    <b className="text-white">{site.location}</b>
                  </div>
                </div>
                <div className="info-box-item">
                  <Icon name="linkedin" />
                  <div className="content">
                    <span>Connect</span>
                    <br />
                    <a href={site.linkedin} target="_blank" rel="noopener">
                      LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="about-image-part wow fadeInUp delay-0-3s">
              <div className="portrait-card">
                <img
                  src="/images/harsh-shah.webp"
                  alt={site.name}
                  width="800"
                  height="800"
                  loading="lazy"
                />
              </div>
              <div className="about-btn btn-one">
                <h6>AI &amp; Automation</h6>
                <Icon name="arrow-right" />
              </div>
              <div className="about-btn btn-two">
                <h6>Product Building</h6>
                <Icon name="arrow-right" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <BgLines />
  </section>
);

export default About;
