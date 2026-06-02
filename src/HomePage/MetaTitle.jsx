import React from "react";
import { Helmet } from "react-helmet-async";

const MetaTitle = () => {
  return (
    <Helmet>
      {/* Title */}
      <title>Home Design | 3D Exterior & Interior Designers in Indore</title>

      {/* Meta Description */}
      <meta
        name="description"
        content="Best home and office interior designers in Indore. Get modern 3D exterior & interior design solutions for your dream home and workspace."
      />

      {/* Keywords (optional but useful for SEO) */}
      <meta
        name="keywords"
        content="Home design, 3D interior design, exterior design, Indore designers, office interiors"
      />

      {/* Open Graph (for social media sharing) */}
      <meta property="og:title" content="Home Design | 3D Exterior & Interior Designers in Indore" />
      <meta
        property="og:description"
        content="Transform your home and office with premium 3D design solutions in Indore."
      />
      <meta property="og:type" content="website" />
    </Helmet>
  );
};

export default MetaTitle;
