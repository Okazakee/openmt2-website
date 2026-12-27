/**
 * Shared navigation manifest for the OpenMT2 theme.
 *
 * One source for the header, the footer and the documentation sidebar so the
 * three stay consistent. Paths are site-relative; Docusaurus `Link` adds the
 * configured baseUrl.
 */

export type NavItem = {
  label: string;
  to: string;
};

export type NavGroup = {
  label: string;
  items: NavItem[];
};

export const GITHUB_URL = "https://github.com/open-mt2";
export const ISSUES_URL = "https://github.com/open-mt2/docs/issues";
export const DOCKER_URL = "https://www.docker.com/get-started/";

export const GUIDE_ITEMS: NavItem[] = [
  { label: "Introduction", to: "/guide/intro" },
  { label: "Roadmap", to: "/guide/roadmap" },
  { label: "AI Usage", to: "/guide/ai_usage" },
  { label: "Contributing", to: "/guide/contributing" },
];

export const PROJECT_ITEMS: NavItem[] = [
  { label: "Client", to: "/client/" },
  { label: "Neoeter", to: "/neoeter/" },
  { label: "Neoeter Python", to: "/neoeter-python/" },
  { label: "Server", to: "/server/" },
  { label: "Other Projects", to: "/other-projects/" },
];

export const RESOURCE_ITEMS: NavItem[] = [
  { label: "C++ API", to: "/client/api/" },
  { label: "Blog", to: "/blog" },
];

/** Documentation sidebar groups (Documentation Layout → Doc Nav Group). */
export const DOC_NAV: NavGroup[] = [
  { label: "Guide", items: GUIDE_ITEMS },
  { label: "Projects", items: PROJECT_ITEMS },
  { label: "Resources", items: RESOURCE_ITEMS },
];

/** Header "Projects" dropdown items. */
export const HEADER_PROJECT_ITEMS: NavItem[] = [
  { label: "Client", to: "/client/" },
  { label: "Server", to: "/server/" },
  { label: "Neoeter", to: "/neoeter/" },
  { label: "Neoeter Python", to: "/neoeter-python/" },
  { label: "Other Projects", to: "/other-projects/" },
];

/** Footer link columns. */
export const FOOTER_COLUMNS: NavGroup[] = [
  {
    label: "Docs",
    items: [
      { label: "Introduction", to: "/guide/intro" },
      { label: "Roadmap", to: "/guide/roadmap" },
      { label: "Contributing", to: "/guide/contributing" },
    ],
  },
  {
    label: "Project",
    items: [
      { label: "GitHub", to: GITHUB_URL },
      { label: "Issues", to: ISSUES_URL },
      { label: "Blog", to: "/blog" },
    ],
  },
];

/** Blog right-hand column links. */
export const BLOG_NAV_ITEMS: NavItem[] = [
  { label: "Archive", to: "/blog/archive" },
  { label: "Tags", to: "/blog/tags" },
];

/** Project documentation instances and the label shown in the breadcrumb. */
export const PROJECT_LABELS: Record<string, string> = {
  client: "Client",
  server: "Server",
  neoeter: "Neoeter",
  "neoeter-python": "Neoeter Python",
  "other-projects": "Other projects",
};

export function isExternal(to: string): boolean {
  return /^https?:\/\//.test(to);
}
