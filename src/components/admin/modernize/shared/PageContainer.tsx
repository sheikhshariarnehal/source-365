import React from 'react';

export default function PageContainer({
  title,
  description,
  children,
}: {
  title?: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      {title ? <title>{title}</title> : null}
      {description ? <meta name="description" content={description} /> : null}
      {children}
    </div>
  );
}
