"use client";

import type { BlogPost } from "@/lib/blog";
import { Newspaper } from "lucide-react";
import { useState, type ReactNode } from "react";

export function BlogPostBanner({ post }: { post: BlogPost }): ReactNode {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <div className="mt-2.5 mx-2.5 max-[850px]:mx-0 overflow-hidden rounded-b-4xl max-[850px]:rounded-b-none">
      <div className="relative h-[280px] w-full sm:h-[360px]">
        {imageFailed ? (
          <div className="flex h-full w-full items-center justify-center bg-navy text-accent">
            <Newspaper className="h-14 w-14" strokeWidth={1.25} aria-hidden="true" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
            // Catch images that failed before hydration attached onError.
            ref={(img) => {
              if (img?.complete && img.naturalWidth === 0) setImageFailed(true);
            }}
          />
        )}
      </div>
    </div>
  );
}
