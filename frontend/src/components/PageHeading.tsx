import type { ReactNode } from 'react';

export default function PageHeading({ title, description }: { title: string; description?: ReactNode }) {
  return (
    <div className="page-heading">
      <h1 id="view-heading" tabIndex={-1}>{title}</h1>
      {description && <p className="page-description">{description}</p>}
    </div>
  );
}
