import BgLines from "@/components/BgLines";
import CallToAction from "@/components/CallToAction";
import PageBanner from "@/components/PageBanner";
import Screenshot from "@/components/Screenshot";
import { projects } from "@/lib/content";

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

const findProject = async (params) => {
  const { slug } = await params;
  return projects.find((project) => project.slug === slug);
};

export async function generateMetadata({ params }) {
  const { name, summary } = await findProject(params);
  return { title: name, description: summary };
}

export default async function ProjectPage({ params }) {
  const project = await findProject(params);
  const facts = [
    ["Category", project.category],
    ["Company", "ZonuLabs"],
    ["Status", project.status],
    [
      "Website",
      <a key="url" href={project.url} target="_blank" rel="noopener">
        {new URL(project.url).host}
      </a>,
    ],
  ];

  return (
    <>
      <PageBanner
        title={project.name}
        parent={{ label: "Projects", href: "/projects/" }}
      />
      <section className="projects-details-area pt-40 pb-100 rpb-70 rel z-1">
        <div className="container">
          <div className="projects-details-image mb-50">
            <Screenshot project={project} eager />
          </div>
          <div className="row gap-120">
            <div className="col-lg-8">
              <div className="project-details-content rmb-55 wow fadeInUp delay-0-2s">
                <h2 className="h3">What It Does</h2>
                <p>{project.summary}</p>
                <p>{project.detail}</p>
                <ul className="list-style-one two-column mt-50 mb-50">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
                <h2 className="h3">Build Something Similar</h2>
                <p>{project.buildYours}</p>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="project-details-info rmb-55 wow fadeInUp delay-0-2s">
                {facts.map(([label, value]) => (
                  <div className="pd-info-item" key={label}>
                    <span>{label}</span>
                    <h5>{value}</h5>
                  </div>
                ))}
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
