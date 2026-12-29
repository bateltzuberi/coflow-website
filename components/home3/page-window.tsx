"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type WindowPage = { title: string; alt: string; full: readonly [string, number, number] };

/** The one window of the site that shows a whole picture: a page built in Coflow, a receipt. */
export function PageWindow({ page, close, onClose }: { page: WindowPage | null; close: string; onClose: () => void }) {
  const win = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const open = page?.full[0];

  useEffect(() => {
    if (!open) return;
    win.current?.showModal();
    title.current?.focus();
  }, [open]);

  return (
    <dialog
      ref={win}
      className="co3-page"
      aria-labelledby="co3-page-t"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {page && (
        <>
          <div className="co3-pgh">
            <h2 id="co3-page-t" ref={title} tabIndex={-1}>
              {page.title}
            </h2>
            <button type="button" aria-label={close} onClick={() => win.current?.close()}>
              ✕
            </button>
          </div>
          <div className="co3-pgb" tabIndex={0}>
            {/* Up to 15,000px tall: past what the image optimizer resizes, so served as it is. */}
            <Image src={page.full[0]} alt={page.alt} width={page.full[1]} height={page.full[2]} unoptimized />
          </div>
        </>
      )}
    </dialog>
  );
}
