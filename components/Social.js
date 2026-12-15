import BrandIcon from "@/components/BrandIcon";
import Icon from "@/components/Icon";
import { site } from "@/lib/site";

const Social = () => (
  <div className="social-style-one">
    <a href={site.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
      <Icon name="linkedin" />
    </a>
    <a href={site.behance} target="_blank" rel="noopener" aria-label="Behance">
      <BrandIcon name="siBehance" />
    </a>
  </div>
);

export default Social;
