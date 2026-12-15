import BgLines from "@/components/BgLines";
import Icon from "@/components/Icon";
import NumberedCard from "@/components/NumberedCard";
import { services } from "@/lib/content";
import Link from "next/link";

const Services = ({ className = "" }) => (
  <section
    id="services"
    className={`services-area pt-130 rpt-100 pb-100 rpb-70 rel z-1 ${className}`}
  >
    <div className="container">
      <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
        <span className="sub-title mb-15">Services</span>
        <h2>
          What I Can <span>Help You</span> With
        </h2>
      </div>
      <div className="row">
        {services.map(({ title, text }, i) => (
          <NumberedCard key={title} number={`0${i + 1}.`} title={title} text={text}>
            <Link
              className="details-btn"
              href="/contact/"
              aria-label={`Ask about ${title}`}
            >
              <Icon name="arrow-right" />
            </Link>
          </NumberedCard>
        ))}
      </div>
    </div>
    <BgLines />
  </section>
);

export default Services;
