import { faqs } from "@/lib/content";

const Faq = () => (
  <div className="accordion wow fadeInUp delay-0-2s">
    {faqs.map(({ q, a }, i) => (
      <details className="accordion-item" name="faq" open={i === 0} key={q}>
        <summary className="accordion-button">{q}</summary>
        <div className="accordion-body">
          <p>{a}</p>
        </div>
      </details>
    ))}
  </div>
);

export default Faq;
