import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Fuel, Calendar, ArrowRight } from 'lucide-react';

interface Car {
  id: string;
  name: string;
  brand: string;
  price: string;
  image: string;
  rating: number;
  fuelType: string;
  status: 'available' | 'upcoming';
  launchDate?: string;
  keyFeatures: string[];
}

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  return (
    <div className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden">
      <div className="relative">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
            car.status === 'available' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-orange-100 text-orange-800'
          }`}>
            {car.status === 'available' ? 'Available' : 'Upcoming'}
          </span>
        </div>
        {car.status === 'upcoming' && car.launchDate && (
          <div className="absolute bottom-4 left-4">
            <div className="bg-black/70 text-white px-2 py-1 rounded-md flex items-center text-xs">
              <Calendar className="h-3 w-3 mr-1" />
              {car.launchDate}
            </div>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="mb-3">
          <h3 className="text-lg font-bold text-gray-900 mb-1">{car.name}</h3>
          <p className="text-sm text-gray-600">{car.brand}</p>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
            <span className="ml-1 text-sm font-medium text-gray-700">{car.rating}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Fuel className="h-4 w-4 mr-1" />
            {car.fuelType}
          </div>
        </div>

        <div className="mb-4">
          <p className="text-2xl font-bold text-blue-600">{car.price}</p>
        </div>

        <div className="mb-4">
          <div className="flex flex-wrap gap-1">
            {car.keyFeatures.slice(0, 2).map((feature, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-gray-100 text-gray-700 rounded-md text-xs"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <Link
          to={`/car/${car.id}`}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center font-medium"
        >
          View Details
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </div>
    </div>
  );
};

export default CarCard;