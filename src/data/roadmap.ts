export type RoadmapStatus = 'done' | 'active' | 'planned';

export type RoadmapItem = {
  title: string;
  status: RoadmapStatus;
  area: string;
  description: string;
};

/**
 * Upstream roadmap milestones (open-mt2/docs b0e4ee2 `docs/roadmap.mdx`).
 * Statuses are preserved as reported upstream: 5 done, 1 in progress,
 * 8 planned.
 */
export const ROADMAP_ITEMS: RoadmapItem[] = [
  {
    title: 'Reach Windows/Linux parity',
    status: 'active',
    area: 'Client',
    description:
      'Cross-compile, package and smoke-test both targets from one Docker image; close the IME and scene-rendering gaps.',
  },
  {
    title: 'Make the client compile on Linux',
    status: 'done',
    area: 'Client',
    description: 'Build the legacy client toolchain on modern Linux.',
  },
  {
    title: 'Replace proprietary libraries',
    status: 'done',
    area: 'Client',
    description: 'Remove dependencies on closed-source or unavailable libraries.',
  },
  {
    title: 'Rebuild the renderer with OpenGL',
    status: 'done',
    area: 'Client',
    description:
      'Replace the legacy rendering path with a portable OpenGL renderer behind a backend seam.',
  },
  {
    title: 'Initialize the documentation',
    status: 'done',
    area: 'Docs',
    description: 'Publish the docs site and document the project structure.',
  },
  {
    title: 'Consolidate the client packages into Neoeter',
    status: 'done',
    area: 'Neoeter',
    description: 'Move the 16 client packages into neoeter, neoeter-python and client.',
  },
  {
    title: 'Add a Vulkan renderer backend',
    status: 'planned',
    area: 'Client',
    description:
      'Synthesise the fixed-function state and shaders behind the renderer seam (Wave 5).',
  },
  {
    title: 'Add C# client bindings',
    status: 'planned',
    area: 'Neoeter',
    description: 'Provide C# bindings and client-server packages for the OpenMT2 client.',
  },
  {
    title: 'Build a C# client pack framework',
    status: 'planned',
    area: 'Tooling',
    description: 'Tooling for packing client assets and generating binaries.',
  },
  {
    title: 'Clean up and modernize the server files',
    status: 'planned',
    area: 'Server',
    description: 'Audit the legacy server code and harden the stack.',
  },
  {
    title: 'Improve client/server connections',
    status: 'planned',
    area: 'Networking',
    description: 'Modernize the network protocol and connection handling.',
  },
  {
    title: 'Add a server plugin framework',
    status: 'planned',
    area: 'Server',
    description: 'Support server extensions through a plugin API.',
  },
  {
    title: 'Progressively port the client to Rust',
    status: 'planned',
    area: 'Client',
    description: 'Move client subsystems to Rust incrementally.',
  },
  {
    title: 'Progressively port the server to Rust',
    status: 'planned',
    area: 'Server',
    description: 'Move server subsystems to Rust incrementally.',
  },
];

export const STATUS_LABELS: Record<RoadmapStatus, string> = {
  active: 'In progress',
  done: 'Completed',
  planned: 'Planned',
};
