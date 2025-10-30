import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Experience from './models/Experience.js';

dotenv.config();

const experiences = [
  {
    title: 'Scuba Diving in Andaman Islands',
    shortDescription: 'Explore the vibrant coral reefs and marine life',
    description: 'Dive into the crystal-clear waters of Andaman and discover the breathtaking underwater world. Perfect for beginners and experienced divers alike. Our certified instructors will guide you through an unforgettable adventure.',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800',
      'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800',
      'https://images.unsplash.com/photo-1682687220211-c471118c9e92?w=800'
    ],
    location: 'Andaman and Nicobar Islands',
    category: 'Adventure',
    duration: '3 hours',
    rating: 4.8,
    reviewCount: 234,
    basePrice: 3500,
    highlights: [
      'Professional PADI certified instructors',
      'All equipment provided',
      'Underwater photography',
      'Small group experience (max 6 people)'
    ],
    included: [
      'Diving equipment rental',
      'Safety briefing and training',
      'Underwater guide',
      'Fresh water shower facilities'
    ],
    requirements: [
      'Minimum age: 10 years',
      'Basic swimming ability required',
      'Medical fitness certificate',
      'No serious heart or lung conditions'
    ],
    slots: [
      {
        date: new Date('2025-11-15'),
        startTime: '09:00',
        endTime: '12:00',
        availableSpots: 6,
        totalSpots: 6,
        price: 3500
      },
      {
        date: new Date('2025-11-15'),
        startTime: '14:00',
        endTime: '17:00',
        availableSpots: 4,
        totalSpots: 6,
        price: 3500
      },
      {
        date: new Date('2025-11-20'),
        startTime: '09:00',
        endTime: '12:00',
        availableSpots: 6,
        totalSpots: 6,
        price: 3500
      }
    ]
  },
  {
    title: 'Taj Mahal Sunrise Tour',
    shortDescription: 'Witness the iconic monument at dawn',
    description: 'Experience the magic of the Taj Mahal during sunrise with skip-the-line access. Learn about the rich history and architecture from expert guides while enjoying the serene morning atmosphere.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
    images: [
      'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800',
      'https://images.unsplash.com/photo-1587135941948-670b381f08ce?w=800',
      'https://images.unsplash.com/photo-1548013146-72479768bada?w=800'
    ],
    location: 'Agra, Uttar Pradesh',
    category: 'Cultural',
    duration: '4 hours',
    rating: 4.9,
    reviewCount: 567,
    basePrice: 2000,
    highlights: [
      'Skip-the-line entry tickets',
      'Expert local guide',
      'Sunrise photography spots',
      'Hotel pickup and drop-off'
    ],
    included: [
      'Transportation from hotel',
      'Entry tickets to Taj Mahal',
      'Professional guide',
      'Bottled water'
    ],
    requirements: [
      'Comfortable walking shoes',
      'Respectful dress code',
      'Camera (no tripods allowed)',
      'Valid ID proof'
    ],
    slots: [
      {
        date: new Date('2025-11-10'),
        startTime: '05:30',
        endTime: '09:30',
        availableSpots: 10,
        totalSpots: 15,
        price: 2000
      },
      {
        date: new Date('2025-11-12'),
        startTime: '05:30',
        endTime: '09:30',
        availableSpots: 15,
        totalSpots: 15,
        price: 2000
      },
      {
        date: new Date('2025-11-18'),
        startTime: '05:30',
        endTime: '09:30',
        availableSpots: 12,
        totalSpots: 15,
        price: 2000
      }
    ]
  },
  {
    title: 'Kerala Backwaters Houseboat Experience',
    shortDescription: 'Cruise through tranquil lagoons and canals',
    description: 'Embark on a peaceful journey through the famous Kerala backwaters on a traditional houseboat. Enjoy authentic Kerala cuisine, witness local life, and relax in the lap of nature.',
    image: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
    images: [
      'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800',
      'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800',
      'https://images.unsplash.com/photo-1605640840605-14ac1855827b?w=800'
    ],
    location: 'Alleppey, Kerala',
    category: 'Nature',
    duration: '6 hours',
    rating: 4.7,
    reviewCount: 423,
    basePrice: 4500,
    highlights: [
      'Traditional Kerala houseboat',
      'Authentic lunch onboard',
      'Village visits',
      'Bird watching opportunities'
    ],
    included: [
      'Houseboat cruise',
      'Welcome drinks',
      'Kerala-style lunch',
      'Professional crew'
    ],
    requirements: [
      'Booking confirmation',
      'Sun protection recommended',
      'Light clothing',
      'Personal medications if needed'
    ],
    slots: [
      {
        date: new Date('2025-11-14'),
        startTime: '10:00',
        endTime: '16:00',
        availableSpots: 8,
        totalSpots: 12,
        price: 4500
      },
      {
        date: new Date('2025-11-16'),
        startTime: '10:00',
        endTime: '16:00',
        availableSpots: 10,
        totalSpots: 12,
        price: 4500
      },
      {
        date: new Date('2025-11-22'),
        startTime: '10:00',
        endTime: '16:00',
        availableSpots: 12,
        totalSpots: 12,
        price: 4500
      }
    ]
  },
  {
    title: 'Old Delhi Street Food Tour',
    shortDescription: 'Taste the flavors of authentic Indian cuisine',
    description: 'Join us on a culinary adventure through the bustling streets of Old Delhi. Sample over 15 different dishes at iconic eateries while learning about the rich food culture and history.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
    images: [
      'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800',
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800',
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800'
    ],
    location: 'Delhi',
    category: 'Food & Drink',
    duration: '3.5 hours',
    rating: 4.9,
    reviewCount: 812,
    basePrice: 1500,
    highlights: [
      'Visit 8+ famous food spots',
      'Taste 15+ dishes',
      'Expert foodie guide',
      'Cultural insights'
    ],
    included: [
      'All food tastings',
      'Bottled water',
      'Local guide',
      'Digestive aids'
    ],
    requirements: [
      'Empty stomach recommended',
      'Comfortable walking shoes',
      'Willingness to try new foods',
      'Inform about dietary restrictions'
    ],
    slots: [
      {
        date: new Date('2025-11-11'),
        startTime: '17:00',
        endTime: '20:30',
        availableSpots: 8,
        totalSpots: 10,
        price: 1500
      },
      {
        date: new Date('2025-11-13'),
        startTime: '17:00',
        endTime: '20:30',
        availableSpots: 10,
        totalSpots: 10,
        price: 1500
      },
      {
        date: new Date('2025-11-17'),
        startTime: '17:00',
        endTime: '20:30',
        availableSpots: 6,
        totalSpots: 10,
        price: 1500
      }
    ]
  },
  {
    title: 'Rishikesh White Water Rafting',
    shortDescription: 'Adventure through Ganges rapids',
    description: 'Challenge yourself with an exhilarating white water rafting experience on the holy Ganges. Navigate through Grade II-III rapids with experienced guides in one of India\'s top rafting destinations.',
    image: 'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800',
    images: [
      'https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=800',
      'https://images.unsplash.com/photo-1502933691298-84fc14542831?w=800',
      'https://images.unsplash.com/photo-1515023115689-589c33041d3c?w=800'
    ],
    location: 'Rishikesh, Uttarakhand',
    category: 'Adventure',
    duration: '2.5 hours',
    rating: 4.8,
    reviewCount: 389,
    basePrice: 1800,
    highlights: [
      'Grade II-III rapids',
      'Experienced river guides',
      'Safety equipment provided',
      'Cliff jumping opportunity'
    ],
    included: [
      'Rafting equipment',
      'Life jackets and helmets',
      'Professional guide',
      'Safety briefing'
    ],
    requirements: [
      'Minimum age: 14 years',
      'Swimming ability required',
      'Physical fitness',
      'No serious injuries'
    ],
    slots: [
      {
        date: new Date('2025-11-09'),
        startTime: '10:00',
        endTime: '12:30',
        availableSpots: 12,
        totalSpots: 16,
        price: 1800
      },
      {
        date: new Date('2025-11-09'),
        startTime: '14:00',
        endTime: '16:30',
        availableSpots: 14,
        totalSpots: 16,
        price: 1800
      },
      {
        date: new Date('2025-11-19'),
        startTime: '10:00',
        endTime: '12:30',
        availableSpots: 16,
        totalSpots: 16,
        price: 1800
      }
    ]
  },
  {
    title: 'Jaipur Royal Palace Experience',
    shortDescription: 'Explore the Pink City\'s majestic palaces',
    description: 'Discover the grandeur of Rajasthan\'s royal heritage with visits to Amber Fort, City Palace, and Hawa Mahal. Enjoy a traditional Rajasthani lunch and elephant ride.',
    image: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
    images: [
      'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
      'https://images.unsplash.com/photo-1599661046289-e629d8e42066?w=800',
      'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800'
    ],
    location: 'Jaipur, Rajasthan',
    category: 'Cultural',
    duration: '8 hours',
    rating: 4.7,
    reviewCount: 456,
    basePrice: 3200,
    highlights: [
      'Visit 3 UNESCO heritage sites',
      'Elephant/jeep ride at Amber Fort',
      'Traditional Rajasthani lunch',
      'Professional historian guide'
    ],
    included: [
      'AC transportation',
      'All entry tickets',
      'Lunch at heritage restaurant',
      'Bottled water'
    ],
    requirements: [
      'Comfortable walking shoes',
      'Sun protection',
      'Camera',
      'Respectful attire'
    ],
    slots: [
      {
        date: new Date('2025-11-08'),
        startTime: '08:00',
        endTime: '16:00',
        availableSpots: 6,
        totalSpots: 8,
        price: 3200
      },
      {
        date: new Date('2025-11-14'),
        startTime: '08:00',
        endTime: '16:00',
        availableSpots: 8,
        totalSpots: 8,
        price: 3200
      },
      {
        date: new Date('2025-11-21'),
        startTime: '08:00',
        endTime: '16:00',
        availableSpots: 5,
        totalSpots: 8,
        price: 3200
      }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();

    // Clear existing data
    console.log('Clearing existing experiences...');
    await Experience.deleteMany({});

    // Insert new data
    console.log('Seeding database with sample experiences...');
    await Experience.insertMany(experiences);

    console.log('✅ Database seeded successfully!');
    console.log(`📊 Added ${experiences.length} experiences`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
