const BgLines = () => (
  <div className="bg-lines" aria-hidden="true">
    {Array.from({ length: 10 }, (_, i) => (
      <span key={i} />
    ))}
  </div>
);

export default BgLines;
