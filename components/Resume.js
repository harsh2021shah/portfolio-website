import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import { certificates, education, experience } from "@/lib/content";
import { site } from "@/lib/site";

const Entry = ({ years, title, place, text }) => (
  <div className="col-xl-5 col-md-6">
    <div className="resume-item wow fadeInUp delay-0-2s">
      <div className="icon">
        <Icon name="arrow-right" />
      </div>
      <div className="content">
        {years && <span className="years">{years}</span>}
        <h4>{title}</h4>
        <span className="company">{place}</span>
        {text && <p className="mt-10 mb-0">{text}</p>}
      </div>
    </div>
  </div>
);

const Group = ({ children }) => (
  <div className="resume-items-wrap">
    <div className="row justify-content-between">{children}</div>
  </div>
);

// `full` adds role details, education and certificates for the about page.
const Resume = ({ full = false }) => (
  <section
    id="resume"
    className={`resume-area pt-130 rpt-100 rel z-1 ${full ? "pb-75 rpb-45" : ""}`}
  >
    <div className="container">
      <div className="row">
        <div className="col-lg-3">
          <div className="big-icon mt-85 rmt-0 rmb-55 wow fadeInUp delay-0-2s">
            <Icon name="asterisk" />
          </div>
        </div>
        <div className="col-lg-9">
          <div className="section-title mb-60 wow fadeInUp delay-0-2s">
            <span className="sub-title mb-15">My Resume</span>
            <h2>
              Where I Have <span>Worked</span>
            </h2>
            <a className="theme-btn mt-30" href={site.resumeUrl} download>
              Download CV <Icon name="download" />
            </a>
          </div>
          <Group>
            {experience.map(({ years, role, company, text }) => (
              <Entry
                key={years}
                years={years}
                title={role}
                place={company}
                text={full && text}
              />
            ))}
          </Group>
          {full && (
            <>
              <h3 className="mt-60 mb-40">Education</h3>
              <Group>
                {education.map((item) => (
                  <Entry key={item.title} {...item} />
                ))}
              </Group>
              <h3 className="mt-60 mb-40">Certificates</h3>
              <Group>
                {certificates.map((item) => (
                  <Entry key={item.title} {...item} />
                ))}
              </Group>
            </>
          )}
        </div>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Resume;
