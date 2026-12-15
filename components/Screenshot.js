// Product home page screenshots in public/images/projects are all 1280 x 800.
const Screenshot = ({ project, eager = false }) => (
  <img
    src={project.image}
    alt={`${project.name} home page`}
    width="1280"
    height="800"
    loading={eager ? "eager" : "lazy"}
  />
);

export default Screenshot;
