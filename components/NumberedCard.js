// The theme's numbered service card. `children` sits at the right edge.
const NumberedCard = ({ number, title, text, children }) => (
  <div className="col-lg-6">
    <div className="service-item wow fadeInUp delay-0-2s">
      {number && <div className="number">{number}</div>}
      <div className="content">
        <h4>{title}</h4>
        <p>{text}</p>
      </div>
      {children}
    </div>
  </div>
);

export default NumberedCard;
