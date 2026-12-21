import type { ReactNode } from "react";
import { BookDock } from "@/components/BookDock";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

/**
 * The frame around every page: the header, the page, the footer and the
 * phone dock. Each page names its own path here. The header uses it to mark
 * the current link, and on the Book page the two pinned Book buttons use it
 * to open the calendar instead of linking to the page they are already on.
 * It is plain HTML per page: no script decides which button shows.
 */
export function SiteShell({
  path,
  children,
}: {
  /** The page's path, with slashes at both ends: "/book/". Leave it out on the not-found page. */
  path?: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteHeader path={path} />
      <main id="main">{children}</main>
      <SiteFooter />
      <BookDock path={path} />
    </>
  );
}
