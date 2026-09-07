/**
 * MediCore — Demo data seed (multi-day, for the Day Report dashboard).
 *
 * Creates patients + appointments + prescriptions + bills + follow-ups spread
 * across the last ~8 days so flipping through dates shows real content.
 *
 * Everything is TAGGED so it is trivial to remove later:
 *   - Patient.medicalHist.demo === true
 *   - notes field contains "[demo]" (appointments, prescriptions, bills, follow-ups)
 *
 * Run:    node seed_demo.js
 * Clean:  node seed_demo.js --clean   (removes only the demo-tagged records)
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import Patient from './models/Patient.js';
import Appointment from './models/Appointment.js';
import Prescription from './models/Prescription.js';
import Billing from './models/Billing.js';
import FollowUp from './models/FollowUp.js';
import Inventory from './models/Inventory.js';
import Disease from './models/Disease.js';

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) { console.error('❌ MONGODB_URI not set in .env'); process.exit(1); }

const DAYS_BACK = 8;          // how many days (incl. today) to populate
const TAG = '[demo]';

// ── helpers ─────────────────────────────────────────────────────────────────
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const randInt = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr, n) => [...arr].sort(() => Math.random() - 0.5).slice(0, n);

// Date at `offset` days ago, at hour:min (local time).
function dayAt(offset, hour = 10, min = 0) {
  const d = new Date();
  d.setDate(d.getDate() - offset);
  d.setHours(hour, min, 0, 0);
  return d;
}
const hhmm = (d) => d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });

const FIRST = ['Aarav', 'Priya', 'Rohan', 'Sneha', 'Vikram', 'Ananya', 'Karan', 'Diya', 'Arjun', 'Meera', 'Sahil', 'Kavya', 'Aditya', 'Riya', 'Manish', 'Pooja'];
const LAST = ['Sharma', 'Patel', 'Mehta', 'Iyer', 'Singh', 'Reddy', 'Nair', 'Joshi', 'Kumar', 'Desai', 'Verma', 'Rao', 'Gupta', 'Shah', 'Pillai', 'Bhat'];
const REASONS = ['Acidity', 'Joint pain', 'Cough & cold', 'Follow-up', 'Skin rash', 'Headache', 'Indigestion', 'Back pain', 'Fatigue', 'Constipation'];
const BLOOD = ['A+', 'B+', 'O+', 'AB+', 'A-', 'O-'];
const TIMINGS = ['Before food', 'After food', 'Empty stomach', 'At bedtime'];
const ANUPANS = ['Water', 'Warm water', 'Milk', 'Lukewarm water'];
const BILL_TYPES = ['Consultation', 'Medicine'];
const PAY_METHODS = ['Cash', 'UPI', 'Card'];

async function clean() {
  const r1 = await Patient.deleteMany({ 'medicalHist.demo': true });
  const r2 = await Appointment.deleteMany({ notes: { $regex: '\\[demo\\]' } });
  const r3 = await Prescription.deleteMany({ notes: { $regex: '\\[demo\\]' } });
  const r4 = await Billing.deleteMany({ notes: { $regex: '\\[demo\\]' } });
  const r5 = await FollowUp.deleteMany({ notes: { $regex: '\\[demo\\]' } });
  console.log(`🧹 Removed demo data — patients:${r1.deletedCount} appts:${r2.deletedCount} rx:${r3.deletedCount} bills:${r4.deletedCount} followups:${r5.deletedCount}`);
}

async function main() {
  await mongoose.connect(MONGODB_URI, { dbName: 'ayurclinic' });
  console.log('✅ Connected — database: ayurclinic');

  // Always clean previous demo data first (keeps the script idempotent).
  await clean();

  if (process.argv.includes('--clean')) {
    await mongoose.disconnect();
    console.log('Done (clean only).');
    return;
  }

  // Pull real medicine + diagnosis names so the data looks authentic.
  const medsDocs = await Inventory.find().select('medicineName').limit(60).lean();
  const medNames = medsDocs.map((m) => m.medicineName).filter(Boolean);
  const disDocs = await Disease.find().select('name').limit(40).lean();
  const diagnoses = disDocs.map((d) => d.name).filter(Boolean);
  const medFallback = ['Paracetamol 650mg', 'Amoxicillin 500mg', 'Pantoprazole 40mg', 'Cetirizine 10mg', 'Metformin 500mg'];
  const dxFallback = ['Amlapitta', 'Sandhivata', 'Kasa', 'Arsha', 'Vibandha'];
  const MEDS = medNames.length ? medNames : medFallback;
  const DX = diagnoses.length ? diagnoses : dxFallback;

  // ── Patients ──
  const patientDocs = [];
  const usedNames = new Set();
  for (let i = 0; i < 16; i++) {
    let name;
    do { name = `${rand(FIRST)} ${rand(LAST)}`; } while (usedNames.has(name));
    usedNames.add(name);
    patientDocs.push({
      name,
      age: randInt(8, 72),
      gender: rand(['Male', 'Female', 'Female', 'Male', 'Other']),
      contact: `9${randInt(100000000, 999999999)}`,
      address: `${randInt(1, 99)}, MG Road`,
      bloodGroup: rand(BLOOD),
      weight: randInt(15, 90),
      medicalHist: { demo: true },
    });
  }
  const patients = await Patient.insertMany(patientDocs);
  console.log(`👤 Patients: ${patients.length}`);

  // ── Per-day: appointments + prescriptions + bills ──
  const apptDocs = [];
  const rxDocs = [];
  const billDocs = [];

  for (let off = DAYS_BACK - 1; off >= 0; off--) {
    const isToday = off === 0;
    const count = randInt(2, 4);
    for (let t = 1; t <= count; t++) {
      const p = rand(patients);
      const apptTime = dayAt(off, randInt(9, 17), rand([0, 15, 30, 45]));

      // Past days are mostly completed; today is a live mix.
      const status = isToday
        ? rand(['Waiting', 'Scheduled', 'Completed', 'Completed'])
        : rand(['Completed', 'Completed', 'Completed', 'Cancelled']);

      apptDocs.push({
        patientId: p._id,
        patientName: p.name,
        date: apptTime,
        time: hhmm(apptTime),
        reason: rand(REASONS),
        status,
        tokenNumber: t,
        isEmergency: Math.random() < 0.08,
        gender: p.gender,
        age: p.age,
        bloodGroup: p.bloodGroup,
        notes: TAG,
        createdAt: apptTime,
        updatedAt: apptTime,
      });

      // Completed visits generate a prescription + a bill, dated that day.
      if (status === 'Completed') {
        const dx = rand(DX);
        const meds = pick(MEDS, randInt(2, 3)).map((name) => ({
          name,
          timing: rand(TIMINGS),
          anupan: rand(ANUPANS),
          days: rand([7, 14, 21]),
        }));
        const rxTime = new Date(apptTime.getTime() + 20 * 60000);
        rxDocs.push({
          patientId: p._id,
          diagnosis: dx,
          medicines: meds,
          pathya: 'Light, warm, freshly cooked food',
          apathya: 'Avoid cold, oily, fermented food',
          notes: TAG,
          createdAt: rxTime,
          updatedAt: rxTime,
        });

        const amount = randInt(2, 12) * 100; // ₹200–1200
        const paid = Math.random() < 0.8;
        billDocs.push({
          patientId: p._id,
          patientName: p.name,
          items: [{ description: rand(BILL_TYPES) === 'Medicine' ? 'Medicines' : 'Consultation', amount }],
          totalAmount: amount,
          paidAmount: paid ? amount : 0,
          paidStatus: paid,
          billType: rand(BILL_TYPES),
          paymentMethod: rand(PAY_METHODS),
          notes: TAG,
          createdAt: rxTime,
          updatedAt: rxTime,
        });
      }
    }
  }

  // insertMany with timestamps:false so our backdated createdAt/updatedAt stick.
  const appts = await Appointment.insertMany(apptDocs, { timestamps: false });
  const rxs = await Prescription.insertMany(rxDocs, { timestamps: false });
  const bills = await Billing.insertMany(billDocs, { timestamps: false });
  console.log(`📅 Appointments: ${appts.length}`);
  console.log(`💊 Prescriptions: ${rxs.length}`);
  console.log(`🧾 Bills: ${bills.length}`);

  // ── Follow-ups: spread dueDate across the window (some overdue, some today, some upcoming) ──
  const fuDocs = [];
  for (let i = 0; i < 9; i++) {
    const p = rand(patients);
    const offset = randInt(-2, DAYS_BACK - 2); // negative = future, positive = past
    const due = dayAt(offset, 11, 0);
    const overdue = offset > 0;
    fuDocs.push({
      patientId: p._id,
      patientName: p.name,
      contact: p.contact,
      diagnosis: rand(DX),
      dueDate: due,
      status: overdue ? rand(['Pending', 'Overdue']) : rand(['Pending', 'Scheduled', 'Completed']),
      notes: TAG,
    });
  }
  const fus = await FollowUp.insertMany(fuDocs);
  console.log(`🔁 Follow-ups: ${fus.length}`);

  await mongoose.disconnect();
  console.log('\n🎉 Demo seed complete. Browse the dashboard date picker across the last 8 days.');
  console.log('   To remove it later:  node seed_demo.js --clean');
}

main().catch((e) => { console.error(e); process.exit(1); });
