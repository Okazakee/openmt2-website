import type {ReactNode} from 'react';
import Layout from '@theme/Layout';
import DocNav from '@site/src/components/DocNav';

/**
 * Development placeholder for the generated C++ API reference.
 *
 * The production build replaces this route with the Doxygen output written by
 * `npm run api:build` (see tools/build-api.sh) into build/client/api/.
 */
export default function ClientApiPlaceholder(): ReactNode {
  return (
    <Layout
      title="OpenMT2 Client Documentation"
      description="C++ API reference for the OpenMT2 client, generated from client/include and client/src with Doxygen.">
      <div className="doclayout">
        <div className="docgrid" data-nav="closed" data-toc="closed">
          <aside id="docs-nav" className="docsidebar">
            <DocNav />
          </aside>
          <main className="docmain">
            <div className="crumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span>C++ API</span>
            </div>
            <h1 className="doc-title">OpenMT2 Client Documentation</h1>
            <div className="markdown">
              <p>
                The client game layer: the executable, the game modules, the Python bindings and
                the seams that connect them to the engine.
              </p>
              <p>
                This site is generated from <code>client/include</code> and{' '}
                <code>client/src</code> with Doxygen.
              </p>
              <p>
                Run <code>npm run build:site</code> (or <code>npm run api:build</code> after{' '}
                <code>npm run build</code>) to generate the reference into{' '}
                <code>build/client/api/</code>.
              </p>
            </div>
          </main>
          <aside id="docs-toc" className="doctoc">
            <strong>On this page</strong>
            <div />
          </aside>
        </div>
      </div>
    </Layout>
  );
}
