import React, { useState } from "react";
import { Calendar, Bell, Filter } from "lucide-react";
import CarCard from "./CarCard";
import BannerAd from "./BannerAd";
import { carsData } from "../data/carsData";

const UpcomingCarsPage = () => {
  const [filterBrand, setFilterBrand] = useState("all");
  const [sortBy, setSortBy] = useState("date");

  const upcomingCars = carsData.filter((car) => car.status === "upcoming");
  const brands = [...new Set(upcomingCars.map((car) => car.brand))];

  const filteredCars = upcomingCars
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
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return (
            new Date(a.launchDate || "").getTime() -
            new Date(b.launchDate || "").getTime()
          );
      }
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <BannerAd position="top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Upcoming Cars
          </h1>
          <p className="text-lg text-gray-600">
            Get ready for the future of automobiles
          </p>
        </div>

        {/* Notification Banner */}
        <div className="bg-blue-600 text-white rounded-xl p-6 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Bell className="h-6 w-6 mr-3" />
              <div>
                <h3 className="text-lg font-semibold">Stay Updated!</h3>
                <p className="text-blue-100">
                  Get notified when your favorite upcoming cars are launched.
                </p>
              </div>
            </div>
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Set Alerts
            </button>
          </div>
        </div>

        {/* Filters */}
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
                  <option value="date">Launch Date</option>
                  <option value="name">Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Results Row */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <Calendar className="h-4 w-4 text-gray-500" />
              <span className="text-gray-600 text-sm font-medium">
                {filteredCars.length} upcoming cars
              </span>
            </div>
          </div>
        </div>

        <BannerAd position="middle" />

        {/* Cars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCars.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>

        {filteredCars.length === 0 && (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No upcoming cars found matching your criteria.
            </p>
          </div>
        )}
      </div>

      <BannerAd position="footer" />
    </div>
  );
};

export default UpcomingCarsPage;
