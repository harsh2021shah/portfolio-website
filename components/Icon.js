const paths = {
  "angle-right": <path d="m9 5 7 7-7 7" />,
  "arrow-right": <path d="M4 12h16m-7-7 7 7-7 7" />,
  "arrow-up": <path d="M12 20V4m-7 7 7-7 7 7" />,
  asterisk: <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19" strokeWidth="3" />,
  download: <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />,
  envelope: <path d="M3 5h18v14H3zm0 1 9 7 9-7" />,
  linkedin: <path d="M5 10v9M5 5v.01M10 19v-9m0 4c0-2.5 1.5-4 4-4s4 1.5 4 4v5" />,
  pin: (
    <>
      <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-6 8-6s8 2 8 6" />
    </>
  ),
};

// Inline icons keep the site free of icon fonts. The theme styles <i> elements.
const Icon = ({ name }) => (
  <i className="icon-svg" aria-hidden="true">
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  </i>
);

export default Icon;
