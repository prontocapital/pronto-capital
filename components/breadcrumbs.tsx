import { Fragment } from "react";
import Link from "next/link";
import type { Route } from "next";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbSchema, type BreadcrumbItem } from "@/lib/structured-data";

type Props = {
  items: BreadcrumbItem[];
  tone?: "default" | "light";
};

/**
 * Visible breadcrumb trail plus matching BreadcrumbList structured data.
 * Use the "light" tone inside the dark page-hero panels.
 */
export function Breadcrumbs({ items, tone = "default" }: Props) {
  const className = tone === "light" ? "breadcrumbs breadcrumbs-light" : "breadcrumbs";

  return (
    <>
      <JsonLd data={breadcrumbSchema(items)} />
      <nav className={className} aria-label="Breadcrumb">
        {items.map((item, index) => {
          const isCurrent = index === items.length - 1;

          return (
            <Fragment key={`${item.path}-${item.name}`}>
              {isCurrent ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.path as Route}>{item.name}</Link>
              )}
              {isCurrent ? null : <span aria-hidden="true">/</span>}
            </Fragment>
          );
        })}
      </nav>
    </>
  );
}
