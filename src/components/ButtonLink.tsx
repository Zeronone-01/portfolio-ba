import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default function ButtonLink({ to, children, quiet }: { to: string; children: ReactNode; quiet?: boolean }) {
  return <Link className={'btn' + (quiet ? ' btn--quiet' : '')} to={to}>{children}</Link>;
}
