const PATHS = {
  check: <path d="M4.5 10.5l3.6 3.6L15.5 6.5" />,
  cross: <path d="M6 6l8 8M14 6l-8 8" />,
  menu: <path d="M3.5 6.5h13M3.5 13.5h13" />,
  close: <path d="M5.5 5.5l9 9M14.5 5.5l-9 9" />,
  search: (
    <>
      <circle cx="9" cy="9" r="5.25" />
      <path d="M13 13l3.5 3.5" />
    </>
  ),
  print: (
    <>
      <path d="M6 7.5V3.5h8v4" />
      <rect x="3.25" y="7.5" width="13.5" height="6.5" rx="1.5" />
      <path d="M6 11.5h8v5H6z" />
    </>
  ),
  copy: (
    <>
      <rect x="7" y="7" width="9.5" height="9.5" rx="1.75" />
      <path d="M13 7V5.25A1.75 1.75 0 0 0 11.25 3.5h-5.5A1.75 1.75 0 0 0 4 5.25v5.5A1.75 1.75 0 0 0 5.75 12.5H7" />
    </>
  ),
  download: (
    <>
      <path d="M10 3.5v9M6.25 9L10 12.75 13.75 9" />
      <path d="M4 16h12" />
    </>
  ),
  plus: <path d="M10 4.5v11M4.5 10h11" />,
  scan: (
    <>
      <path d="M3.5 7V5a1.5 1.5 0 0 1 1.5-1.5h2M13 3.5h2A1.5 1.5 0 0 1 16.5 5v2M16.5 13v2a1.5 1.5 0 0 1-1.5 1.5h-2M7 16.5H5A1.5 1.5 0 0 1 3.5 15v-2" />
      <path d="M3.5 10h13" />
    </>
  ),
}

export const Icon = ({ name, size = 20, className = '' }) => (
  <svg
    className={`icon ${className}`}
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {PATHS[name]}
  </svg>
)
