import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const snap = await getDoc(doc(db, "projects", id));
        if (snap.exists()) {
          setProject({ id: snap.id, ...snap.data() });
        } else {
          setError("Project not found");
        }
      } catch (e) {
        console.error(e);
        setError("Failed to load project");
      } finally {
        setLoading(false);
      }
    };
    fetchProject();
  }, [id]);

  if (loading) return (
    <section className="py-20 px-6 bg-background text-text">
      <div className="max-w-5xl mx-auto">Loading...</div>
    </section>
  );

  if (error) return (
    <section className="py-20 px-6 bg-background text-text">
      <div className="max-w-5xl mx-auto">{error}</div>
    </section>
  );

  const imageSrc = project.imageUrl || project.image || project.projectImage;
  const title = project.name || project.title || "Untitled Project";

  return (
    <section className="py-20 px-6 font-sans bg-background text-text">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6 flex items-center gap-3 text-sm text-text-muted">
          <Link to="/projects" className="hover:text-primary">Projects</Link>
          <span>/</span>
          <span className="text-text">{title}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left: Image */}
          <div className="w-full overflow-hidden rounded-2xl border border-border/60 shadow-premium bg-surface">
            {imageSrc ? (
              <img src={imageSrc} alt={title} className="w-full h-[420px] object-cover" />
            ) : (
              <div className="w-full h-[420px] flex items-center justify-center text-text-muted">
                No image available
              </div>
            )}
          </div>

          {/* Right: Content */}
          <div className="w-full">
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight mb-3 heading-underline">
              {title}
            </h1>
            {project.location && (
              <p className="text-text-muted mb-2">Location: <span className="text-text">{project.location}</span></p>
            )}
            {project.year && (
              <p className="text-text-muted mb-2">Year: <span className="text-text">{project.year}</span></p>
            )}
            {project.planType && (
              <p className="text-text-muted mb-4">Plan Type: <span className="text-text">{project.planType}</span></p>
            )}

            <div className="prose prose-invert:prose-invert max-w-none">
              <h3 className="text-xl font-semibold mb-2">Description</h3>
              <p className="text-text-muted leading-relaxed">
                {project.description || project.scope || "No description provided."}
              </p>
            </div>

            <div className="mt-8 flex gap-3">
              <Link to="/projects" className="px-5 py-2 rounded-md border border-border hover:border-primary hover:text-primary transition-colors">
                Back to Projects
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
