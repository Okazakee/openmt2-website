import type {ReactNode} from 'react';
import DocShell from '@site/src/components/DocShell';

/**
 * Documentation root layout swizzle: renders the shared documentation shell
 * (Doop "Documentation Layout") around the article, replacing the default
 * fixed sidebar column.
 */
export default function DocRootLayout({
  children,
}: {
  children: ReactNode;
}): ReactNode {
  return <DocShell>{children}</DocShell>;
}
