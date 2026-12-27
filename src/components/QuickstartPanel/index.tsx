import {useRef, useState, type KeyboardEvent, type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Platform = 'linux' | 'windows';

const PLATFORMS: {id: Platform; label: string}[] = [
  {id: 'linux', label: 'Linux'},
  {id: 'windows', label: 'Windows'},
];

function CommandUrl({url}: {url: string}): ReactNode {
  return <span className="cmd-url">{url}</span>;
}

/**
 * Upstream Docker quickstart panel (Doop "Quickstart Panel"): Linux and
 * Windows tabs, exact upstream commands.
 */
export default function QuickstartPanel(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const composeUrl = `${siteConfig.url}${siteConfig.baseUrl}install/docker-compose.yml`;
  const [selected, setSelected] = useState<Platform>('linux');
  const tabRefs = useRef<Record<Platform, HTMLButtonElement | null>>({
    linux: null,
    windows: null,
  });

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      return;
    }
    event.preventDefault();
    const index = PLATFORMS.findIndex((platform) => platform.id === selected);
    const delta = event.key === 'ArrowRight' ? 1 : -1;
    const next = PLATFORMS[(index + delta + PLATFORMS.length) % PLATFORMS.length];
    setSelected(next.id);
    tabRefs.current[next.id]?.focus();
  };

  return (
    <section className="terminal" aria-label="Docker quickstart">
      <div className="terminal-tabs" role="tablist" aria-label="Platform">
        {PLATFORMS.map((platform) => {
          const active = platform.id === selected;
          return (
            <button
              key={platform.id}
              ref={(node) => {
                tabRefs.current[platform.id] = node;
              }}
              type="button"
              role="tab"
              id={`quickstart-tab-${platform.id}`}
              aria-selected={active}
              aria-controls={`quickstart-panel-${platform.id}`}
              tabIndex={active ? 0 : -1}
              className="platform"
              onClick={() => setSelected(platform.id)}
              onKeyDown={onTabKeyDown}>
              {platform.label}
            </button>
          );
        })}
        <span className="terminal-label">Docker setup</span>
      </div>
      <div
        className="terminal-panel"
        role="tabpanel"
        id="quickstart-panel-linux"
        aria-labelledby="quickstart-tab-linux"
        hidden={selected !== 'linux'}>
        <pre>
          <code>{'curl -o docker-compose.yml '}
            <CommandUrl url={composeUrl} />
            {'\ndocker compose up -d\ndocker compose --profile build run --rm client fetch\ndocker compose --profile build run --rm client build'}
          </code>
        </pre>
      </div>
      <div
        className="terminal-panel"
        role="tabpanel"
        id="quickstart-panel-windows"
        aria-labelledby="quickstart-tab-windows"
        hidden={selected !== 'windows'}>
        <pre>
          <code>{'winget install -e --id Docker.DockerDesktop\nInvoke-WebRequest -UseBasicParsing -Uri '}
            <CommandUrl url={composeUrl} />
            {' -OutFile docker-compose.yml\ndocker compose up -d\ndocker compose --profile build run --rm client fetch\ndocker compose --profile build run --rm client windows'}
          </code>
        </pre>
      </div>
    </section>
  );
}
