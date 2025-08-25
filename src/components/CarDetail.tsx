import React from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Fuel,
  Calendar,
  Zap,
  Shield,
  Award,
  Users,
} from "lucide-react";
import { carsData } from "../data/carsData";
import BannerAd from "./BannerAd";

const CarDetail = () => {
  const { id } = useParams();
  const car = carsData.find((c) => c.id === id);

  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Car Not Found
          </h1>
          <Link to="/" className="text-blue-600 hover:text-blue-700">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <BannerAd position="top" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Car Header */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {car.name}
                  </h1>
                  <p className="text-lg text-gray-600">{car.brand}</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-blue-600 mb-1">
                    {car.price}
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      car.status === "available"
                        ? "bg-green-100 text-green-800"
                        : "bg-orange-100 text-orange-800"
                    }`}
                  >
                    {car.status === "available"
                      ? "Available Now"
                      : "Coming Soon"}
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-6 mb-6">
                <div className="flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 fill-current mr-1" />
                  <span className="font-medium">{car.rating} Rating</span>
                </div>
                <div className="flex items-center">
                  <Fuel className="h-5 w-5 text-gray-500 mr-1" />
                  <span>{car.fuelType}</span>
                </div>
                {car.launchDate && (
                  <div className="flex items-center">
                    <Calendar className="h-5 w-5 text-gray-500 mr-1" />
                    <span>Launch: {car.launchDate}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Car Image */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden mb-6">
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-80 object-cover"
              />
            </div>

            {/* Specifications */}
            <div className="bg-white rounded-xl shadow-md p-6 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Specifications
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {car.specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                  >
                    <span className="font-medium text-gray-700">
                      {spec.label}
                    </span>
                    <span className="font-semibold text-gray-900">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {car.keyFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center p-3 bg-blue-50 rounded-lg"
                  >
                    <Award className="h-5 w-5 text-blue-600 mr-3" />
                    <span className="font-medium text-gray-800">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Quick Stats
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Zap className="h-5 w-5 text-blue-600 mr-2" />
                    <span className="text-gray-700">Performance</span>
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: "85%" }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Shield className="h-5 w-5 text-green-600 mr-2" />
                    <span className="text-gray-700">Safety</span>
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-green-600 h-2 rounded-full"
                      style={{ width: "90%" }}
                    ></div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Users className="h-5 w-5 text-purple-600 mr-2" />
                    <span className="text-gray-700">Comfort</span>
                  </div>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-purple-600 h-2 rounded-full"
                      style={{ width: "80%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Interested?
              </h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                  {car.status === "available" ? "Get Price Quote" : "Notify Me"}
                </button>
                <button className="w-full border-2 border-gray-300 text-gray-700 py-3 px-4 rounded-lg hover:border-gray-400 transition-colors font-medium">
                  Compare Cars
                </button>
                <button className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium">
                  Book Test Drive
                </button>
              </div>
            </div>

            {/* Sidebar Ad */}
            <BannerAd position="sidebar-right" />
          </div>
        </div>
      </div>

      <BannerAd position="footer" />
    </div>
  );
};

export default CarDetail;
