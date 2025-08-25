import React from 'react';
import { Car, Shield, Wrench, CreditCard, MapPin, Phone } from 'lucide-react';

interface BannerAdProps {
  position: 'top' | 'sidebar-left' | 'sidebar-right' | 'middle' | 'footer';
}

const BannerAd: React.FC<BannerAdProps> = ({ position }) => {
  const getAdStyles = () => {
    switch (position) {
      case 'top':
        return 'w-full h-40 bg-gradient-to-r from-blue-900 via-blue-800 to-blue-700'; // was h-24
      case 'sidebar-left':
      case 'sidebar-right':
        return 'w-full h-[32rem] bg-gradient-to-b from-red-800 to-red-600'; // was h-96
      case 'middle':
        return 'w-full h-48 bg-gradient-to-r from-green-800 to-green-600 my-8'; // was h-32
      case 'footer':
        return 'w-full h-40 bg-gradient-to-r from-purple-800 to-purple-600 mt-16'; // was h-28
      default:
        return 'w-full h-40 bg-gray-800'; // was h-24
    }
  };

  const getAdContent = () => {
    switch (position) {
      case 'top':
        return {
          icon: <Shield className="h-1 w-8" />,
          title: 'Bajaj Allianz Car Insurance',
          subtitle: 'Comprehensive coverage starting ₹2,094/year',
          cta: 'Get Quote Now',
          offer: 'Save up to 85% on premium'
        };
      case 'sidebar-left':
        return {
          icon: <CreditCard className="h-6 w-6" />,
          title: 'HDFC Bank Car Loan',
          subtitle: 'Interest rates starting from 8.50% p.a.',
          cta: 'Apply Online',
          offer: 'Instant approval in 10 minutes'
        };
      case 'sidebar-right':
        return {
          icon: <Wrench className="h-6 w-6" />,
          title: 'GoMechanic Services',
          subtitle: 'Doorstep car service & repair',
          cta: 'Book Now',
          offer: 'Flat 20% OFF on first service'
        };
      case 'middle':
        return {
          icon: <Car className="h-8 w-8" />,
          title: 'Sell Your Car with CarDekho',
          subtitle: 'Get best price guaranteed in 24 hours',
          cta: 'Get Instant Quote',
          offer: 'Free RC transfer & paperwork'
        };
      case 'footer':
        return {
          icon: <MapPin className="h-0 w-6" />,
          title: 'Find Nearest Dealer',
          subtitle: 'Locate authorized dealers near you',
          cta: 'Search Dealers',
          offer: 'Book test drive online'
        };
      default:
        return {
          icon: <Car className="h-6 w-6" />,
          title: 'Car Advertisement',
          subtitle: 'Your automotive solution',
          cta: 'Learn More',
          offer: 'Special offers available'
        };
    }
  };

  const content = getAdContent();

  return (
    <div className={`${getAdStyles()} rounded-lg flex items-center justify-center text-white relative overflow-hidden group cursor-pointer hover:scale-[1.02] transition-all duration-300 shadow-lg`}>
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      
      <div className="relative text-center z-10 px-4">
        <div className="flex items-center justify-center mb-2">
          {content.icon}
        </div>
        <h3 className="font-bold text-lg mb-1 leading-tight">{content.title}</h3>
        <p className="text-sm opacity-90 mb-1 leading-tight">{content.subtitle}</p>
        <p className="text-xs opacity-80 mb-3 font-medium">{content.offer}</p>
        <button className="bg-white text-gray-900 px-4 py-2 rounded-md text-sm font-semibold hover:bg-gray-100 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200">
          {content.cta}
        </button>
      </div>
      
      {/* Enhanced decorative elements */}
      <div className="absolute -right-8 -top-8 w-16 h-16 bg-white/10 rounded-full animate-pulse"></div>
      <div className="absolute -left-4 -bottom-4 w-8 h-8 bg-white/10 rounded-full animate-pulse delay-1000"></div>
      <div className="absolute right-4 bottom-4 w-4 h-4 bg-white/20 rounded-full animate-bounce delay-500"></div>
      
      {/* Animated background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-white/5 to-transparent transform rotate-45"></div>
      </div>
    </div>
  );
};

export default BannerAd;