import {
  HandRaisedIcon,
  HeartIcon,
  ShieldCheckIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline';
import type { ServiceSlug } from '../data/hospital';

export function ServiceIcon({
  slug,
  className = 'size-5 text-[var(--service-icon-fg)]',
}: {
  slug: ServiceSlug;
  className?: string;
}) {
  switch (slug) {
    case 'painless-normal-delivery':
      return <HeartIcon className={className} aria-hidden="true" />;
    case 'laparoscopic-surgery':
      return <ShieldCheckIcon className={className} aria-hidden="true" />;
    case 'geriatric-care':
      return <UserGroupIcon className={className} aria-hidden="true" />;
    case 'pain-palliative-care':
      return <HandRaisedIcon className={className} aria-hidden="true" />;
  }
}
