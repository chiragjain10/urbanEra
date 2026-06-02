import React, { useEffect, useState } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";

export default function BlogSection() {
  const controls = useAnimation();
  const reduceMotion = useReducedMotion();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "blogs"), (snapshot) => {
      const blogData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setArticles(blogData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (inView) controls.start("visible");
  }, [controls, inView]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { y: 16, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", damping: 14 } },
  };

  if (loading)
    return <section className="py-20 text-center text-gray-500">Loading blogs...</section>;

  if (articles.length === 0)
    return <section className="py-20 text-center text-gray-400">No blogs available yet.</section>;

  return (
    <motion.section
      id="blog"
      ref={ref}
      className="bg-background py-16 px-4 sm:px-6 font-sans"
      variants={containerVariants}
      initial="hidden"
      animate={controls}
    >
      <div className="max-w-7xl mx-auto text-center mb-8">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-text mb-3"
          variants={itemVariants}
        >
          Our <span className="text-primary">Latest Blogs</span>
        </motion.h2>

        <motion.p
          className="text-text-muted text-lg max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Stay informed and inspired with insights into design and architecture.
        </motion.p>
      </div>

     
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.slice(0, 3).map((article) => (
          <motion.div
            key={article.id}
            className="group bg-surface rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl"
            variants={itemVariants}
          >
            {/* ✅ Click kare to Single BlogPage pe jaye */}
            <Link to={``} className="block">
              <div className="w-full h-48 overflow-hidden">
                <img
                  src={article.blogImage || "https://via.placeholder.com/400x300"}
                  alt={article.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <p className="text-xs text-primary uppercase font-semibold mb-2">
                  {article.category || "Uncategorized"}
                </p>
                <h3 className="text-lg font-bold text-text mb-2 group-hover:text-primary transition">
                  {article.title}
                </h3>
                <p className="text-sm text-text-muted mb-3">
                  {article.excerpt || (article.content ? article.content.slice(0, 80) + "..." : "")}
                </p>
                <span className="text-sm text-primary font-semibold">Read More →</span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
       {/* ✅ Add View All Blogs Button */}
      <div className="text-center mb-10">
        <Link
          to="/blog"
          className="inline-block bg-yellow-400 mt-4 font-semibold text-black px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors duration-300"
        >
          View All Blogs →
        </Link>
      </div>

    </motion.section>
  );
}
