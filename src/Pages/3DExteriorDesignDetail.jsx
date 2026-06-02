import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";
import { motion } from "framer-motion";

export default function ExteriorDesignDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fallbackImage = "https://via.placeholder.com/1200x800/334155/E2E8F0?text=Exterior+Design";

  const formatTitle = (title) => {
    if (!title) return "";
    const hadMistake = /3\s*d\s*extaiar/i.test(title);
    let cleaned = title
      .replace(/3\s*d\s*extaiar/gi, "")
      .replace(/\s+-\s*$/g, "")
      .trim();

    const dimMatch = cleaned.match(/(\d{1,3})\s*(?:ft)?\s*(?:x|×|by)\s*(\d{1,3})/i);
    if (dimMatch) {
      const w = dimMatch[1];
      const h = dimMatch[2];
      return `${w} ft X ${h} ft`;
    }

    const dimMatchOrig = title.match(/(\d{1,3})\s*(?:ft)?\s*(?:x|×|by)\s*(\d{1,3})/i);
    if (dimMatchOrig) {
      const w = dimMatchOrig[1];
      const h = dimMatchOrig[2];
      return `${w} ft X ${h} ft`;
    }

    if (hadMistake) {
      return "20 ft X 50 ft";
    }

    return cleaned || title;
  };

  const calculateArea = (title) => {
    if (!title) return "";
    const match = title.match(/(\d{1,3})\s*(?:ft)?\s*(?:x|×|by)\s*(\d{1,3})/i);
    if (match) {
      const w = parseInt(match[1], 10);
      const h = parseInt(match[2], 10);
      if (!isNaN(w) && !isNaN(h)) {
        return `${w * h} sq.ft`;
      }
    }
    return "";
  };

  const exampleDescription = {
    facing: "East",
    location: "Indore, ",
    note: "Smart, stylish, and vastu-compliant layout for your dream home.",
  };

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const ref = doc(db, "exteriorDesigns", id);
        const snap = await getDoc(ref);
        if (!snap.exists()) {
          setError("Design not found.");
        } else {
          setProject({ id: snap.id, ...snap.data() });
        }
      } catch (e) {
        console.error("Error loading design:", e);
        setError("Failed to load design. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchProject();
  }, [id]);

  return (
    <section className="w-full min-h-[70vh] py-10 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto mt-15">
        {loading && (
          <div className="py-20 text-center text-text-muted">Loading design...</div>
        )}

        {error && (
          <div className="py-20 text-center text-accent">{error}</div>
        )}

        {!loading && !error && project && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full rounded-2xl overflow-hidden shadow-lg border border-border bg-surface"
            >
              <img
                src={
                  project.imageUrl ||
                  project.image ||
                  project.exteriorImage ||
                  fallbackImage
                }
                alt={project.title || "Exterior design"}
                className="w-full h-full object-cover"
                loading="eager"
                decoding="async"
                onError={(e) => {
                  e.currentTarget.src = fallbackImage;
                }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-text">
                {formatTitle(project.title)}
              </h1>

              {(project.style || project.styleNormalized) && (
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-sm">
                  {project.style || project.styleNormalized}
                </span>
              )}

              <div className="bg-surface border border-border rounded-xl p-5 space-y-2 shadow-sm">
                <h2 className="text-xl font-semibold text-text mb-2">Plan Description</h2>
                <p>
                  <strong>Size:</strong> {formatTitle(project.title)}
                </p>
                <p>
                  <strong>Area:</strong> {calculateArea(project.title)}
                </p>
                <p>
                  <strong>Facing/Direction:</strong> {exampleDescription.facing}
                </p>
                <p>
                  <strong>Location:</strong> {exampleDescription.location}
                </p>
                <p className="mt-2 text-text-muted">{exampleDescription.note}</p>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </section>
  );
}