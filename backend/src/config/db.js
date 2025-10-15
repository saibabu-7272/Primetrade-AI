import mongoose from 'mongoose';

const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/primetrade_posts';
  await mongoose.connect(uri, { dbName: undefined });
  console.log('mongodb connected');
};

export default connectDB;
