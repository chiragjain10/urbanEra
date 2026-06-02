import React, { useEffect, useState } from "react";
import { useParams, Link, useLocation } from "react-router-dom";
import { db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";

export default function BlogDetail() {
  const { id } = useParams();
  const location = useLocation();
  const passedArticle = location.state && location.state.article ? location.state.article : null;
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fallbackImage = "https://via.placeholder.com/1200x700/334155/E2E8F0?text=Blog+Cover";

  useEffect(() => {
    // If article passed via Link state (from BlogPage), use it immediately
    if (passedArticle) {
      setArticle(passedArticle);
      setLoading(false);
      return;
    }

    const fetchArticle = async () => {
      try {
        setLoading(true);
        setError(null);
        const ref = doc(db, "articles", id);
        const snap = await getDoc(ref);
        if (snap.exists()) {
          setArticle({ id: snap.id, ...snap.data() });
        } else {
          setError("Article not found");
        }
      } catch (e) {
        console.error("Error loading article:", e);
        setError("Failed to load article");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchArticle();
  }, [id, passedArticle]);

  return (
    <section className="py-16 px-6 bg-background text-text min-h-[60vh]">
      <div className="max-w-5xl mx-auto mt-12">
        {/* <div className="mb-6">
          <Link to="/blog" className="text-primary hover:underline inline-flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
            Back to Blogs
          </Link>
        </div> */}

        {loading && <div className="py-24 text-center text-text-muted">Loading article...</div>}
        {error && !loading && (
          <div className="py-24 text-center text-accent">{error}</div>
        )}

        {!loading && !error && article && (
          <article>
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-3xl md:text-4xl font-extrabold mb-4"
            >
              {article.title || "Blog"}
            </motion.h1>

            <div className="flex items-center gap-3 text-sm text-text-muted mb-6">
              {article.category && (
                <span className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {article.category}
                </span>
              )}
              {article.author && <span>By {article.author}</span>}
              {article.publishedAt && (
                <span>
                  {new Date(
                    article.publishedAt.seconds ? article.publishedAt.seconds * 1000 : article.publishedAt
                  ).toLocaleDateString()}
                </span>
              )}
            </div>

            {/* Cover Image */}
            <div className="rounded-2xl overflow-hidden shadow-lg border border-border mb-8">
              <img
                src={article.image || fallbackImage}
                alt={article.title || "Blog cover"}
                className="w-full h-auto object-cover"
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
                loading="eager"
                decoding="async"
              />
            </div>

            {/* Content */}
            {article.content ? (
              <div className="prose prose-slate max-w-none dark:prose-invert">
                <div dangerouslySetInnerHTML={{ __html: article.content }} />
              </div>
            ) : (
              <p className="text-text-muted leading-relaxed">
                {article.excerpt || "No content available."}
              </p>
            )}

            {/* Gallery */}
            {Array.isArray(article.images) && article.images.length > 0 && (
              <div className="mt-10">
                <h3 className="text-xl font-semibold mb-4">Gallery</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {article.images.map((img, i) => (
                    <img
                      key={i}
                      src={img}
                      alt={`image-${i}`}
                      className="w-full h-40 object-cover rounded-lg border border-border"
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Tags */}
            {Array.isArray(article.tags) && article.tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2">
                {article.tags.map((tag, i) => (
                  <span key={i} className="text-xs font-medium bg-primary/10 text-primary px-3 py-1 rounded-full border border-primary/20">
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </article>
        )}
      </div>
    </section>
  );
}
