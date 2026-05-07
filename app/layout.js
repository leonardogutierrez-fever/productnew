import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Product News",
  description:
    "A daily digest of what's happening across the top product management blogs and resources.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container">
            <Link href="/" className="site-title">
              Product News
            </Link>
            <span className="site-nav">Daily PM digest</span>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container">
            <div>
              <strong>Product News</strong> &middot; AI-curated digests of top
              product management blogs.
            </div>
            <div>
              Content is AI-generated and pulls from various PM blogs. Original
              ideas, quotes, and reporting belong to the linked sources.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
