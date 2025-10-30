import dotenv from 'dotenv';
import connectDB from './config/db.js';
import Experience from './models/Experience.js';

dotenv.config();

const testAPI = async () => {
  try {
    await connectDB();

    // Count experiences
    const count = await Experience.countDocuments();
    console.log(`\n✅ Total experiences in database: ${count}`);

    // Get all experiences (titles only)
    const experiences = await Experience.find().select('title location basePrice');
    console.log('\n📋 Available Experiences:');
    experiences.forEach((exp, idx) => {
      console.log(`${idx + 1}. ${exp.title} - ${exp.location} (₹${exp.basePrice})`);
    });

    // Add one simple test experience if needed
    const testExists = await Experience.findOne({ title: 'Mumbai City Tour' });
    if (!testExists) {
      console.log('\n➕ Adding test experience...');
      const testExperience = new Experience({
        title: 'Mumbai City Tour',
        shortDescription: 'Explore the vibrant city of Mumbai',
        description: 'Discover Mumbai\'s iconic landmarks, bustling markets, and rich culture on this comprehensive city tour.',
        image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800',
        images: [
          'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800',
          'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800'
        ],
        location: 'Mumbai, Maharashtra',
        category: 'Cultural',
        duration: '5 hours',
        rating: 4.6,
        reviewCount: 189,
        basePrice: 1200,
        highlights: [
          'Visit Gateway of India',
          'Marine Drive sunset view',
          'Local street food tasting',
          'Dhobi Ghat visit'
        ],
        included: [
          'AC transportation',
          'Professional guide',
          'Entry fees',
          'Snacks and water'
        ],
        requirements: [
          'Comfortable walking shoes',
          'Camera',
          'Valid ID'
        ],
        slots: [
          {
            date: new Date('2025-11-10'),
            startTime: '09:00',
            endTime: '14:00',
            availableSpots: 10,
            totalSpots: 10,
            price: 1200
          },
          {
            date: new Date('2025-11-15'),
            startTime: '09:00',
            endTime: '14:00',
            availableSpots: 10,
            totalSpots: 10,
            price: 1200
          }
        ]
      });
      await testExperience.save();
      console.log('✅ Test experience added!');
    } else {
      console.log('\n✅ Test experience already exists');
    }

    process.exit(0);
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

testAPI();
