export interface Car {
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
  specifications: Array<{
    label: string;
    value: string;
  }>;
}

export const carsData: Car[] = [
  // Available Cars
  {
    id: '1',
    name: 'City Hybrid',
    brand: 'Honda',
    price: '₹12.50 - 16.50 Lakh',
    image: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.5,
    fuelType: 'Hybrid',
    status: 'available',
    keyFeatures: ['CVT Automatic', 'Honda SENSING', 'Hybrid Engine', 'Premium Interior'],
    specifications: [
      { label: 'Engine', value: '1.5L i-VTEC + Electric' },
      { label: 'Power', value: '126 PS' },
      { label: 'Mileage', value: '27.3 km/l' },
      { label: 'Transmission', value: 'CVT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '519 Litres' }
    ]
  },
  {
    id: '2',
    name: 'Seltos',
    brand: 'Kia',
    price: '₹10.90 - 20.35 Lakh',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['Connected Car Tech', 'Sunroof', 'LED Headlamps', 'Premium Audio'],
    specifications: [
      { label: 'Engine', value: '1.5L Petrol / 1.5L Diesel' },
      { label: 'Power', value: '115-140 PS' },
      { label: 'Mileage', value: '16.8-20.7 km/l' },
      { label: 'Transmission', value: 'Manual/Automatic' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '190mm' }
    ]
  },
  {
    id: '3',
    name: 'XUV700',
    brand: 'Mahindra',
    price: '₹13.18 - 26.04 Lakh',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.6,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['AdrenoX Infotainment', 'ADAS Level 2', 'Sky Roof', '7-Seater'],
    specifications: [
      { label: 'Engine', value: '2.0L mStallion / 2.2L mHawk' },
      { label: 'Power', value: '200-450 PS' },
      { label: 'Mileage', value: '13-16 km/l' },
      { label: 'Transmission', value: '6MT/6AT' },
      { label: 'Seating', value: '5/7 Seater' },
      { label: 'Boot Space', value: '359 Litres' }
    ]
  },
  {
    id: '4',
    name: 'Nexon EV Max',
    brand: 'Tata',
    price: '₹17.74 - 19.24 Lakh',
    image: 'https://images.pexels.com/photos/193999/pexels-photo-193999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Electric',
    status: 'available',
    keyFeatures: ['40.5kWh Battery', 'Fast Charging', 'Connected Car', 'Premium Interior'],
    specifications: [
      { label: 'Motor', value: 'Permanent Magnet Synchronous' },
      { label: 'Power', value: '143 PS' },
      { label: 'Range', value: '453 km' },
      { label: 'Battery', value: '40.5 kWh' },
      { label: 'Charging', value: '0-80% in 56 min' },
      { label: 'Top Speed', value: '120 km/h' }
    ]
  },
  {
    id: '5',
    name: 'Verna',
    brand: 'Hyundai',
    price: '₹11.00 - 17.42 Lakh',
    image: 'https://images.pexels.com/photos/1104011/pexels-photo-1104011.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    fuelType: 'Petrol',
    status: 'available',
    keyFeatures: ['Panoramic Sunroof', 'Wireless Charging', 'BOSE Audio', 'Ventilated Seats'],
    specifications: [
      { label: 'Engine', value: '1.5L Petrol' },
      { label: 'Power', value: '115 PS' },
      { label: 'Mileage', value: '18.45-20.6 km/l' },
      { label: 'Transmission', value: '6MT/CVT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '528 Litres' }
    ]
  },
  {
    id: '6',
    name: 'Baleno',
    brand: 'Maruti Suzuki',
    price: '₹6.61 - 9.88 Lakh',
    image: 'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.1,
    fuelType: 'Petrol/CNG',
    status: 'available',
    keyFeatures: ['SmartPlay Pro+', 'Cruise Control', 'LED Projector Headlamps', 'UV Cut Glass'],
    specifications: [
      { label: 'Engine', value: '1.2L DualJet' },
      { label: 'Power', value: '90 PS' },
      { label: 'Mileage', value: '22.35-30.61 km/l' },
      { label: 'Transmission', value: '5MT/CVT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '339 Litres' }
    ]
  },
  {
    id: '7',
    name: 'Creta',
    brand: 'Hyundai',
    price: '₹11.00 - 20.15 Lakh',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['BlueLink Connected', 'Panoramic Sunroof', 'Wireless Charging', 'BOSE Premium Audio'],
    specifications: [
      { label: 'Engine', value: '1.5L Petrol / 1.5L Diesel' },
      { label: 'Power', value: '115-140 PS' },
      { label: 'Mileage', value: '17.4-21.4 km/l' },
      { label: 'Transmission', value: '6MT/CVT/6AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '190mm' }
    ]
  },
  {
    id: '8',
    name: 'Harrier',
    brand: 'Tata',
    price: '₹15.49 - 26.44 Lakh',
    image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    fuelType: 'Diesel',
    status: 'available',
    keyFeatures: ['OMEGA Architecture', 'JBL Audio', 'Panoramic Sunroof', 'ADAS'],
    specifications: [
      { label: 'Engine', value: '2.0L Kryotec Diesel' },
      { label: 'Power', value: '170 PS' },
      { label: 'Mileage', value: '14.6-16.8 km/l' },
      { label: 'Transmission', value: '6MT/6AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '425 Litres' }
    ]
  },
  {
    id: '9',
    name: 'Compass',
    brand: 'Jeep',
    price: '₹18.99 - 31.99 Lakh',
    image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['4x4 Capability', 'Uconnect Infotainment', 'Premium Interior', 'Off-road Ready'],
    specifications: [
      { label: 'Engine', value: '1.4L Turbo Petrol / 2.0L Diesel' },
      { label: 'Power', value: '163-173 PS' },
      { label: 'Mileage', value: '14.1-17.1 km/l' },
      { label: 'Transmission', value: '6MT/7DCT/9AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '205mm' }
    ]
  },
  {
    id: '10',
    name: 'Fortuner',
    brand: 'Toyota',
    price: '₹33.43 - 51.44 Lakh',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.5,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['4WD System', 'Premium Interior', 'Toyota Safety Sense', '7-Seater'],
    specifications: [
      { label: 'Engine', value: '2.7L Petrol / 2.8L Diesel' },
      { label: 'Power', value: '166-204 PS' },
      { label: 'Mileage', value: '10.0-14.2 km/l' },
      { label: 'Transmission', value: '5MT/6AT' },
      { label: 'Seating', value: '7/8 Seater' },
      { label: 'Ground Clearance', value: '225mm' }
    ]
  },
  {
    id: '11',
    name: 'Swift',
    brand: 'Maruti Suzuki',
    price: '₹5.85 - 8.67 Lakh',
    image: 'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Petrol/CNG',
    status: 'available',
    keyFeatures: ['SmartPlay Studio', 'Auto AC', 'Keyless Entry', 'Dual Airbags'],
    specifications: [
      { label: 'Engine', value: '1.2L DualJet' },
      { label: 'Power', value: '90 PS' },
      { label: 'Mileage', value: '23.20-32.85 km/l' },
      { label: 'Transmission', value: '5MT/AMT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '268 Litres' }
    ]
  },
  {
    id: '12',
    name: 'Innova Crysta',
    brand: 'Toyota',
    price: '₹19.99 - 26.55 Lakh',
    image: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.6,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['Premium MPV', 'Captain Seats', 'Touchscreen Infotainment', 'Dual AC'],
    specifications: [
      { label: 'Engine', value: '2.7L Petrol / 2.4L Diesel' },
      { label: 'Power', value: '166-150 PS' },
      { label: 'Mileage', value: '11.25-15.6 km/l' },
      { label: 'Transmission', value: '5MT/6AT' },
      { label: 'Seating', value: '7/8 Seater' },
      { label: 'Boot Space', value: '300 Litres' }
    ]
  },
  {
    id: '13',
    name: 'Scorpio-N',
    brand: 'Mahindra',
    price: '₹13.60 - 24.54 Lakh',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['4XPLOR 4WD', 'AdrenoX Connect', 'Sony 3D Audio', 'Terrain Modes'],
    specifications: [
      { label: 'Engine', value: '2.0L mStallion / 2.2L mHawk' },
      { label: 'Power', value: '203-175 PS' },
      { label: 'Mileage', value: '12.2-15.8 km/l' },
      { label: 'Transmission', value: '6MT/6AT' },
      { label: 'Seating', value: '6/7 Seater' },
      { label: 'Ground Clearance', value: '208mm' }
    ]
  },
  {
    id: '14',
    name: 'Venue',
    brand: 'Hyundai',
    price: '₹7.94 - 13.48 Lakh',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.1,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['BlueLink Connected', 'Sunroof', 'Wireless Charging', 'Voice Recognition'],
    specifications: [
      { label: 'Engine', value: '1.2L Petrol / 1.0L Turbo / 1.5L Diesel' },
      { label: 'Power', value: '83-120 PS' },
      { label: 'Mileage', value: '17.52-23.7 km/l' },
      { label: 'Transmission', value: '5MT/6MT/7DCT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '195mm' }
    ]
  },
  {
    id: '15',
    name: 'Brezza',
    brand: 'Maruti Suzuki',
    price: '₹8.34 - 14.14 Lakh',
    image: 'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.0,
    fuelType: 'Petrol/CNG',
    status: 'available',
    keyFeatures: ['SmartPlay Pro+', 'Sunroof', 'Cruise Control', '6 Airbags'],
    specifications: [
      { label: 'Engine', value: '1.5L K15C' },
      { label: 'Power', value: '105 PS' },
      { label: 'Mileage', value: '17.38-25.51 km/l' },
      { label: 'Transmission', value: '5MT/6AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '328 Litres' }
    ]
  },
  {
    id: '16',
    name: 'Sonet',
    brand: 'Kia',
    price: '₹7.79 - 15.77 Lakh',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['UVO Connect', 'Sunroof', 'Ventilated Seats', 'BOSE Audio'],
    specifications: [
      { label: 'Engine', value: '1.2L Petrol / 1.0L Turbo / 1.5L Diesel' },
      { label: 'Power', value: '83-120 PS' },
      { label: 'Mileage', value: '18.4-24.1 km/l' },
      { label: 'Transmission', value: '5MT/6MT/7DCT/6AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '205mm' }
    ]
  },
  {
    id: '17',
    name: 'Thar',
    brand: 'Mahindra',
    price: '₹13.59 - 16.78 Lakh',
    image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['4x4 Capability', 'Convertible Top', 'Adventure Ready', 'Touchscreen'],
    specifications: [
      { label: 'Engine', value: '2.0L mStallion / 2.2L mHawk' },
      { label: 'Power', value: '150-130 PS' },
      { label: 'Mileage', value: '12.78-15.2 km/l' },
      { label: 'Transmission', value: '6MT/6AT' },
      { label: 'Seating', value: '4 Seater' },
      { label: 'Ground Clearance', value: '226mm' }
    ]
  },
  {
    id: '18',
    name: 'Altroz',
    brand: 'Tata',
    price: '₹6.60 - 10.74 Lakh',
    image: 'https://images.pexels.com/photos/193999/pexels-photo-193999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.1,
    fuelType: 'Petrol/Diesel',
    status: 'available',
    keyFeatures: ['5-Star Safety', 'Harman Audio', 'Ambient Lighting', 'Digital Cluster'],
    specifications: [
      { label: 'Engine', value: '1.2L Petrol / 1.5L Diesel' },
      { label: 'Power', value: '86-90 PS' },
      { label: 'Mileage', value: '19.33-25.11 km/l' },
      { label: 'Transmission', value: '5MT/6MT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '345 Litres' }
    ]
  },
  {
    id: '19',
    name: 'Ertiga',
    brand: 'Maruti Suzuki',
    price: '₹8.64 - 13.03 Lakh',
    image: 'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Petrol/CNG',
    status: 'available',
    keyFeatures: ['7-Seater MPV', 'SmartPlay Studio', 'Captain Seats', 'Dual AC'],
    specifications: [
      { label: 'Engine', value: '1.5L K15B' },
      { label: 'Power', value: '105 PS' },
      { label: 'Mileage', value: '17.99-26.11 km/l' },
      { label: 'Transmission', value: '5MT/6AT' },
      { label: 'Seating', value: '7 Seater' },
      { label: 'Boot Space', value: '209 Litres' }
    ]
  },
  {
    id: '20',
    name: 'Tigor EV',
    brand: 'Tata',
    price: '₹12.49 - 13.75 Lakh',
    image: 'https://images.pexels.com/photos/193999/pexels-photo-193999.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.0,
    fuelType: 'Electric',
    status: 'available',
    keyFeatures: ['26kWh Battery', 'Fast Charging', 'Connected Car', 'Ziptron Technology'],
    specifications: [
      { label: 'Motor', value: 'Permanent Magnet Synchronous' },
      { label: 'Power', value: '75 PS' },
      { label: 'Range', value: '315 km' },
      { label: 'Battery', value: '26 kWh' },
      { label: 'Charging', value: '0-80% in 65 min' },
      { label: 'Top Speed', value: '120 km/h' }
    ]
  },

  // Upcoming Cars
  {
    id: '21',
    name: 'Punch EV',
    brand: 'Tata',
    price: '₹12.00 - 16.00 Lakh*',
    image: 'https://images.pexels.com/photos/35619/capri-ford-oldtimer-automotive.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.0,
    fuelType: 'Electric',
    status: 'upcoming',
    launchDate: 'March 2024',
    keyFeatures: ['30kWh Battery', 'Fast Charging', 'SUV Design', 'Connected Features'],
    specifications: [
      { label: 'Motor', value: 'Electric Motor' },
      { label: 'Power', value: '120 PS (Expected)' },
      { label: 'Range', value: '300+ km (Expected)' },
      { label: 'Battery', value: '30 kWh (Expected)' },
      { label: 'Charging', value: 'DC Fast Charging' },
      { label: 'Type', value: 'Compact SUV' }
    ]
  },
  {
    id: '22',
    name: 'Fronx',
    brand: 'Maruti Suzuki',
    price: '₹7.50 - 12.50 Lakh*',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Petrol/CNG',
    status: 'upcoming',
    launchDate: 'April 2024',
    keyFeatures: ['Coupe-SUV Design', 'Turbo Engine', 'Premium Interior', 'Advanced Safety'],
    specifications: [
      { label: 'Engine', value: '1.2L Petrol + 1.0L Turbo' },
      { label: 'Power', value: '90-100 PS' },
      { label: 'Mileage', value: '20+ km/l (Expected)' },
      { label: 'Transmission', value: '5MT/6AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '190mm+' }
    ]
  },
  {
    id: '23',
    name: 'Curvv',
    brand: 'Tata',
    price: '₹15.00 - 22.00 Lakh*',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    fuelType: 'Petrol/Electric',
    status: 'upcoming',
    launchDate: 'June 2024',
    keyFeatures: ['Coupe SUV', 'Electric Variant', 'Premium Features', 'ADAS'],
    specifications: [
      { label: 'Engine', value: '1.2L Turbo Petrol / Electric' },
      { label: 'Power', value: '125 PS / 150 PS' },
      { label: 'Mileage/Range', value: '18 km/l / 400+ km' },
      { label: 'Transmission', value: '6MT/7DCT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Features', value: 'ADAS Level 2' }
    ]
  },
  {
    id: '24',
    name: 'Grand Vitara Hybrid',
    brand: 'Maruti Suzuki',
    price: '₹18.00 - 25.00 Lakh*',
    image: 'https://images.pexels.com/photos/3729464/pexels-photo-3729464.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.5,
    fuelType: 'Hybrid',
    status: 'upcoming',
    launchDate: 'May 2024',
    keyFeatures: ['Strong Hybrid', 'AWD Available', '9-inch Infotainment', 'Panoramic Sunroof'],
    specifications: [
      { label: 'Engine', value: '1.5L + Electric Motor' },
      { label: 'Power', value: '116 PS Combined' },
      { label: 'Mileage', value: '27+ km/l' },
      { label: 'Transmission', value: 'e-CVT' },
      { label: 'Drive', value: '2WD/AWD' },
      { label: 'Seating', value: '5 Seater' }
    ]
  },
  {
    id: '25',
    name: 'Jimny 5-Door',
    brand: 'Maruti Suzuki',
    price: '₹12.00 - 15.00 Lakh*',
    image: 'https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    fuelType: 'Petrol',
    status: 'upcoming',
    launchDate: 'July 2024',
    keyFeatures: ['4x4 Capability', '5-Door Practicality', 'Off-road Ready', 'Compact SUV'],
    specifications: [
      { label: 'Engine', value: '1.5L K15B Petrol' },
      { label: 'Power', value: '105 PS' },
      { label: 'Mileage', value: '16+ km/l (Expected)' },
      { label: 'Transmission', value: '5MT/4AT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Ground Clearance', value: '210mm+' }
    ]
  },
  {
    id: '26',
    name: 'Alcazar Facelift',
    brand: 'Hyundai',
    price: '₹16.00 - 22.00 Lakh*',
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.3,
    fuelType: 'Petrol/Diesel',
    status: 'upcoming',
    launchDate: 'August 2024',
    keyFeatures: ['Updated Design', '7-Seater', 'BlueLink Connect', 'Premium Features'],
    specifications: [
      { label: 'Engine', value: '1.5L Turbo Petrol / 1.5L Diesel' },
      { label: 'Power', value: '160-115 PS' },
      { label: 'Mileage', value: '14-20 km/l (Expected)' },
      { label: 'Transmission', value: '6MT/7DCT/6AT' },
      { label: 'Seating', value: '6/7 Seater' },
      { label: 'Features', value: 'Level 2 ADAS' }
    ]
  },
  {
    id: '27',
    name: 'XUV300 EV',
    brand: 'Mahindra',
    price: '₹15.00 - 20.00 Lakh*',
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.2,
    fuelType: 'Electric',
    status: 'upcoming',
    launchDate: 'September 2024',
    keyFeatures: ['Electric SUV', 'Fast Charging', 'Connected Features', 'Premium Interior'],
    specifications: [
      { label: 'Motor', value: 'Electric Motor' },
      { label: 'Power', value: '130 PS (Expected)' },
      { label: 'Range', value: '350+ km (Expected)' },
      { label: 'Battery', value: '35 kWh (Expected)' },
      { label: 'Charging', value: 'DC Fast Charging' },
      { label: 'Type', value: 'Compact SUV' }
    ]
  },
  {
    id: '28',
    name: 'Carens Facelift',
    brand: 'Kia',
    price: '₹10.00 - 18.00 Lakh*',
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.1,
    fuelType: 'Petrol/Diesel',
    status: 'upcoming',
    launchDate: 'October 2024',
    keyFeatures: ['Updated Design', '7-Seater MPV', 'UVO Connect', 'Premium Features'],
    specifications: [
      { label: 'Engine', value: '1.5L Petrol / 1.5L Diesel' },
      { label: 'Power', value: '115-140 PS' },
      { label: 'Mileage', value: '16-21 km/l (Expected)' },
      { label: 'Transmission', value: '6MT/CVT/6AT' },
      { label: 'Seating', value: '6/7 Seater' },
      { label: 'Features', value: 'Advanced Safety' }
    ]
  },
  {
    id: '29',
    name: 'Safari Facelift',
    brand: 'Tata',
    price: '₹16.00 - 28.00 Lakh*',
    image: 'https://images.pexels.com/photos/1719648/pexels-photo-1719648.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.4,
    fuelType: 'Diesel',
    status: 'upcoming',
    launchDate: 'November 2024',
    keyFeatures: ['Updated Design', '7-Seater', 'ADAS Level 2', 'Premium Interior'],
    specifications: [
      { label: 'Engine', value: '2.0L Kryotec Diesel' },
      { label: 'Power', value: '170 PS' },
      { label: 'Mileage', value: '14-16 km/l (Expected)' },
      { label: 'Transmission', value: '6MT/6AT' },
      { label: 'Seating', value: '6/7 Seater' },
      { label: 'Features', value: 'Enhanced ADAS' }
    ]
  },
  {
    id: '30',
    name: 'Dzire Next Gen',
    brand: 'Maruti Suzuki',
    price: '₹6.50 - 10.00 Lakh*',
    image: 'https://images.pexels.com/photos/1164778/pexels-photo-1164778.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    rating: 4.0,
    fuelType: 'Petrol/CNG',
    status: 'upcoming',
    launchDate: 'December 2024',
    keyFeatures: ['New Generation', 'Improved Design', 'Better Mileage', 'Enhanced Features'],
    specifications: [
      { label: 'Engine', value: '1.2L DualJet' },
      { label: 'Power', value: '90 PS' },
      { label: 'Mileage', value: '24+ km/l (Expected)' },
      { label: 'Transmission', value: '5MT/AMT' },
      { label: 'Seating', value: '5 Seater' },
      { label: 'Boot Space', value: '378 Litres (Expected)' }
    ]
  }
];