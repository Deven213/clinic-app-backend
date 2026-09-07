/**
 * MongoDB connection test.
 * Verifies MONGODB_URI works, then does a round-trip write/read/delete.
 * Run: node test-db.js
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';

import Patient from './models/Patient.js';
import Inventory from './models/Inventory.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI;

async function testConnection() {
  if (!MONGODB_URI) {
    console.error('--- Database Test FAILED ---');
    console.error('MONGODB_URI is not set. Add it to your .env file.');
    process.exit(1);
  }

  try {
    console.log('--- Starting Database Connection Test ---');

    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI, { dbName: 'ayurclinic' });
    console.log('Connected — database: ayurclinic');

    // 1. Read
    console.log('Testing query: Counting patients...');
    const patientCount = await Patient.countDocuments();
    console.log(`Successfully connected! Patient count in DB: ${patientCount}`);

    // 2. Medicines are read by the inventory / prescription screens
    const medicineCount = await Inventory.countDocuments();
    console.log(`Medicine count in inventory: ${medicineCount}`);

    // 3. Write
    console.log('Testing write: Creating seed patient...');
    const testPatient = await Patient.create({
      name: 'Test Patient',
      age: 30,
      contact: '1234567890',
      medicalHist: { note: 'Initial test connection' },
    });
    console.log(`Successfully created test patient with ID: ${testPatient._id}`);

    // 4. Cleanup
    console.log('Cleaning up test patient...');
    await Patient.findByIdAndDelete(testPatient._id);
    console.log('Cleanup successful.');

    console.log('--- Database Test PASSED Successfully ---');
  } catch (error) {
    console.error('--- Database Test FAILED ---');
    console.error(error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

testConnection();
