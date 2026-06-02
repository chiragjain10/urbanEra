import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { db } from "../Firebase";
import { doc, getDoc } from "firebase/firestore";
import PopupForm from "../Component/PopupFrom";

export default function FloorPlanDetails() {
  const { id } = useParams();
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(true);

  const fallbackImage =
    "https://via.placeholder.com/600x400.png?text=Floor+Plan+Image";

  useEffect(() => {
    const fetchPlan = async () => {
      try {
        const docRef = doc(db, "floor_plans", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setPlan({ id: docSnap.id, ...docSnap.data() });
        } else {
          setPlan(null);
        }
      } catch (err) {
        console.error("Error fetching floor plan:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPlan();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="text-center py-20 bg-background text-text">
        <p className="text-text-muted">Loading floor plan details...</p>
      </div>
    );
  }

  if (!plan) {
    return (
      <div className="text-center py-20 bg-background text-text">
        <h2 className="text-xl font-semibold text-text">Plan not found</h2>
        <Link to="/floor-plans" className="text-primary underline mt-4 inline-block">
          Back to Floor Plans
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-text ">
      <section className="max-w-7xl mx-auto py-8 md:py-16 px-4 sm:px-6 font-sans ">
        {/* <Link to="/floor-plans" className="text-primary font-medium hover:underline mb-6 inline-block">
          ← Back to Floor Plans
        </Link> */}

        <div className="bg-surface border border-border/60 rounded-2xl shadow-lg overflow-hidden p-6 mt-12">
          {/* Main Content - Image and Details Side by Side */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Image Section */}
            <div className="lg:w-1/2">



              {/* Other Images next */}
              {plan.images && plan.images.length > 0 && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-primary mb-4">Other Views</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {plan.images.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`${plan.name}-view-${index}`}
                        className="w-full h-32 object-cover rounded-lg shadow-md cursor-pointer hover:opacity-90 transition-opacity"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Floor Plan image (optional) */}

              {plan.planImage && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-primary mb-4">Floor Plan</h3>
                  <img
                    src={plan.planImage}
                    alt="Floor Plan"
                    className="w-full h-auto object-contain rounded-lg shadow-md"
                  />
                </div>
              )}

              {/* Map first */}
              {plan.mapImage && (
                <div className="mt-0">
                  <h3 className="text-xl font-semibold text-primary mb-4">Map</h3>
                  <img
                    src={plan.mapImage}
                    alt="Map"
                    className="w-full h-auto object-contain rounded-lg shadow-md"
                  />
                </div>
              )}



              {/* Elevation image last */}
              {(plan.exteriorImage || plan.image || plan.imageUrl) && (
                <div className="mt-6">
                  <h3 className="text-xl font-semibold text-primary mb-4">Elevation</h3>
                  <img
                    src={plan.exteriorImage || plan.image || plan.imageUrl || fallbackImage}
                    alt={plan.name || "Elevation"}
                    className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow-md"
                  />
                </div>
              )}
            </div>

            {/* Details Section */}
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-bold text-text mb-4">{plan.name}</h2>
              <p className="text-text-muted mb-6 text-lg">{plan.description}</p>

              {/* Plan Specifications */}
              <div className="bg-surface border border-border/60 p-6 rounded-lg mb-6">
                <h3 className="text-xl font-semibold text-primary mb-4">Plan Specifications</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {plan.width && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Width</span>
                      <span className="font-semibold">{plan.width} ft</span>
                    </div>
                  )}

                  {plan.length && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Length</span>
                      <span className="font-semibold">{plan.length} ft</span>
                    </div>
                  )}

                  {plan.area && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Area</span>
                      <span className="font-semibold">{plan.area} sq ft</span>
                    </div>
                  )}

                  {plan.facing && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Facing</span>
                      <span className="font-semibold">{plan.facing}</span>
                    </div>
                  )}

                  {plan.buildingDesign && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Building Type</span>
                      <span className="font-semibold">{plan.buildingDesign}</span>
                    </div>
                  )}

                  {plan.noOfFloors && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">No. of Floors</span>
                      <span className="font-semibold">{plan.noOfFloors}</span>
                    </div>
                  )}

                  {plan.bedrooms && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Bedrooms</span>
                      <span className="font-semibold">{plan.bedrooms}</span>
                    </div>
                  )}

                  {plan.bathrooms && (
                    <div className="flex flex-col">
                      <span className="text-text-muted text-sm">Bathrooms</span>
                      <span className="font-semibold">{plan.bathrooms}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Features/Keywords */}
              {plan.keywords && plan.keywords.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-primary mb-4">Features</h3>
                  <div className="flex flex-wrap gap-2">
                    {plan.keywords.map((keyword, index) => (
                      <span
                        key={index}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium border border-primary/20"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Call to Action Button */}
              <div className="mt-8">
                <button
                  className="btn-primary text-white font-semibold py-3 px-8 rounded-full transition-transform duration-300 hover:scale-105"
                  onClick={() => {
                    const number = '918770112022';
                    const msg = encodeURIComponent(
                      `Hello, I'm interested in this plan: ${plan.name || 'Floor Plan'}. Please contact me.`
                    );
                    window.open(`https://wa.me/${number}?text=${msg}`, '_blank');
                  }}
                >
                  Inquire About This Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popup Form */}
      <PopupForm />
    </div>
  );
}