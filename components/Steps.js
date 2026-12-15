import BgLines from "@/components/BgLines";
import BookButton from "@/components/BookButton";
import NumberedCard from "@/components/NumberedCard";
import { steps } from "@/lib/content";

const Steps = () => (
  <section id="process" className="services-area py-130 rpy-100 rel z-1">
    <div className="container">
      <div className="section-title text-center mb-60 wow fadeInUp delay-0-2s">
        <span className="sub-title mb-15">How It Works</span>
        <h2>
          From Your Idea to a <span>Live Product</span>
        </h2>
      </div>
      <div className="row">
        {steps.map(({ title, text }, i) => (
          <NumberedCard key={title} number={`0${i + 1}.`} title={title} text={text} />
        ))}
      </div>
      <div className="text-center mt-30">
        <BookButton>Talk Through Your Idea</BookButton>
      </div>
    </div>
    <BgLines />
  </section>
);

export default Steps;
