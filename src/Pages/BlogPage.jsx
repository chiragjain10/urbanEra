import React, { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, onSnapshot } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";

// ------------------------------
// 1. BlogModal Component (UPDATED with text-black)
// ------------------------------
const BlogModal = ({ blog, onClose }) => {
  if (!blog) return null;

  // ब्लॉग कंटेंट को सुरक्षित रूप से प्रदर्शित करने के लिए
  const contentToDisplay = blog.content || "Detailed content not available.";

  return (
    <AnimatePresence>
      {/* Modal Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-md flex justify-center items-center z-50 p-4"
        onClick={onClose}
      >
        {/* Modal Content */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
          className="bg-surface  rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white hover:text-primary transition-colors text-3xl font-light z-10 p-2 leading-none"
            aria-label="Close"
          >
            &times;
          </button>

          <img
            src={blog.blogImage || "https://via.placeholder.com/800x400"}
            alt={blog.title}
            className="w-full h-72 sm:h-96 object-contain rounded-t-xl"
          />

          <div className="p-6 sm:p-8 text-white">
            {/* ✅ UPDATED: text-black for Title */}
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
              {blog.title}
            </h2>
            {/* <p className="text-sm text-black  uppercase font-semibold mb-6">
              {blog.category || "Uncategorized"}
            </p> */}
            
       
            <div 
              className="text-white leading-relaxed space-y-4 prose max-w-none" 
              dangerouslySetInnerHTML={{ __html: contentToDisplay }}
            />
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// ------------------------------
// 2. BlogCard Component (No Change)
// ------------------------------
const BlogCard = ({ article, onClick }) => (
  <motion.div
    key={article.id}
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    className="group bg-surface rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl cursor-pointer"
    onClick={() => onClick(article)} 
  >
    <div className="block">
      <div className="w-full h-48 overflow-hidden">
        <img
          src={article.blogImage || "https://via.placeholder.com/400x300"}
          alt={article.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-6">
        {/* <p className="text-xs text-primary uppercase font-semibold mb-2">
          {article.category || "Uncategorized"}
        </p> */}
        <h3 className="text-lg font-bold text-black mb-2 group-hover:text-primary transition">
          {article.title}
        </h3>
        <p className="text-sm text-text-muted mb-3">
          {article.excerpt || (article.content ? article.content.slice(0, 100) + "..." : "")}
        </p>
        <span className="text-sm text-primary font-semibold">Quick View →</span>
      </div>
    </div>
  </motion.div>
);

// ------------------------------
// 3. AllBlogsPage Component (Main - No Change)
// ------------------------------
export default function AllBlogsPage() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState(null); 

  // Fetch all blogs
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

  // Pop-up खोलने का फंक्शन
  const openModal = (blog) => {
    setSelectedBlog(blog);
    document.body.style.overflow = 'hidden'; 
  };

  // Pop-up बंद करने का फंक्शन
  const closeModal = () => {
    setSelectedBlog(null);
    document.body.style.overflow = 'unset';
  };
  
  // Clean up body overflow when component unmounts
  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (loading)
    return <section className="py-20 text-center text-gray-500">Loading all blogs...</section>;

  if (articles.length === 0)
    return <section className="py-20 text-center text-gray-400">No blogs available yet.</section>;

  return (
    <section className="bg-background py-16 px-4 sm:px-6 font-sans min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 mt-4 text-center">
          All <span className="text-primary">New Blogs</span>
        </h2>
        
        <hr className="my-10 border-t-2 border-border" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article) => (
            <BlogCard 
              key={article.id} 
              article={article} 
              onClick={openModal} 
            />
          ))}
        </div>
      </div>

      {/* Pop-up को रेंडर करें यदि selectedBlog में कोई डेटा है */}
      {selectedBlog && <BlogModal blog={selectedBlog} onClose={closeModal} />}
      
    </section>
  );
}