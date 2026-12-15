/** @type {import('next').NextConfig} */
const nextConfig = {
  // Writes plain HTML, CSS and JS to ./out, which is all GitHub Pages can serve.
  output: "export",
  // /projects and /projects/cvlift both need a folder with an index.html.
  trailingSlash: true,
};

export default nextConfig;
