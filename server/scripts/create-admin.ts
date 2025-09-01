import "dotenv/config";
import { connectDatabase, disconnectDatabase } from '../config/database';
import { User } from '../models/User';

async function createAdminAccount() {
  try {
    await connectDatabase();
    console.log('🔌 Connected to MongoDB');

    // Check if admin already exists
    const existingAdmin = await User.findOne({
      email: 'kashish@gmail.com',
      role: 'admin'
    });

    if (existingAdmin) {
      console.log('✅ Admin account already exists');
      console.log(`📧 Email: ${existingAdmin.email}`);
      console.log(`👤 Name: ${existingAdmin.firstName} ${existingAdmin.lastName}`);
      console.log(`🆔 CNIC: ${existingAdmin.cnic}`);
      return;
    }

    // Remove any existing user with admin email that's not an admin
    await User.deleteOne({
      email: 'kashish@gmail.com',
      role: { $ne: 'admin' }
    });

    // Create admin account
    const adminUser = new User({
      email: 'kashishnankani996@gmail.com',
      password: 'admin1234', // This will be hashed automatically
      firstName: 'Kashish',
      lastName: 'Nankani',
      role: 'admin',
      cnic: '1234567890123',
      phone: '+923001234569',
      dateOfBirth: '1990-12-10',
      city: 'Islamabad',
      country: 'Pakistan',
      education: {
        degree: 'Master of Business Administration',
        institution: 'IBA Karachi',
        graduationYear: 2018
      },
      skills: ['Leadership', 'Project Management', 'Strategy'],
      careerInterests: ['Management', 'Technology Leadership'],
      experience: [
        {
          company: 'Career Map Platform',
          position: 'Platform Administrator',
          duration: '2022-Present',
          description: 'Managing platform operations and user experience'
        }
      ],
      progress: {
        skillsCompleted: ['Leadership', 'Management'],
        coursesCompleted: ['Strategic Management', 'Digital Leadership'],
        certificationsEarned: ['PMP Certification'],
        careerPathsExplored: ['Technology Leader']
      },
      preferences: {
        preferredIndustries: ['Technology', 'Education'],
        workType: 'office'
      },
      isVerified: true
    });

    await adminUser.save();

    console.log('🎉 Admin account created successfully!');
    console.log('📧 Email: kashish@gmail.com');
    console.log('🔑 Password: admin123');
    console.log('👤 Name: Kashish Nankani');
    console.log('🆔 CNIC: 1234567890123');
    console.log('🛡️ Role: admin');

  } catch (error) {
    console.error('❌ Error creating admin account:', error);
  } finally {
    await disconnectDatabase();
  }
}

// Run the function
if (import.meta.url === `file://${process.argv[1]}`) {
  createAdminAccount();
}

export { createAdminAccount };
