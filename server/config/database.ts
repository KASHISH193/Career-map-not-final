import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const MONGODB_DB = process.env.MONGODB_DB || 'career-map';

export const connectDatabase = async (): Promise<void> => {
  try {
    // Configure mongoose settings
    mongoose.set('strictQuery', false);

    const conn = await mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    });

    console.log(`🚀 MongoDB Connected: ${conn.connection.host}`);
    console.log(`📦 Database: ${conn.connection.name}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('MongoDB connection error:', err);
    });

    mongoose.connection.on('disconnected', () => {
      console.warn('MongoDB disconnected');
    });

    mongoose.connection.on('reconnected', () => {
      console.log('MongoDB reconnected');
    });

  } catch (error) {
    console.error('❌ Error connecting to MongoDB:', error);
    console.error('🛑 MongoDB connection failed');

    if (process.env.NODE_ENV === 'production') {
      console.log('\n🔗 RECOMMENDATION: Use MCP Database Integrations');
      console.log('Available database options in Builder.io:');
      console.log('• Neon - Serverless Postgres database');
      console.log('• Supabase - Backend-as-a-Service with database');
      console.log('• Prisma Postgres - ORM with Postgres');
      console.log('\n📚 To connect: [Open MCP popover](#open-mcp-popover)');
      process.exit(1);
    } else {
      // For development, continue without database but warn user
      console.warn('⚠️  Continuing without database - user data will be temporary');
      console.log('\n🔗 For persistent data, use MCP Database Integrations:');
      console.log('• Neon, Supabase, or Prisma Postgres');
      console.log('📚 Connect via: [Open MCP popover](#open-mcp-popover)');
    }
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await mongoose.disconnect();
    console.log('MongoDB Disconnected');
  } catch (error) {
    console.error('Error disconnecting from MongoDB:', error);
  }
};
