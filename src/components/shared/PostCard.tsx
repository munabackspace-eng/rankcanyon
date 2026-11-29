import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { BlogPost } from "@/types";
import { cn, formatDate } from "@/lib/utils";

type PostCardProps = {
  post: BlogPost;
  featured?: boolean;
  headingLevel?: "h2" | "h3";
};

export function PostCover({
  post,
  priority = false,
  className,
}: {
  post: BlogPost;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[16/9] overflow-hidden bg-surface",
        className,
      )}
    >
      {post.coverImage ? (
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          preload={priority}
          sizes={
            priority
              ? "(min-width: 1024px) 580px, 100vw"
              : "(min-width: 1024px) 380px, (min-width: 768px) 48vw, 100vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute bottom-5 left-6 font-display text-sm font-extrabold tracking-wider text-brand-700 uppercase"
        >
          {post.category}
        </span>
      )}
    </div>
  );
}

export function PostCard({
  post,
  featured = false,
  headingLevel: Heading = "h2",
}: PostCardProps) {
  return (
    <article
      className={cn(
        "group relative flex h-full overflow-hidden rounded-3xl border border-navy-950/10 bg-background shadow-[0_18px_45px_-18px_rgba(18,41,64,0.13)] transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/35 hover:shadow-[0_26px_55px_-16px_rgba(18,41,64,0.2)]",
        featured ? "flex-col lg:grid lg:grid-cols-12" : "flex-col",
      )}
    >
      <PostCover
        post={post}
        priority={featured}
        className={cn(
          featured
            ? "border-b border-navy-950/10 lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[21rem] lg:border-r lg:border-b-0"
            : "border-b border-navy-950/10",
        )}
      />

      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6 sm:p-7",
          featured && "lg:col-span-6 lg:p-10",
        )}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <span className="rounded-full bg-ice px-3 py-1 font-display font-extrabold tracking-wide text-brand-700">
              {post.category}
            </span>
            <time dateTime={post.publishedAt} className="font-medium text-muted">
              {formatDate(post.publishedAt)}
            </time>
            <span aria-hidden="true" className="text-navy-300">
              ·
            </span>
            <span className="font-medium text-muted">{post.readingTime}</span>
          </div>

          <Heading
            className={cn(
              "mt-4 leading-snug font-extrabold text-navy-950 transition-colors group-hover:text-brand-600",
              featured ? "text-2xl sm:text-3xl lg:text-[2rem]" : "text-xl",
            )}
          >
            <Link
              href={`/blog/${post.slug}`}
              prefetch={true}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {post.title}
            </Link>
          </Heading>

          <p
            className={cn(
              "mt-3 leading-relaxed text-muted",
              featured ? "text-base sm:text-lg" : "line-clamp-3 text-sm sm:text-[15px]",
            )}
          >
            {post.excerpt}
          </p>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 border-t border-navy-950/10 pt-5">
          <div className="flex items-center gap-2.5">
            {post.author.avatar && (
              <span className="relative size-8 shrink-0 overflow-hidden rounded-full bg-ice">
                <Image
                  src={post.author.avatar}
                  alt=""
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </span>
            )}
            <span className="text-xs font-bold text-navy-900">
              {post.author.name}
            </span>
          </div>

          <span
            aria-hidden="true"
            className="inline-flex items-center gap-1.5 font-display text-xs font-extrabold text-brand-600 transition-colors group-hover:text-navy-950 sm:text-[13px]"
          >
            Read article
            <ArrowRight className="size-3.5 stroke-[2.5] transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </article>
  );
}
