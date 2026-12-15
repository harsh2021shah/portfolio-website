import * as icons from "simple-icons";

// Use in server components only, so the full icon set never reaches the browser.
const BrandIcon = ({ name }) => (
  <svg className="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d={icons[name].path} />
  </svg>
);

export default BrandIcon;
