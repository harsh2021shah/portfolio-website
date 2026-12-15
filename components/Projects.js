import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import Screenshot from "@/components/Screenshot";
import { projects } from "@/lib/content";
import Link from "next/link";

const Projects = () => (
  <section
    id="projects"
    className="projects-area pt-130 rpt-100 pb-100 rpb-70 rel z-1"
  >
    <div className="container">
      <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
        <span className="sub-title mb-15">ZonuLabs Products</span>
        <h2>
          Projects I Have <span>Worked On</span>
        </h2>
      </div>
      {projects.map((project, i) => {
        const href = `/projects/${project.slug}/`;
        return (
          <div className="row align-items-center pb-25" key={project.slug}>
            <div className={`col-lg-6 ${i % 2 ? "order-lg-2" : ""}`}>
              <div className="project-image wow fadeInLeft delay-0-2s">
                <Screenshot project={project} />
              </div>
            </div>
            <div className={`col-xl-5 col-lg-6 ${i % 2 ? "ms-auto" : ""}`}>
              <div className="project-content wow fadeInRight delay-0-2s">
                <span className="sub-title">
                  {project.category} · {project.status}
                </span>
                <h2>
                  <Link href={href}>{project.name}</Link>
                </h2>
                <p>{project.summary}</p>
                <Link
                  className="details-btn"
                  href={href}
                  aria-label={`More about ${project.name}`}
                >
                  <Icon name="arrow-right" />
                </Link>
              </div>
            </div>
          </div>
        );
      })}
      <div className="project-btn text-center">
        <Link className="theme-btn" href="/projects/">
          View All Projects <Icon name="angle-right" />
        </Link>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Projects;
