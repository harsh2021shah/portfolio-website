import BgLines from "@/components/BgLines";
import BookButton from "@/components/BookButton";
import Icon from "@/components/Icon";
import { stats } from "@/lib/content";
import { site } from "@/lib/site";
import Link from "next/link";

const Hero = () => (
  <section id="home" className="main-hero-area pt-150 pb-80 rel z-1">
    <div className="container container-1620">
      <div className="row align-items-center">
        <div className="col-lg-4 col-sm-7">
          <div className="hero-content rmb-55">
            <span className="h2">Hello, I’m </span>
            <h1>
              <b>{site.name}</b> I help you build digital products
            </h1>
            <p>
              I have worked on web apps, AI tools and games with ZonuLabs. Bring
              me your idea and I can help you plan, build and launch it.
            </p>
            <div className="hero-btns">
              <BookButton />
              <Link className="read-more" href="/about/#resume">
                View Resume <Icon name="angle-right" />
              </Link>
            </div>
          </div>
        </div>
        <div className="col-lg-3 col-sm-5 order-lg-3">
          <div className="hero-counter-wrap ms-lg-auto rmb-55">
            {stats.map(({ value, label }) => (
              <div className="counter-item counter-text-wrap" key={label}>
                <span className="count-text">{value}</span>
                <span className="counter-title">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-5">
          <div className="author-image-part">
            <div className="bg-circle" />
            <img
              src="/images/harsh-shah.webp"
              alt={site.name}
              width="800"
              height="800"
              fetchPriority="high"
            />
            <div className="progress-shape">
              <img src="/images/progress-shape.png" alt="" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Hero;
