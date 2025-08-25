import React, { useState } from "react";
import { Filter, Grid, List } from "lucide-react";
import CarCard from "./CarCard";
import BannerAd from "./BannerAd";
import { carsData } from "../data/carsData";

const NewCarsPage = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterBrand, setFilterBrand] = useState("all");
  const [sortBy, setSortBy] = useState("name");

  const newCars = carsData.filter((car) => car.status === "available");
  const brands = [...new Set(newCars.map((car) => car.brand))];

  const filteredCars = newCars
    .filter((car) => filterBrand === "all" || car.brand === filterBrand)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (
            parseFloat(a.price.replace(/[^0-9.-]+/g, "")) -
            parseFloat(b.price.replace(/[^0-9.-]+/g, ""))
          );
        case "price-high":
          return (
            parseFloat(b.price.replace(/[^0-9.-]+/g, "")) -
            parseFloat(a.price.replace(/[^0-9.-]+/g, ""))
          );
        case "rating":
          return b.rating - a.rating;
        default:
          return a.name.localeCompare(b.name);
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <BannerAd position="top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">New Cars</h1>
          <p className="text-lg text-gray-600">
            Explore the latest car models available for purchase
          </p>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-xl shadow-md p-4 sm:p-6 mb-8">
          <div className="space-y-4">
            {/* Filter Row */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center">
              <div className="flex items-center gap-2 text-gray-600">
                <Filter className="h-5 w-5" />
                <span className="text-sm font-medium">Filters</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 w-full sm:w-auto">
                <select
                  value={filterBrand}
                  onChange={(e) => setFilterBrand(e.target.value)}
                  className="w-full sm:w-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="all">All Brands</option>
                  {brands.map((brand) => (
                    <option key={brand} value={brand}>
                      {brand}
                    </option>
                  ))}
                </select>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full sm:w-auto border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>

            {/* Results and View Toggle Row */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 sm:gap-0 pt-2 border-t border-gray-100">
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-sm font-medium">
                  {filteredCars.length} cars found
                </span>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-gray-500 text-sm">View:</span>
                <div className="flex items-center border border-gray-300 rounded-md">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 transition-colors ${
                      viewMode === "grid"
                        ? "bg-blue-600 text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    aria-label="Grid view"
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 transition-colors ${
                      viewMode === "list"
                        ? "bg-blue-600 text-white"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <BannerAd position="middle" />

        {/* Cars Grid */}
        <div
          className={`grid gap-6 ${
            viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1"
          }`}
        >
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No cars found matching your criteria.
            </p>
          </div>
        )}
      </div>

      <BannerAd position="footer" />
    </div>
  );
};

export default NewCarsPage;
