import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function Home() {
  const posts = getAllPosts();
  return (
    <div className="container">
      <section className="intro">
        <h1>Product News</h1>
        <p>
          A daily digest of what&rsquo;s interesting across the top product
          management blogs &mdash; new practices, tools, and ideas, summarized.
        </p>
      </section>

      <div className="disclaimer">
        <strong>Disclaimer.</strong> This blog is{" "}
        <strong>AI-generated</strong>. Each entry is an automated summary that
        pulls from multiple product management blogs and publications. The
        original ideas, quotes, framings, and reporting belong to the original
        authors and sources, which are credited inline within each post.
        Nothing here is original commentary &mdash; please follow the source
        links for the full pieces.
      </div>

      <ul className="post-list">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/posts/${post.slug}`}>
              {post.dateDisplay && (
                <div className="post-meta">{post.dateDisplay}</div>
              )}
              <h2 className="post-title">{post.title}</h2>
              {post.excerpt && <p className="post-excerpt">{post.excerpt}</p>}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
