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
          <div
            className="flex h-full w-full items-center justify-center"
            style={{ backgroundColor: "#14304d" }}
          >
            <Newspaper className="h-14 w-14" style={{ color: "#c0a54e" }} strokeWidth={1.25} aria-hidden="true" />
          </div>
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.image}
            alt=""
            className="h-full w-full object-cover"
            onError={() => setImageFailed(true)}
          />
        )}
      </div>
    </div>
  );
}
