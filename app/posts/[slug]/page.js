import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPostSlugs } from "@/lib/posts";

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} – Product News`,
    description: post.subtitle || undefined,
  };
}

export default function PostPage({ params }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  return (
    <article className="container">
      <Link href="/" className="back-link">
        &larr; All posts
      </Link>

      <header className="post-header">
        {post.dateDisplay && <div className="post-meta">{post.dateDisplay}</div>}
        <h1>{post.title}</h1>
        {post.subtitle && <p className="subtitle">{post.subtitle}</p>}
      </header>

      <div className="disclaimer">
        <strong>AI-generated.</strong> This post is an automated summary
        compiled from multiple PM blogs and publications. Original ideas and
        reporting belong to the linked sources cited throughout. Follow the
        source links for the full pieces.
      </div>

      <div
        className="post-body"
        dangerouslySetInnerHTML={{ __html: post.body }}
      />
    </article>
  );
}
