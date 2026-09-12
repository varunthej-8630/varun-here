import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CustomMDX } from "app/components/mdx";
import { formatDate, getBlogPosts } from "app/lib/posts";
import { metaData } from "app/lib/config";

export async function generateStaticParams() {
  let posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata | undefined> {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);
  if (!post) {
    return;
  }

  let {
    title,
    publishedAt: publishedTime,
    summary: description,
    image,
  } = post.metadata;
  let ogImage = image
    ? image
    : `${metaData.baseUrl}/og?title=${encodeURIComponent(title)}`;

  return {
    title: `${title} | Notes from the Build`,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      publishedTime,
      url: `${metaData.baseUrl}/notes/${post.slug}`,
      images: [
        {
          url: ogImage,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let post = getBlogPosts().find((post) => post.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="py-6 space-y-8">
      <div>
        <Link
          href="/notes"
          className="font-mono text-xs text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors flex items-center gap-1 w-fit"
        >
          <span>←</span> Back to all notes
        </Link>
      </div>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.metadata.title,
            datePublished: post.metadata.publishedAt,
            dateModified: post.metadata.publishedAt,
            description: post.metadata.summary,
            image: post.metadata.image
              ? `${metaData.baseUrl}${post.metadata.image}`
              : `/og?title=${encodeURIComponent(post.metadata.title)}`,
            url: `${metaData.baseUrl}/notes/${post.slug}`,
            author: {
              "@type": "Person",
              name: metaData.name,
            },
          }),
        }}
      />

      <header className="space-y-3 border-b border-neutral-200/80 dark:border-neutral-800/80 pb-6">
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-neutral-950 dark:text-white">
          {post.metadata.title}
        </h1>
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-500">
          <time dateTime={post.metadata.publishedAt}>
            {formatDate(post.metadata.publishedAt, false)}
          </time>
          {post.metadata.tags && (
            <div className="flex gap-1.5">
              {post.metadata.tags.split(",").map((t) => (
                <span key={t.trim()} className="text-neutral-600 dark:text-neutral-400">
                  #{t.trim()}
                </span>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="prose prose-neutral dark:prose-invert max-w-none text-neutral-800 dark:text-neutral-200">
        <CustomMDX source={post.content} />
      </div>
    </article>
  );
}
