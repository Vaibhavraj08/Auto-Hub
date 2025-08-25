import React from "react";

import { Link } from "react-router-dom";

import { ArrowRight, Star, Calendar, Zap } from "lucide-react";

import CarCard from "./CarCard";

import BannerAd from "./BannerAd";

import { carsData } from "../data/carsData";



const HomePage = () => {

const newCars = carsData

 .filter((car) => car.status === "available")

 .slice(0, 6);

 const upcomingCars = carsData

 .filter((car) => car.status === "upcoming")

 .slice(0, 4);



 return (

 <div className="min-h-screen">

 {/* Top Banner Ad */}

 <BannerAd position="top" />



 <div className="max-w-7xl mx-auto mb-16">

 <div className="flex">

 {/* Left Sidebar Ad */}

 <div className="hidden xl:block w-48 flex-shrink-0">

 <div className="sticky top-20 pt-8">

 <BannerAd position="sidebar-left" />

 </div>

 </div>



 {/* Main Content */}

 <div className="flex-1 px-4 sm:px-6 lg:px-8">

 {/* Hero Section */}

 <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 rounded-2xl mt-8 overflow-hidden">

 <div className="absolute inset-0 bg-black/20"></div>

 <div className="relative px-8 py-16 sm:px-16 sm:py-24">

 <div className="max-w-2xl">

 <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">

 Find Your Perfect Car

 </h1>

 <p className="text-xl text-blue-100 mb-8 leading-relaxed">

 Discover the latest cars, compare prices, and find your

dream vehicle with comprehensive reviews and specifications.

 </p>

 <div className="flex flex-col sm:flex-row gap-4">

 <Link

 to="/new-cars"

 className="inline-flex items-center px-6 py-3 bg-white text-blue-900 font-semibold rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
> Explore New Cars<ArrowRight className="ml-2 h-5 w-5" />
 </Link>

 <Link

 to="/upcoming-cars"

 className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors border-2 border-blue-500" >View Upcoming Cars<Calendar className="ml-2 h-5 w-5" />

</Link>

</div>

 </div>

 </div>

 <div className="absolute -right-32 -bottom-16 opacity-10">

 <div className="w-96 h-96 rounded-full bg-white"></div>

 </div>

 </div>



 {/* Stats Section */}

 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">

 <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">

 <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">

 <Star className="h-6 w-6 text-blue-600" />

 </div>

 <h3 className="text-2xl font-bold text-gray-900 mb-2">500+</h3>

 <p className="text-gray-600">Car Models Available</p>

 </div>

 <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">

 <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">

 <Zap className="h-6 w-6 text-green-600" />
 </div>

 <h3 className="text-2xl font-bold text-gray-900 mb-2">50+</h3>

 <p className="text-gray-600">Upcoming Launches</p>

 </div>

 <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-shadow">

 <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">

 <Calendar className="h-6 w-6 text-purple-600" />

 </div>
 <h3 className="text-2xl font-bold text-gray-900 mb-2">Daily</h3>

 <p className="text-gray-600">Updates & Reviews</p>

 </div>

 </div>



 {/* Middle Banner Ad */}

<BannerAd position="middle" />



 {/* New Cars Section */}

 <section className="my-16">

 <div className="flex items-center justify-between mb-8">

 <h2 className="text-3xl font-bold text-gray-900">

 Latest New Cars

 </h2>

 <Link

 to="/new-cars"

 className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"

 >

 View All New Cars

 <ArrowRight className="ml-1 h-4 w-4" />

 </Link>

 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

 {newCars.map((car) => (

 <CarCard key={car.id} car={car} />

 ))}

 </div>

</section>



 {/* Upcoming Cars Section */}

 <section className="my-16">

 <div className="flex items-center justify-between mb-8">

 <h2 className="text-3xl font-bold text-gray-900">

 Upcoming Launches

</h2>

 <Link

 to="/upcoming-cars"

 className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"

 >

 View All Upcoming Cars

 <ArrowRight className="ml-1 h-4 w-4" />

 </Link>

 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">

 {upcomingCars.map((car) => (

 <CarCard key={car.id} car={car} />

 ))}

 </div>

 </section>

 </div>



 {/* Right Sidebar Ad */}

 <div className="hidden xl:block w-48 flex-shrink-0">

 <div className="sticky top-20 pt-8">

 <BannerAd position="sidebar-right" />

 </div>

 </div>

 </div>

 </div>



 {/* Remove footer banner ad since we now have a proper footer */}

 </div>

 );

};



export default HomePage;

