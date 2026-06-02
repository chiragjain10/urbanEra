import React, { useEffect, useState } from "react";
import { FaUsers, FaLightbulb, FaHeart, FaUser } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

export default function AboutUs() {
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  // Fetch team members from Firestore
  useEffect(() => {
    const fetchTeam = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, 'team'), orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);
        const members = [];
        querySnapshot.forEach((doc) => {
          members.push({ id: doc.id, ...doc.data() });
        });
        setTeam(members);
        setError(null);
      } catch (err) {
        console.error("Error fetching team members:", err);
        setError("Failed to load team members. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const next = () => setIndex((p) => (p + 1) % Math.max(1, team.length));
  const prev = () => setIndex((p) => (p - 1 + Math.max(1, team.length)) % Math.max(1, team.length));

  useEffect(() => {
    if (!autoPlay || team.length <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [autoPlay, index, team.length]);

  return (
    <>
      <div className="hidden">
        {/* Meta Title for SEO */}
        <title>About Us – House & Interior Designers in Madhya Pradesh</title>
      </div>

      <section
        id="about-us"
        className="bg-background py-20 px-6 font-sans overflow-hidden transition-colors duration-300"
      >
        <div className="max-w-7xl mx-auto mt-6">
          {/* Header Section */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 heading-underline">
              Our <span className="text-text">Story</span>
            </h2>
            <p className="text-text-muted text-lg max-w-3xl mx-auto">
              We're more than just designers; we're creators of beautiful,
              functional, and soulful spaces.
            </p>
          </div>
          <hr className="my-10 border-t-2 border-border" />

          {/* Company Introduction */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src="/images/Gemini_Generated_Image_863jli863jli863j.png"
                alt="Our Story"
                className="w-full h-auto rounded-3xl shadow-xl object-cover"
                onError={(e) => {
                  e.target.src =
                    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAwIiBoZWlnaHQ9IjQwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWRkZ2g9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0iI2YyZjRmOCIvPjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwsc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZmlsbD0iIzM0NTA5RiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+T3VyIFN0b3J5IEltYWdlPC90ZXh0Pjwvc3ZnPg==";
                }}
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-primary mb-4">
                Creating Spaces, Building Dreams
              </h3>
              <p className="text-text-muted text-base leading-relaxed mb-4">
                Founded in Indore, we have grown to become a leading design firm
                serving the regions of{" "}
                <strong>Indore, Ratlam, and Ujjain ( All India) </strong>. Our journey began
                with a simple idea: to make high-quality, personalized design
                accessible to everyone. We believe that a well-designed space
                can transform lives.
              </p>
              <p className="text-text-muted text-base leading-relaxed">
                Over the years, our passion for creating beautiful homes,
                offices, and commercial spaces has earned us a reputation for
                excellence, innovation, and unwavering client satisfaction.
              </p>
            </div>
          </div>

          {/* Mission & Vision Section */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-text mb-8 heading-underline">
              Our <span className="text-primary">Mission & Vision</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-surface p-8 rounded-2xl shadow-lg">
                <FaLightbulb className="text-4xl text-amber-500 dark:text-amber-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Our Vision
                </h4>
                <p className="text-sm text-text-muted">
                  To be the most trusted and innovative interior design partner,
                  transforming every space into a masterpiece of art and
                  functionality.
                </p>
              </div>
              <div className="bg-surface p-8 rounded-2xl shadow-lg">
                <FaUsers className="text-4xl text-primary dark:text-accent mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Our Mission
                </h4>
                <p className="text-sm text-text-muted">
                  To provide exceptional design solutions by blending creativity,
                  technology, and a deep understanding of our clients' needs.
                </p>
              </div>
              <div className="bg-surface p-8 rounded-2xl shadow-lg">
                <FaHeart className="text-4xl text-rose-500 dark:text-rose-400 mx-auto mb-4" />
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Our Values
                </h4>
                <p className="text-sm text-text-muted">
                  Integrity, innovation, and a commitment to excellence are at
                  the core of everything we do.
                </p>
              </div>
            </div>
          </div>
          {/* Team Section (Grid) */}
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-primary mb-8 heading-underline">
              Meet Our <span className="text-text">Team</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
              {team.map((member, i) => (
                <div
                  key={i}
                  className="bg-surface p-6 rounded-2xl shadow-lg text-center hover:shadow-xl transition"
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 mx-auto rounded-full object-cover mb-4"
                    onError={(e) => {
                      e.target.src =
                        "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTI4IiBoZWlnaHQ9IjEyOCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjRjJGNEU4Ii8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZmlsbD0iIzM0NTA5RiIgdGV4dC1hbmNob3I9Im1pZGRsZSI+VGVhbTwvdGV4dD48L3N2Zz4=";
                    }}
                  />
                  <h4 className="text-lg font-semibold text-primary">{member.name}</h4>
                  <p className="text-sm text-text-muted">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </>
  );
}