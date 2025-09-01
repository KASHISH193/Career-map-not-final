import "dotenv/config";
import { connectDatabase, disconnectDatabase } from '../config/database';
import { User } from '../models/User';

async function fixAdminAccount() {
  try {
    await connectDatabase();
    console.log('Connected to MongoDB');

    // First, remove any existing user with kashish@gmail.com
    const existingUser = await User.findOne({ email: 'kashish@gmail.com' });
    if (existingUser) {
      await User.deleteOne({ email: 'kashish@gmail.com' });
      console.log('Removed existing user with email kashish@gmail.com');
    }

    // Remove any existing admin accounts
    await User.deleteMany({ role: 'admin' });
    console.log('Removed any existing admin accounts');

    // Create the specific admin account for Kashish
    const adminUser = new User({
      email: 'kashish@gmail.com',
      password: 'admin123', // This will be hashed automatically
      firstName: 'Kashish',
      lastName: 'Nankani',
      role: 'admin',
      cnic: '1234567890123', // CNIC without dashes for the allowed admin
      skills: [],
      careerInterests: [],
      experience: [],
      progress: {
        skillsCompleted: [],
        coursesCompleted: [],
        certificationsEarned: [],
        careerPathsExplored: []
      },
      preferences: {
        preferredIndustries: [],
        workType: 'any'
      },
      isVerified: true
    });

    await adminUser.save();
    console.log('✅ Successfully created admin account for Kashish Nankani');
    console.log('📧 Email: kashish@gmail.com');
    console.log('🔑 Password: admin123');
    console.log('👤 Name: Kashish Nankani');
    console.log('🆔 CNIC: 1234567890123');
    console.log('🛡️ Role: admin');

  } catch (error) {
    console.error('❌ Error fixing admin account:', error);
  } finally {
    await disconnectDatabase();
  }
}

// Run the function
if (import.meta.url === `file://${process.argv[1]}`) {
  fixAdminAccount();
}

export { fixAdminAccount };
