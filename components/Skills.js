import BgLines from "@/components/BgLines";
import BrandIcon from "@/components/BrandIcon";
import { skills } from "@/lib/content";

const Skills = () => (
  <section id="skills" className="skill-area rel z-1">
    <div className="for-bgc-black pt-130 rpt-100 pb-100 rpb-70">
      <div className="container">
        <div className="row gap-100">
          <div className="col-lg-5">
            <div className="skill-content-part rel z-2 rmb-55 wow fadeInUp delay-0-2s">
              <div className="section-title mb-40">
                <span className="sub-title mb-15">My Skills</span>
                <h2>
                  Tools I <span>Work With</span>
                </h2>
                <p>
                  Alongside these I use GoHighLevel and MailerLite for CRM and
                  email, and Photoshop, After Effects, Premiere Pro and Canva
                  for design and video.
                </p>
              </div>
            </div>
          </div>
          <div className="col-lg-7">
            <div className="skill-items-wrap">
              <div className="row">
                {skills.map(({ name, use, icon }) => (
                  <div className="col-xl-3 col-lg-4 col-md-3 col-sm-4 col-6" key={name}>
                    <div className="skill-item wow fadeInUp delay-0-2s">
                      <BrandIcon name={icon} />
                      <h5>{name}</h5>
                      <span className="percent">{use}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Skills;
