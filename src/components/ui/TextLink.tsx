import { ReactNode } from 'react';
import { IconArrowRight, IconArrowUpRight } from '@tabler/icons-react';
import { Link } from 'react-router-dom';

interface TextLinkProps {
  /** A site path such as "/projects", or a full URL, which opens in a new tab. */
  to: string;
  children: ReactNode;
}

/** Light text link with an amber arrow: right for this site, up-right for elsewhere. */
export function TextLink({ to, children }: TextLinkProps) {
  if (to.startsWith('/')) {
    return (
      <Link to={to} className="text-link">
        {children}
        <IconArrowRight size={16} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a href={to} target="_blank" rel="noopener noreferrer" className="text-link">
      {children}
      <IconArrowUpRight size={16} aria-hidden="true" />
    </a>
  );
}
