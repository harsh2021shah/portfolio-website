import BgLines from "@/components/BgLines";
import BrandIcon from "@/components/BrandIcon";
import CallToAction from "@/components/CallToAction";
import Icon from "@/components/Icon";
import NumberedCard from "@/components/NumberedCard";
import PageBanner from "@/components/PageBanner";
import Screenshot from "@/components/Screenshot";
import { projects } from "@/lib/content";
import { site } from "@/lib/site";
import Link from "next/link";

export const metadata = {
  title: "Projects",
  description:
    "CVLift, SocietalPro, ZONU! and BuildWithout: products from ZonuLabs, the company Harsh Shah founded.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageBanner title="Projects" />
      <section className="projects-area pt-40 pb-100 rpb-70 rel z-1">
        <div className="container">
          <div className="row">
            {projects.map((project) => {
              const href = `/projects/${project.slug}/`;
              return (
                <div className="col-lg-6" key={project.slug}>
                  <div className="project-item style-two wow fadeInUp delay-0-2s">
                    <div className="project-image">
                      <Screenshot project={project} />
                      <Link
                        className="details-btn"
                        href={href}
                        aria-label={`More about ${project.name}`}
                      >
                        <Icon name="arrow-right" />
                      </Link>
                    </div>
                    <div className="project-content">
                      <span className="sub-title">
                        {project.category} · {project.status}
                      </span>
                      <h3>
                        <Link href={href}>{project.name}</Link>
                      </h3>
                    </div>
                  </div>
                </div>
              );
            })}
            <NumberedCard
              number={<Icon name="asterisk" />}
              title="CrazeeMart"
              text="Another ZonuLabs product, still being built."
            />
            <NumberedCard
              number={<BrandIcon name="siBehance" />}
              title="Design Work"
              text="See my design portfolio on Behance."
            >
              <a
                className="details-btn"
                href={site.behance}
                target="_blank"
                rel="noopener"
                aria-label="Design work on Behance"
              >
                <Icon name="arrow-right" />
              </a>
            </NumberedCard>
          </div>
        </div>
        <BgLines />
      </section>
      <CallToAction />
    </>
  );
}
