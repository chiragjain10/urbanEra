import React, { useEffect, useState } from "react";
import { db } from "../Firebase";
import { collection, getDocs } from "firebase/firestore";
import { Link } from "react-router-dom";

export default function FloorPlans() {
  const [selectedCategory, setSelectedCategory] = useState("");
  const [floorPlans, setFloorPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([]);
  const [visiblePlans, setVisiblePlans] = useState(6);

  const [filters, setFilters] = useState({
    width: "",
    length: "",
    area: "",
    facing: "",
    buildingDesign: "",
    noOfFloors: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, "floor_plans"));
        const plans = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setFloorPlans(plans);

        const uniqueCategories = [
          ...new Set(plans.map((plan) => plan.planType).filter(Boolean).sort()),
        ];
        setCategories(uniqueCategories);
      } catch (err) {
        console.error("Error fetching floorPlans:", err);
        setError("Failed to load floor plans. Please try again.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
    setVisiblePlans(6);
  };

  const clearFilters = () => {
    setFilters({
      width: "",
      length: "",
      area: "",
      facing: "",
      buildingDesign: "",
      noOfFloors: "",
    });
  };

  const loadMorePlans = () => setVisiblePlans((prev) => prev + 6);

  const applyFilters = () => {
    setVisiblePlans(6);
  };

  const parseNum = (val) => {
    if (val === undefined || val === null) return null;
    const n = parseFloat(String(val).replace(/[^0-9.]/g, ""));
    return Number.isNaN(n) ? null : n;
  };

  const approxMatch = (planVal, filterVal) => {
    const pv = parseNum(planVal);
    const fv = parseNum(filterVal);
    if (fv === null) return true;
    if (pv === null) return false;
    const tol = Math.max(2, fv * 0.1);
    return Math.abs(pv - fv) <= tol;
  };

  const textIncludes = (planVal, filterVal) => {
    if (!filterVal) return true;
    if (!planVal) return false;
    return String(planVal).toLowerCase().includes(String(filterVal).toLowerCase());
  };

  const filteredPlans = floorPlans.filter((plan) => {
    const categoryMatch =
      !selectedCategory || (plan.planType && plan.planType === selectedCategory);

    const widthMatch = approxMatch(plan.width, filters.width);
    const lengthMatch = approxMatch(plan.length, filters.length);

    const areaNumericFilter = parseNum(filters.area);
    const areaMatch =
      areaNumericFilter !== null
        ? approxMatch(plan.area, filters.area)
        : textIncludes(plan.area, filters.area);

    const facingMatch = textIncludes(plan.facing, filters.facing);
    const buildingDesignMatch = textIncludes(plan.buildingDesign, filters.buildingDesign);

    let noOfFloorsMatch = true;
    if (filters.noOfFloors) {
      if (String(filters.noOfFloors).endsWith("+")) {
        const base = parseNum(filters.noOfFloors);
        const pv = parseNum(plan.noOfFloors);
        noOfFloorsMatch = pv !== null && base !== null ? pv >= base : false;
      } else {
        const pv = parseNum(plan.noOfFloors);
        const fv = parseNum(filters.noOfFloors);
        noOfFloorsMatch = pv !== null && fv !== null ? Math.abs(pv - fv) <= 1 : false;
      }
    }

    return (
      categoryMatch &&
      widthMatch &&
      lengthMatch &&
      areaMatch &&
      facingMatch &&
      buildingDesignMatch &&
      noOfFloorsMatch
    );
  });

  // If filters produce no results, fall back to default (unfiltered) list
  const hasActiveFilters =
    Boolean(selectedCategory) ||
    Object.values(filters).some((v) => String(v || "").trim() !== "");

  const effectivePlans =
    hasActiveFilters && filteredPlans.length === 0 ? floorPlans : filteredPlans;

  const plansToShow = effectivePlans.slice(0, visiblePlans);
  const fallbackImage = "https://via.placeholder.com/400x300.png?text=Exterior+Image";

  return (
    <section
      id="floor-plans"
      className="py-20 px-6 font-sans min-h-screen bg-background text-text transition-colors duration-300"
    >
      {/* Heading */}
      <div className="max-w-7xl mx-auto text-center mb-12 mt-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 heading-underline">
          Magnificent <span className="text-primary">Floor Plans</span>
        </h2>
        <p className="text-lg max-w-2xl mx-auto text-text-muted">
          Explore our extensive gallery of 2D and 3D floor plans, meticulously designed for every need.
        </p>
      </div>
      <hr className="my-10 border-t-2 border-border" />

      {/* Category Buttons */}
      {/* <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setVisiblePlans(6);
            }}
            className={`btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5 ${selectedCategory === category
              ? "bg-primary text-white border-primary shadow-lg"
              : "bg-surface text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5"
              }`}
          >
            {category}
          </button>
        ))} */}
      {/* </div> */}

      {/* Filter Section */}
      <div className="max-w-7xl mx-auto mb-10 p-6 rounded-xl shadow-md bg-surface border border-border/50">
        <h3 className="text-xl font-semibold mb-4 text-text">Filter Plans</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {/* Width */}
          <div>
            <label className="block text-sm font-medium mb-1 text-text">Width</label>
            <input
              type="text"
              name="width"
              value={filters.width}
              onChange={handleFilterChange}
              placeholder="e.g., 30"
              className="w-full p-3 rounded-xl border border-border 
              bg-gradient-to-r from-black/40 to-black/20 text-white 
              focus:ring-2 focus:ring-primary focus:border-primary
              focus:outline-none appearance-none
              transition-all duration-300 ease-in-out
              hover:from-black/60 hover:to-black/30
              cursor-pointer shadow-md"
            />
          </div>
          {/* Length */}
          <div>
            <label className="block text-sm font-medium mb-1 text-text">Length</label>
            <input
              type="text"
              name="length"
              value={filters.length}
              onChange={handleFilterChange}
              placeholder="e.g., 40"
              className="w-full p-3 rounded-xl border border-border 
              bg-gradient-to-r from-black/40 to-black/20 text-white 
              focus:ring-2 focus:ring-primary focus:border-primary
              focus:outline-none appearance-none
              transition-all duration-300 ease-in-out
              hover:from-black/60 hover:to-black/30
              cursor-pointer shadow-md"
            />
          </div>
          {/* Area */}
          <div>
            <label className="block text-sm font-medium mb-1 text-text">Area</label>
            <input
              type="text"
              name="area"
              value={filters.area}
              onChange={handleFilterChange}
              placeholder="e.g., 1200 sq ft"
              className="w-full p-3 rounded-xl border border-border 
              bg-gradient-to-r from-black/40 to-black/20 text-white 
              focus:ring-2 focus:ring-primary focus:border-primary
              focus:outline-none appearance-none
              transition-all duration-300 ease-in-out
              hover:from-black/60 hover:to-black/30
              cursor-pointer shadow-md"
            />
          </div>
          {/* Facing */}
          <div>
            <label className="block text-sm font-medium mb-2 text-text tracking-wide">
              Facing
            </label>
            <select
              name="facing"
              value={filters.facing}
              onChange={handleFilterChange}
              className="w-full p-3 rounded-xl border border-border 
               bg-gradient-to-r from-black/40 to-black/20 text-white 
               focus:ring-2 focus:ring-primary focus:border-primary
               focus:outline-none appearance-none
               transition-all duration-300 ease-in-out
               hover:from-black/60 hover:to-black/30
               cursor-pointer shadow-md"
            >
              <option value="" className="bg-black text-white">Any</option>
              <option value="North" className="bg-black text-white">North</option>
              <option value="South" className="bg-black text-white">South</option>
              <option value="East" className="bg-black text-white">East</option>
              <option value="West" className="bg-black text-white">West</option>
            </select>
          </div>

          {/* Building Design */}
          {/* <div>
            <label className="block text-sm font-medium mb-1 text-text">Building Design</label>
            <input
              type="text"
              name="buildingDesign"
              value={filters.buildingDesign}
              onChange={handleFilterChange}
              placeholder="e.g., Duplex, Modern"
              className="w-full p-2 rounded-lg border border-border bg-black/20 text-gray-white "
            />
          </div> */}
          {/* No. of Floors */}
          <div>
            <label className="block text-sm font-medium mb-1 text-text">
              No. of Floors
            </label>
            <select
              name="noOfFloors"
              value={filters.noOfFloors}
              onChange={handleFilterChange}
              className="w-full p-3 rounded-xl border border-border 
               bg-black/30 text-white 
               focus:ring-2 focus:ring-primary focus:border-primary
               focus:outline-none appearance-none
               transition duration-300 ease-in-out
               hover:bg-black/40 cursor-pointer"
            >
              <option value="" className="bg-black text-white">Any</option>
              <option value="1" className="bg-black text-white">1</option>
              <option value="2" className="bg-black text-white">2</option>
              <option value="3" className="bg-black text-white">3</option>
              <option value="4" className="bg-black text-white">4</option>
              <option value="5+" className="bg-black text-white">5+</option>
            </select>
          </div>


        </div>
        <div className="mt-4 flex items-center justify-between">
          <button
            onClick={applyFilters}
            className="btn-primary text-text border-border shadow-md hover:shadow-lg hover:bg-primary/5"
          >
            Apply Filters
          </button>
          <button
            onClick={clearFilters}
            className="bg-red-700 px-4 py-3 rounded-xl text-text border-border shadow-md hover:shadow-lg hover:bg-red-600"
          >
            Clear Filters
          </button>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="text-center py-10">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="mt-4 text-text-muted">Loading floor plans...</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="text-center py-10 bg-red-100 dark:bg-red-900/30 rounded-xl max-w-2xl mx-auto">
          <p className="text-red-600 dark:text-red-400">{error}</p>
        </div>
      )}

      {/* Floor Plan Grid */}
      {!loading && plansToShow.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {plansToShow.map((plan) => (
              <Link
                key={plan.id}
                to={`/floorPlansdetails/${plan.id}`}
                className="block h-full transition-all duration-300 hover:scale-[1.02] group"
              >
                <div className="rounded-2xl overflow-hidden h-full flex flex-col shadow-lg hover:shadow-xl transition-all duration-300 bg-surface border border-border group-hover:border-primary">
                  {/* Image */}
                  <div className="w-full h-72 overflow-hidden relative">
                    <img
                      src={(Array.isArray(plan.images) ? plan.images[0] : plan.images) || plan.planImage || plan.imageUrl || plan.exteriorImage || plan.image || fallbackImage}
                      alt={plan.name || "Floor Plan"}
                      className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                      onError={(e) => { e.currentTarget.src = fallbackImage; }}
                    />
                    <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                      {plan.planType || "Plan"}
                    </div>
                    <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  </div>

                  {/* Details */}
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-semibold text-xl mb-3 line-clamp-1">
                      {plan.name || "Floor Plan"}
                    </h3>
                    {plan.area && (
                      <p className="text-md mb-2 text-primary font-medium">Area: {plan.area}</p>
                    )}
                    <div className="flex justify-between text-sm text-text-muted mb-4">
                      {plan.width && plan.length && (
                        <span>
                          Dimensions: {plan.width} x {plan.length}
                        </span>
                      )}
                      {plan.noOfFloors && <span>Floors: {plan.noOfFloors}</span>}
                    </div>
                    <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
                      <span className="text-primary font-medium text-sm flex items-center">
                        View Details{" "}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="h-4 w-4 ml-1 transition-transform duration-300 group-hover:translate-x-1"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M14 5l7 7m0 0l-7 7m7-7H3"
                          />
                        </svg>
                      </span>
                      {plan.buildingDesign && (
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded border border-primary/20">
                          {plan.buildingDesign}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* View More */}
          {visiblePlans < effectivePlans.length && (
            <div className="text-center mt-12">
              <button
                onClick={loadMorePlans}
                className="px-8 py-3.5 rounded-full font-medium shadow-md transition-all duration-300 btn-primary text-white hover:scale-105"
              >
                View More Plans
              </button>
            </div>
          )}
        </>
      ) : (
        !loading && (
          <div className="text-center py-10 rounded-xl max-w-2xl mx-auto border bg-surface border-border">
            <h3 className="text-lg font-semibold">No plans found.</h3>
            <p className="mt-2 text-text-muted">Try clearing filters or pick another category.</p>
            <button
              onClick={clearFilters}
              className="mt-4 px-4 py-2 rounded-lg bg-primary/10 text-primary font-medium hover:bg-primary/20 transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )
      )}
    </section>
  );
}
