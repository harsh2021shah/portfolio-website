import BgLines from "@/components/BgLines";
import BookButton from "@/components/BookButton";

const CallToAction = () => (
  <section className="bgc-black rel z-1 text-center py-130 rpy-100">
    <div className="container">
      <div className="section-title mb-40 wow fadeInUp delay-0-2s">
        <span className="sub-title mb-15">Your Turn</span>
        <h2>
          Want to Build Something <span>of Your Own?</span>
        </h2>
        <p>Tell me what you have in mind and we can work out the first step.</p>
      </div>
      <BookButton />
    </div>
    <BgLines />
  </section>
);

export default CallToAction;
