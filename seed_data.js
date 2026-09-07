/**
 * AyurClinic — Comprehensive Seed Script
 * Seeds medicines (Inventory) + diseases (Disease) into MongoDB Atlas
 * Run: node seed_data.js
 */
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

import Inventory from './models/Inventory.js';
import Disease from './models/Disease.js';

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) { console.error('❌ MONGODB_URI not set in .env'); process.exit(1); }

// ─── MEDICINES ────────────────────────────────────────────────────────────────
const MEDICINES = [
  // Analgesics / Antipyretics
  { medicineName: 'Paracetamol 650mg',            brand: 'Micro Labs',      formulation: 'Tablet',    stockQuantity: 120, price: 30,  lowStockThreshold: 25 },
  { medicineName: 'Paracetamol 500mg',            brand: 'GSK',             formulation: 'Tablet',    stockQuantity: 100, price: 22,  lowStockThreshold: 20 },
  { medicineName: 'Ibuprofen 400mg',              brand: 'Abbott',          formulation: 'Tablet',    stockQuantity: 80,  price: 35,  lowStockThreshold: 15 },
  { medicineName: 'Ibuprofen + Paracetamol',      brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 90,  price: 45,  lowStockThreshold: 20 },
  { medicineName: 'Aceclofenac 100mg',            brand: 'Ipca',            formulation: 'Tablet',    stockQuantity: 70,  price: 55,  lowStockThreshold: 15 },
  { medicineName: 'Diclofenac 50mg',              brand: 'Novartis',        formulation: 'Tablet',    stockQuantity: 65,  price: 40,  lowStockThreshold: 15 },
  { medicineName: 'Naproxen 250mg',               brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 45,  price: 75,  lowStockThreshold: 10 },
  { medicineName: 'Aspirin 75mg',                 brand: 'USV',             formulation: 'Tablet',    stockQuantity: 85,  price: 18,  lowStockThreshold: 20 },
  { medicineName: 'Tramadol 50mg',                brand: 'Zydus',           formulation: 'Capsule',   stockQuantity: 30,  price: 95,  lowStockThreshold: 8  },
  { medicineName: 'Paracetamol Syrup 250mg/5ml',  brand: 'Micro Labs',      formulation: 'Syrup',     stockQuantity: 50,  price: 48,  lowStockThreshold: 12 },
  { medicineName: 'Ibuprofen Suspension 100mg',   brand: 'Abbott',          formulation: 'Syrup',     stockQuantity: 40,  price: 62,  lowStockThreshold: 10 },
  { medicineName: 'Diclofenac Gel 1%',            brand: 'Novartis',        formulation: 'Gel',       stockQuantity: 55,  price: 110, lowStockThreshold: 12 },
  { medicineName: 'Pain Relief Spray',            brand: 'Sun Pharma',      formulation: 'Spray',     stockQuantity: 35,  price: 175, lowStockThreshold: 10 },

  // Antibiotics / Antimicrobials
  { medicineName: 'Amoxicillin 500mg',            brand: 'Cipla',           formulation: 'Capsule',   stockQuantity: 90,  price: 85,  lowStockThreshold: 20 },
  { medicineName: 'Amoxicillin + Clavulanate 625mg', brand: 'GSK',          formulation: 'Tablet',    stockQuantity: 70,  price: 210, lowStockThreshold: 15 },
  { medicineName: 'Azithromycin 500mg',           brand: 'Alkem',           formulation: 'Tablet',    stockQuantity: 75,  price: 95,  lowStockThreshold: 18 },
  { medicineName: 'Cefixime 200mg',               brand: 'Mankind',         formulation: 'Tablet',    stockQuantity: 60,  price: 130, lowStockThreshold: 15 },
  { medicineName: 'Ciprofloxacin 500mg',          brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 55,  price: 78,  lowStockThreshold: 12 },
  { medicineName: 'Levofloxacin 500mg',           brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 45,  price: 115, lowStockThreshold: 10 },
  { medicineName: 'Doxycycline 100mg',            brand: 'Zydus',           formulation: 'Capsule',   stockQuantity: 50,  price: 68,  lowStockThreshold: 12 },
  { medicineName: 'Metronidazole 400mg',          brand: 'Alkem',           formulation: 'Tablet',    stockQuantity: 65,  price: 42,  lowStockThreshold: 15 },
  { medicineName: 'Ofloxacin + Ornidazole',       brand: 'Mankind',         formulation: 'Tablet',    stockQuantity: 58,  price: 96,  lowStockThreshold: 12 },
  { medicineName: 'Cephalexin 500mg',             brand: 'Lupin',           formulation: 'Capsule',   stockQuantity: 40,  price: 120, lowStockThreshold: 10 },
  { medicineName: 'Nitrofurantoin 100mg',         brand: 'Alkem',           formulation: 'Tablet',    stockQuantity: 38,  price: 105, lowStockThreshold: 10 },
  { medicineName: 'Amoxicillin Dry Syrup 125mg',  brand: 'Cipla',           formulation: 'Syrup',     stockQuantity: 35,  price: 72,  lowStockThreshold: 10 },
  { medicineName: 'Azithromycin Suspension 200mg', brand: 'Alkem',          formulation: 'Syrup',     stockQuantity: 30,  price: 88,  lowStockThreshold: 8  },
  { medicineName: 'Fluconazole 150mg',            brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 42,  price: 55,  lowStockThreshold: 10 },
  { medicineName: 'Albendazole 400mg',            brand: 'GSK',             formulation: 'Tablet',    stockQuantity: 60,  price: 25,  lowStockThreshold: 15 },
  { medicineName: 'Ivermectin 12mg',              brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 28,  price: 85,  lowStockThreshold: 8  },
  { medicineName: 'Acyclovir 400mg',              brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 25,  price: 145, lowStockThreshold: 8  },

  // Gastro / Antacids
  { medicineName: 'Pantoprazole 40mg',            brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 110, price: 90,  lowStockThreshold: 25 },
  { medicineName: 'Omeprazole 20mg',              brand: 'Dr Reddys',       formulation: 'Capsule',   stockQuantity: 85,  price: 65,  lowStockThreshold: 20 },
  { medicineName: 'Rabeprazole 20mg',             brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 70,  price: 98,  lowStockThreshold: 15 },
  { medicineName: 'Esomeprazole 40mg',            brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 55,  price: 125, lowStockThreshold: 12 },
  { medicineName: 'Famotidine 20mg',              brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 48,  price: 45,  lowStockThreshold: 12 },
  { medicineName: 'Antacid Gel (Magaldrate)',     brand: 'Abbott',          formulation: 'Syrup',     stockQuantity: 60,  price: 135, lowStockThreshold: 15 },
  { medicineName: 'Domperidone 10mg',             brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 65,  price: 52,  lowStockThreshold: 15 },
  { medicineName: 'Ondansetron 4mg',              brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 50,  price: 60,  lowStockThreshold: 12 },
  { medicineName: 'Dicyclomine + Paracetamol',    brand: 'Abbott',          formulation: 'Tablet',    stockQuantity: 55,  price: 58,  lowStockThreshold: 12 },
  { medicineName: 'Lactulose Solution',           brand: 'Abbott',          formulation: 'Syrup',     stockQuantity: 40,  price: 185, lowStockThreshold: 10 },
  { medicineName: 'Isabgol Husk (Psyllium)',      brand: 'Dabur',           formulation: 'Powder',    stockQuantity: 45,  price: 165, lowStockThreshold: 12 },
  { medicineName: 'Bisacodyl 5mg',                brand: 'Boehringer',      formulation: 'Tablet',    stockQuantity: 35,  price: 38,  lowStockThreshold: 10 },
  { medicineName: 'Loperamide 2mg',               brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 42,  price: 32,  lowStockThreshold: 10 },
  { medicineName: 'ORS (Oral Rehydration Salts)', brand: 'FDC',             formulation: 'Sachet',    stockQuantity: 150, price: 22,  lowStockThreshold: 30 },
  { medicineName: 'Probiotic Sachet',             brand: 'Sanofi',          formulation: 'Sachet',    stockQuantity: 55,  price: 145, lowStockThreshold: 12 },
  { medicineName: 'Sucralfate Suspension',        brand: 'Zydus',           formulation: 'Syrup',     stockQuantity: 30,  price: 155, lowStockThreshold: 8  },

  // Respiratory / Anti-allergy
  { medicineName: 'Cetirizine 10mg',              brand: 'Dr Reddys',       formulation: 'Tablet',    stockQuantity: 100, price: 28,  lowStockThreshold: 25 },
  { medicineName: 'Levocetirizine 5mg',           brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 95,  price: 35,  lowStockThreshold: 20 },
  { medicineName: 'Montelukast + Levocetirizine', brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 70,  price: 145, lowStockThreshold: 15 },
  { medicineName: 'Fexofenadine 120mg',           brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 50,  price: 118, lowStockThreshold: 12 },
  { medicineName: 'Chlorpheniramine Maleate 4mg', brand: 'GSK',             formulation: 'Tablet',    stockQuantity: 60,  price: 20,  lowStockThreshold: 15 },
  { medicineName: 'Salbutamol Inhaler 100mcg',    brand: 'Cipla',           formulation: 'Inhaler',   stockQuantity: 40,  price: 165, lowStockThreshold: 10 },
  { medicineName: 'Budesonide + Formoterol Inhaler', brand: 'Cipla',        formulation: 'Inhaler',   stockQuantity: 30,  price: 480, lowStockThreshold: 8  },
  { medicineName: 'Ambroxol + Guaifenesin Syrup', brand: 'Abbott',          formulation: 'Syrup',     stockQuantity: 55,  price: 125, lowStockThreshold: 12 },
  { medicineName: 'Dextromethorphan Cough Syrup', brand: 'Pfizer',          formulation: 'Syrup',     stockQuantity: 48,  price: 118, lowStockThreshold: 12 },
  { medicineName: 'Cetirizine Syrup 5mg',         brand: 'Dr Reddys',       formulation: 'Syrup',     stockQuantity: 40,  price: 58,  lowStockThreshold: 10 },
  { medicineName: 'Xylometazoline Nasal Drops',   brand: 'Cipla',           formulation: 'Drops',     stockQuantity: 35,  price: 68,  lowStockThreshold: 10 },
  { medicineName: 'Menthol Vapour Rub',           brand: 'Procter & Gamble', formulation: 'Ointment', stockQuantity: 45,  price: 95,  lowStockThreshold: 12 },
  { medicineName: 'Etophylline + Theophylline',   brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 32,  price: 88,  lowStockThreshold: 8  },

  // Cardiovascular
  { medicineName: 'Amlodipine 5mg',               brand: 'USV',             formulation: 'Tablet',    stockQuantity: 90,  price: 42,  lowStockThreshold: 20 },
  { medicineName: 'Telmisartan 40mg',             brand: 'Glenmark',        formulation: 'Tablet',    stockQuantity: 80,  price: 95,  lowStockThreshold: 20 },
  { medicineName: 'Losartan 50mg',                brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 65,  price: 78,  lowStockThreshold: 15 },
  { medicineName: 'Atenolol 50mg',                brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 55,  price: 38,  lowStockThreshold: 12 },
  { medicineName: 'Metoprolol 25mg',              brand: 'AstraZeneca',     formulation: 'Tablet',    stockQuantity: 60,  price: 72,  lowStockThreshold: 15 },
  { medicineName: 'Ramipril 5mg',                 brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 50,  price: 85,  lowStockThreshold: 12 },
  { medicineName: 'Atorvastatin 10mg',            brand: 'Pfizer',          formulation: 'Tablet',    stockQuantity: 85,  price: 110, lowStockThreshold: 20 },
  { medicineName: 'Rosuvastatin 10mg',            brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 60,  price: 155, lowStockThreshold: 15 },
  { medicineName: 'Clopidogrel 75mg',             brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 45,  price: 130, lowStockThreshold: 10 },
  { medicineName: 'Furosemide 40mg',              brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 40,  price: 35,  lowStockThreshold: 10 },
  { medicineName: 'Hydrochlorothiazide 12.5mg',   brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 38,  price: 45,  lowStockThreshold: 10 },
  { medicineName: 'Spironolactone 25mg',          brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 32,  price: 68,  lowStockThreshold: 8  },
  { medicineName: 'Isosorbide Dinitrate 5mg',     brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 28,  price: 52,  lowStockThreshold: 8  },

  // Antidiabetics
  { medicineName: 'Metformin 500mg',              brand: 'USV',             formulation: 'Tablet',    stockQuantity: 120, price: 40,  lowStockThreshold: 25 },
  { medicineName: 'Metformin 1000mg SR',          brand: 'USV',             formulation: 'Tablet',    stockQuantity: 80,  price: 72,  lowStockThreshold: 18 },
  { medicineName: 'Glimepiride 2mg',              brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 70,  price: 88,  lowStockThreshold: 15 },
  { medicineName: 'Glimepiride + Metformin',      brand: 'Sanofi',          formulation: 'Tablet',    stockQuantity: 65,  price: 125, lowStockThreshold: 15 },
  { medicineName: 'Sitagliptin 100mg',            brand: 'MSD',             formulation: 'Tablet',    stockQuantity: 40,  price: 380, lowStockThreshold: 10 },
  { medicineName: 'Teneligliptin 20mg',           brand: 'Glenmark',        formulation: 'Tablet',    stockQuantity: 45,  price: 165, lowStockThreshold: 12 },
  { medicineName: 'Pioglitazone 15mg',            brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 30,  price: 95,  lowStockThreshold: 8  },
  { medicineName: 'Insulin Glargine 100IU',       brand: 'Sanofi',          formulation: 'Injection', stockQuantity: 20,  price: 950, lowStockThreshold: 5  },
  { medicineName: 'Human Insulin 30/70',          brand: 'Novo Nordisk',    formulation: 'Injection', stockQuantity: 22,  price: 420, lowStockThreshold: 6  },
  { medicineName: 'Orlistat 120mg',               brand: 'Intas',           formulation: 'Capsule',   stockQuantity: 25,  price: 285, lowStockThreshold: 8  },

  // Neuro / Psychiatric
  { medicineName: 'Amitriptyline 10mg',           brand: 'Intas',           formulation: 'Tablet',    stockQuantity: 35,  price: 42,  lowStockThreshold: 10 },
  { medicineName: 'Gabapentin 300mg',             brand: 'Sun Pharma',      formulation: 'Capsule',   stockQuantity: 40,  price: 155, lowStockThreshold: 10 },
  { medicineName: 'Pregabalin 75mg',              brand: 'Pfizer',          formulation: 'Capsule',   stockQuantity: 45,  price: 195, lowStockThreshold: 12 },
  { medicineName: 'Sumatriptan 50mg',             brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 25,  price: 165, lowStockThreshold: 8  },
  { medicineName: 'Flunarizine 10mg',             brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 30,  price: 98,  lowStockThreshold: 8  },
  { medicineName: 'Alprazolam 0.25mg',            brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 28,  price: 45,  lowStockThreshold: 8  },
  { medicineName: 'Clonazepam 0.5mg',             brand: 'Torrent',         formulation: 'Tablet',    stockQuantity: 26,  price: 55,  lowStockThreshold: 8  },
  { medicineName: 'Escitalopram 10mg',            brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 35,  price: 135, lowStockThreshold: 10 },
  { medicineName: 'Sertraline 50mg',              brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 32,  price: 145, lowStockThreshold: 10 },
  { medicineName: 'Melatonin 3mg',                brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 30,  price: 175, lowStockThreshold: 8  },
  { medicineName: 'Mecobalamin 1500mcg',          brand: 'Abbott',          formulation: 'Tablet',    stockQuantity: 60,  price: 185, lowStockThreshold: 15 },

  // Vitamins / Supplements
  { medicineName: 'Vitamin D3 60000 IU',          brand: 'USV',             formulation: 'Sachet',    stockQuantity: 70,  price: 42,  lowStockThreshold: 15 },
  { medicineName: 'Calcium + Vitamin D3',         brand: 'Abbott',          formulation: 'Tablet',    stockQuantity: 85,  price: 165, lowStockThreshold: 20 },
  { medicineName: 'Ferrous Ascorbate + Folic Acid', brand: 'Emcure',        formulation: 'Tablet',    stockQuantity: 65,  price: 210, lowStockThreshold: 15 },
  { medicineName: 'Iron & Folic Acid Syrup',      brand: 'Abbott',          formulation: 'Syrup',     stockQuantity: 40,  price: 128, lowStockThreshold: 10 },
  { medicineName: 'Vitamin B-Complex',            brand: 'Pfizer',          formulation: 'Capsule',   stockQuantity: 90,  price: 75,  lowStockThreshold: 20 },
  { medicineName: 'Vitamin C 500mg',              brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 80,  price: 32,  lowStockThreshold: 20 },
  { medicineName: 'Multivitamin + Multimineral',  brand: 'Abbott',          formulation: 'Capsule',   stockQuantity: 75,  price: 195, lowStockThreshold: 18 },
  { medicineName: 'Zinc Sulphate 50mg',           brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 55,  price: 48,  lowStockThreshold: 12 },
  { medicineName: 'Folic Acid 5mg',               brand: 'Micro Labs',      formulation: 'Tablet',    stockQuantity: 60,  price: 25,  lowStockThreshold: 15 },

  // Dermatology / Topical
  { medicineName: 'Clotrimazole Cream 1%',        brand: 'Bayer',           formulation: 'Cream',     stockQuantity: 50,  price: 78,  lowStockThreshold: 12 },
  { medicineName: 'Betamethasone + Neomycin Cream', brand: 'GSK',           formulation: 'Cream',     stockQuantity: 45,  price: 62,  lowStockThreshold: 12 },
  { medicineName: 'Mupirocin Ointment 2%',        brand: 'GSK',             formulation: 'Ointment',  stockQuantity: 35,  price: 145, lowStockThreshold: 10 },
  { medicineName: 'Povidone Iodine Solution',     brand: 'Win-Medicare',    formulation: 'Solution',  stockQuantity: 40,  price: 115, lowStockThreshold: 10 },
  { medicineName: 'Calamine Lotion',              brand: 'Cipla',           formulation: 'Lotion',    stockQuantity: 38,  price: 95,  lowStockThreshold: 10 },
  { medicineName: 'Silver Sulphadiazine Cream',   brand: 'Nicholas',        formulation: 'Cream',     stockQuantity: 25,  price: 132, lowStockThreshold: 8  },
  { medicineName: 'Ketoconazole Shampoo 2%',      brand: 'Glenmark',        formulation: 'Shampoo',   stockQuantity: 28,  price: 245, lowStockThreshold: 8  },
  { medicineName: 'Permethrin Cream 5%',          brand: 'GSK',             formulation: 'Cream',     stockQuantity: 22,  price: 168, lowStockThreshold: 6  },
  { medicineName: 'Hydrocortisone Cream 1%',      brand: 'Cipla',           formulation: 'Cream',     stockQuantity: 32,  price: 88,  lowStockThreshold: 10 },

  // Eye / ENT
  { medicineName: 'Ciprofloxacin Eye Drops',      brand: 'Cipla',           formulation: 'Drops',     stockQuantity: 35,  price: 45,  lowStockThreshold: 10 },
  { medicineName: 'Lubricating Eye Drops',        brand: 'Allergan',        formulation: 'Drops',     stockQuantity: 30,  price: 175, lowStockThreshold: 8  },

  // Hormonal / Steroids
  { medicineName: 'Thyroxine 50mcg',              brand: 'Abbott',          formulation: 'Tablet',    stockQuantity: 70,  price: 145, lowStockThreshold: 15 },
  { medicineName: 'Prednisolone 10mg',            brand: 'Wyeth',           formulation: 'Tablet',    stockQuantity: 45,  price: 38,  lowStockThreshold: 12 },
  { medicineName: 'Deflazacort 6mg',              brand: 'Macleods',        formulation: 'Tablet',    stockQuantity: 30,  price: 155, lowStockThreshold: 8  },

  // Urology / Gynaecology
  { medicineName: 'Tamsulosin 0.4mg',             brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 35,  price: 165, lowStockThreshold: 10 },
  { medicineName: 'Potassium Citrate Syrup',      brand: 'Cipla',           formulation: 'Syrup',     stockQuantity: 40,  price: 138, lowStockThreshold: 10 },
  { medicineName: 'Tranexamic Acid 500mg',        brand: 'Micro Labs',      formulation: 'Tablet',    stockQuantity: 38,  price: 125, lowStockThreshold: 10 },
  { medicineName: 'Ethamsylate 500mg',            brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 28,  price: 95,  lowStockThreshold: 8  },
  { medicineName: 'Norethisterone 5mg',           brand: 'German Remedies', formulation: 'Tablet',    stockQuantity: 30,  price: 88,  lowStockThreshold: 8  },
  { medicineName: 'Clotrimazole Vaginal Tablet',  brand: 'Bayer',           formulation: 'Tablet',    stockQuantity: 25,  price: 105, lowStockThreshold: 8  },
  { medicineName: 'Sildenafil 50mg',              brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 20,  price: 230, lowStockThreshold: 6  },

  // Gout / Hepatic
  { medicineName: 'Febuxostat 40mg',              brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 35,  price: 195, lowStockThreshold: 10 },
  { medicineName: 'Allopurinol 100mg',            brand: 'Zydus',           formulation: 'Tablet',    stockQuantity: 40,  price: 65,  lowStockThreshold: 10 },
  { medicineName: 'Colchicine 0.5mg',             brand: 'Cipla',           formulation: 'Tablet',    stockQuantity: 25,  price: 118, lowStockThreshold: 8  },
  { medicineName: 'Ursodeoxycholic Acid 300mg',   brand: 'Sun Pharma',      formulation: 'Tablet',    stockQuantity: 22,  price: 320, lowStockThreshold: 6  },
  { medicineName: 'Silymarin 140mg',              brand: 'Micro Labs',      formulation: 'Tablet',    stockQuantity: 28,  price: 185, lowStockThreshold: 8  },
];

// ─── DISEASES ─────────────────────────────────────────────────────────────────
const DISEASES = [
  {
    name: 'Amlapitta',
    localName: 'Hyperacidity / GERD',
    type: 'Digestive',
    mainDosha: 'Pitta',
    commonMedicines: ['Pantoprazole 40mg', 'Rabeprazole 20mg', 'Antacid Gel (Magaldrate)', 'Domperidone 10mg', 'Sucralfate Suspension'],
    pathya: 'Old rice, moong dal, cucumber, coconut water, milk, ghee, pomegranate, cold water, alkaline foods',
    apathya: 'Spicy foods, sour foods, fried items, tea, coffee, alcohol, fermented foods, excess salt',
    description: 'Excessive secretion of gastric acid causing burning sensation, sour belching, and indigestion.',
  },
  {
    name: 'Sandhigata Vata',
    localName: 'Osteoarthritis / Joint Pain',
    type: 'Musculoskeletal',
    mainDosha: 'Vata',
    commonMedicines: ['Aceclofenac 100mg', 'Paracetamol 650mg', 'Diclofenac Gel 1%', 'Calcium + Vitamin D3', 'Vitamin D3 60000 IU'],
    pathya: 'Warm light food, sesame seeds, garlic, ginger, warm milk with turmeric, gentle exercise, oil massage',
    apathya: 'Cold food, exposure to cold wind, fasting, dry food, excessive walking, raw vegetables',
    description: 'Degenerative joint disease characterized by pain, stiffness, and reduced range of motion.',
  },
  {
    name: 'Madhumeha',
    localName: 'Diabetes Mellitus Type 2',
    type: 'Metabolic',
    mainDosha: 'Kapha',
    commonMedicines: ['Metformin 500mg', 'Glimepiride 2mg', 'Sitagliptin 100mg', 'Metformin 1000mg SR', 'Insulin Glargine 100IU'],
    pathya: 'Bitter vegetables (karela, methi), barley, horse gram, old rice, light exercise, yoga',
    apathya: 'Sugar, sweets, rice, potato, banana, fruit juices, sedentary lifestyle, excess sleep',
    description: 'Metabolic disorder with elevated blood glucose due to insulin resistance or deficiency.',
  },
  {
    name: 'Tamaka Shwasa',
    localName: 'Bronchial Asthma / COPD',
    type: 'Respiratory',
    mainDosha: 'Kapha-Vata',
    commonMedicines: ['Salbutamol Inhaler 100mcg', 'Budesonide + Formoterol Inhaler', 'Montelukast + Levocetirizine', 'Etophylline + Theophylline', 'Prednisolone 10mg'],
    pathya: 'Warm light food, ginger tea, honey, rock salt, steam inhalation, avoid cold, yoga pranayama',
    apathya: 'Cold food, cold water, milk products, banana, dust, smoke, cold weather, allergens',
    description: 'Chronic respiratory condition with airway inflammation causing wheezing, breathlessness and cough.',
  },
  {
    name: 'Arsha',
    localName: 'Hemorrhoids / Piles',
    type: 'Digestive',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Isabgol Husk (Psyllium)', 'Lactulose Solution', 'Hydrocortisone Cream 1%', 'Tranexamic Acid 500mg', 'Paracetamol 650mg'],
    pathya: 'High fiber diet, buttermilk, pomegranate, barley, plenty of water, figs, raisins, sitz bath',
    apathya: 'Spicy food, constipating foods, sitting for long hours, alcohol, dry food, straining at stool',
    description: 'Swollen and inflamed veins in the rectum and anus causing bleeding and pain.',
  },
  {
    name: 'Pandu',
    localName: 'Anemia / Iron Deficiency',
    type: 'Hematological',
    mainDosha: 'Pitta-Vata',
    commonMedicines: ['Ferrous Ascorbate + Folic Acid', 'Folic Acid 5mg', 'Vitamin B-Complex', 'Iron & Folic Acid Syrup', 'Vitamin C 500mg'],
    pathya: 'Iron-rich foods, pomegranate, dates, jaggery, spinach, beetroot, vitamin C rich foods',
    apathya: 'Tea/coffee with meals, excess milk (can inhibit iron absorption), alcohol, spicy food',
    description: 'Deficiency of red blood cells or hemoglobin causing fatigue, pallor, and weakness.',
  },
  {
    name: 'Kamala',
    localName: 'Jaundice / Liver Disorders',
    type: 'Hepatic',
    mainDosha: 'Pitta',
    commonMedicines: ['Ursodeoxycholic Acid 300mg', 'Silymarin 140mg', 'Vitamin B-Complex', 'Multivitamin + Multimineral', 'Pantoprazole 40mg'],
    pathya: 'Sugarcane juice, coconut water, pomegranate, light easily digestible food, rest, buttermilk',
    apathya: 'Fatty food, oily food, alcohol, hot spicy food, non-veg, excess protein, physical exertion',
    description: 'Yellowing of skin and eyes due to elevated bilirubin from liver dysfunction.',
  },
  {
    name: 'Kustha',
    localName: 'Psoriasis / Chronic Skin Disease',
    type: 'Dermatological',
    mainDosha: 'Tridosha',
    commonMedicines: ['Betamethasone + Neomycin Cream', 'Hydrocortisone Cream 1%', 'Cetirizine 10mg', 'Ketoconazole Shampoo 2%', 'Calamine Lotion'],
    pathya: 'Bitter vegetables, turmeric, neem, cooling foods, light diet, adequate water intake',
    apathya: 'Fish, milk + sour combination, alcohol, incompatible foods, excess salt, sesame seeds',
    description: 'Chronic inflammatory skin condition with reddish, scaly patches and itching.',
  },
  {
    name: 'Prameha',
    localName: 'Urinary Disorders / Pre-Diabetes',
    type: 'Urinary',
    mainDosha: 'Kapha',
    commonMedicines: ['Metformin 500mg', 'Teneligliptin 20mg', 'Potassium Citrate Syrup', 'Nitrofurantoin 100mg', 'Vitamin D3 60000 IU'],
    pathya: 'Barley, old rice, horse gram, bitter vegetables, light exercise, adequate water',
    apathya: 'Sugar, sweets, rice, fermented food, sedentary habits, excess sleep, fatty food',
    description: 'Group of urinary disorders characterized by excessive, turbid or abnormal urination.',
  },
  {
    name: 'Shirashoola',
    localName: 'Headache / Migraine',
    type: 'Neurological',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Paracetamol 650mg', 'Sumatriptan 50mg', 'Flunarizine 10mg', 'Naproxen 250mg', 'Domperidone 10mg'],
    pathya: 'Rest in dark quiet room, cold compress, meditation, proper sleep, light diet, yoga',
    apathya: 'Bright light, loud noise, stress, irregular sleep, fasting, watching screen excessively',
    description: 'Recurrent headaches often with throbbing pain, nausea and sensitivity to light.',
  },
  {
    name: 'Vataja Kasa',
    localName: 'Dry Cough / Allergic Cough',
    type: 'Respiratory',
    mainDosha: 'Vata',
    commonMedicines: ['Dextromethorphan Cough Syrup', 'Levocetirizine 5mg', 'Montelukast + Levocetirizine', 'Paracetamol 500mg', 'Chlorpheniramine Maleate 4mg'],
    pathya: 'Warm food and drinks, honey, ginger, tulsi tea, steam inhalation, warm milk with turmeric',
    apathya: 'Cold food, ice water, cold dairy, dust exposure, talking excessively, cold weather',
    description: 'Persistent dry cough without productive expectoration, often due to Vata imbalance.',
  },
  {
    name: 'Kaphaja Kasa',
    localName: 'Productive Cough / Bronchitis',
    type: 'Respiratory',
    mainDosha: 'Kapha',
    commonMedicines: ['Ambroxol + Guaifenesin Syrup', 'Azithromycin 500mg', 'Salbutamol Inhaler 100mcg', 'Cetirizine 10mg', 'Paracetamol 650mg'],
    pathya: 'Light warm food, ginger, pepper, honey, steam inhalation, dry warm environment',
    apathya: 'Cold food, milk, banana, sweet food, cold environment, excess sleep',
    description: 'Cough with excessive mucus production indicating Kapha accumulation in respiratory tract.',
  },
  {
    name: 'Jwara',
    localName: 'Fever / Pyrexia',
    type: 'Infectious',
    mainDosha: 'Pitta',
    commonMedicines: ['Paracetamol 650mg', 'Ibuprofen 400mg', 'ORS (Oral Rehydration Salts)', 'Azithromycin 500mg', 'Cetirizine 10mg'],
    pathya: 'Complete rest, warm water, light easily digestible food, barley water, coconut water, pomegranate juice',
    apathya: 'Fasting, heavy food, cold food, cold water, physical exertion, cold bath, sun exposure',
    description: 'Elevated body temperature as immune response to infection or inflammation.',
  },
  {
    name: 'Grahani',
    localName: 'Irritable Bowel Syndrome / Malabsorption',
    type: 'Digestive',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Dicyclomine + Paracetamol', 'Loperamide 2mg', 'Probiotic Sachet', 'Metronidazole 400mg', 'Isabgol Husk (Psyllium)'],
    pathya: 'Old rice, pomegranate, buttermilk, bilva fruit, light digestible food, small frequent meals',
    apathya: 'Heavy food, fried food, raw vegetables, cold food, irregular meals, stress, alcohol',
    description: 'Digestive disorder with impaired absorption causing alternating diarrhea and constipation.',
  },
  {
    name: 'Mutrakrichra',
    localName: 'Urinary Tract Infection / Dysuria',
    type: 'Urinary',
    mainDosha: 'Pitta',
    commonMedicines: ['Nitrofurantoin 100mg', 'Ciprofloxacin 500mg', 'Potassium Citrate Syrup', 'Ofloxacin + Ornidazole', 'Paracetamol 650mg'],
    pathya: 'Plenty of water, coconut water, barley water, cooling foods, cucumber, coriander water',
    apathya: 'Spicy food, alcohol, holding urine, dehydration, excessive heat exposure',
    description: 'Painful urination with burning sensation due to infection or inflammation of urinary tract.',
  },
  {
    name: 'Asmari',
    localName: 'Urinary Calculi / Kidney Stones',
    type: 'Urinary',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Tamsulosin 0.4mg', 'Potassium Citrate Syrup', 'Diclofenac 50mg', 'Ciprofloxacin 500mg', 'Ondansetron 4mg'],
    pathya: 'High fluid intake (3+ litres/day), barley water, coconut water, horse gram soup, lemon water',
    apathya: 'Spinach, tomato, beetroot, excess salt, red meat, alcohol, dehydration, sedentary life',
    description: 'Formation of calculi (stones) in kidneys, ureter or bladder causing severe colic pain.',
  },
  {
    name: 'Agnimandya',
    localName: 'Indigestion / Low Digestive Fire',
    type: 'Digestive',
    mainDosha: 'Vata-Pitta-Kapha',
    commonMedicines: ['Pantoprazole 40mg', 'Domperidone 10mg', 'Antacid Gel (Magaldrate)', 'Dicyclomine + Paracetamol', 'Probiotic Sachet'],
    pathya: 'Light fresh food, ginger, lemon, warm water, small frequent meals, proper chewing',
    apathya: 'Heavy food, overeating, cold food, drinking water before/during meals, sleeping after meals',
    description: 'Decreased digestive capacity leading to incomplete digestion and accumulation of ama.',
  },
  {
    name: 'Atisara',
    localName: 'Diarrhea / Loose Motions',
    type: 'Digestive',
    mainDosha: 'Pitta-Vata',
    commonMedicines: ['ORS (Oral Rehydration Salts)', 'Loperamide 2mg', 'Ofloxacin + Ornidazole', 'Zinc Sulphate 50mg', 'Probiotic Sachet'],
    pathya: 'ORS, rice water, pomegranate juice, buttermilk, banana, tender coconut, rest',
    apathya: 'Heavy food, spicy food, fried items, cold food, milk, raw vegetables, stress',
    description: 'Frequent loose or watery stools causing dehydration and electrolyte imbalance.',
  },
  {
    name: 'Shotha',
    localName: 'Edema / Generalized Swelling',
    type: 'Systemic',
    mainDosha: 'Kapha',
    commonMedicines: ['Furosemide 40mg', 'Spironolactone 25mg', 'Hydrochlorothiazide 12.5mg', 'Telmisartan 40mg', 'Amlodipine 5mg'],
    pathya: 'Light food, low salt diet, barley, horse gram, dry ginger, bitter gourd, exercise',
    apathya: 'Salt, sweet food, cold food, sedentary lifestyle, cold water, milk, curd',
    description: 'Abnormal accumulation of fluid in tissues causing swelling of legs, face or abdomen.',
  },
  {
    name: 'Hridroga',
    localName: 'Cardiac Disorders / Heart Disease',
    type: 'Cardiac',
    mainDosha: 'Vata-Kapha',
    commonMedicines: ['Atorvastatin 10mg', 'Aspirin 75mg', 'Metoprolol 25mg', 'Ramipril 5mg', 'Clopidogrel 75mg'],
    pathya: 'Light diet, arjuna bark tea, pomegranate, garlic, ginger, walking, yoga, stress management',
    apathya: 'Heavy fatty food, excess salt, alcohol, smoking, stress, sedentary life, fried food',
    description: 'Disorders of the heart including hypertension, angina and cardiac arrhythmias.',
  },
  {
    name: 'Gridhrasi',
    localName: 'Sciatica / Lumbar Radiculopathy',
    type: 'Neurological',
    mainDosha: 'Vata',
    commonMedicines: ['Pregabalin 75mg', 'Aceclofenac 100mg', 'Mecobalamin 1500mcg', 'Diclofenac Gel 1%', 'Paracetamol 650mg'],
    pathya: 'Warm oil massage, gentle stretching, warm food, rest, Kati Basti therapy, warm compress',
    apathya: 'Cold food, sitting for long hours, bending suddenly, lifting heavy weight, cold exposure',
    description: 'Sciatic nerve pain radiating from lower back through buttock down the leg.',
  },
  {
    name: 'Vatavyadhi',
    localName: 'Neurological Disorders / Neuropathy',
    type: 'Neurological',
    mainDosha: 'Vata',
    commonMedicines: ['Mecobalamin 1500mcg', 'Gabapentin 300mg', 'Pregabalin 75mg', 'Vitamin B-Complex', 'Amitriptyline 10mg'],
    pathya: 'Warm oil massage (Abhyanga), warm food, adequate rest, meditation, yoga, warm milk',
    apathya: 'Cold food, fasting, excessive exertion, cold exposure, irregular sleep, stress',
    description: 'Disorders caused by Vata imbalance affecting nervous system and movement.',
  },
  {
    name: 'Udarda',
    localName: 'Urticaria / Hives / Allergic Rash',
    type: 'Dermatological',
    mainDosha: 'Pitta-Kapha',
    commonMedicines: ['Levocetirizine 5mg', 'Fexofenadine 120mg', 'Cetirizine 10mg', 'Calamine Lotion', 'Prednisolone 10mg'],
    pathya: 'Anti-allergic foods, coconut, pomegranate, turmeric milk, neem juice, cooling diet',
    apathya: 'Seafood, milk + fish combination, incompatible foods, alcohol, spicy food, allergens',
    description: 'Allergic skin reaction with itchy raised welts (hives) that appear and disappear.',
  },
  {
    name: 'Raktapitta',
    localName: 'Bleeding Disorders / Hemorrhagic Conditions',
    type: 'Hematological',
    mainDosha: 'Pitta',
    commonMedicines: ['Tranexamic Acid 500mg', 'Ethamsylate 500mg', 'Vitamin C 500mg', 'Ferrous Ascorbate + Folic Acid', 'Vitamin B-Complex'],
    pathya: 'Cooling foods, pomegranate, coconut water, milk, ghee, sugarcane juice, rest',
    apathya: 'Spicy hot food, alcohol, sun exposure, physical exertion, sour food, sesame',
    description: 'Bleeding from various body openings due to elevated Pitta affecting blood.',
  },
  {
    name: 'Pradara',
    localName: 'Leucorrhoea / Vaginal Discharge',
    type: 'Gynecological',
    mainDosha: 'Kapha-Pitta',
    commonMedicines: ['Clotrimazole Vaginal Tablet', 'Fluconazole 150mg', 'Metronidazole 400mg', 'Ofloxacin + Ornidazole', 'Multivitamin + Multimineral'],
    pathya: 'Light diet, hygiene, curd rice, pomegranate, astringent foods, yoga, adequate rest',
    apathya: 'Sour foods, fermented food, sweet food, excess sitting, stress, poor hygiene',
    description: 'Excessive white or colored vaginal discharge indicating reproductive tract imbalance.',
  },
  {
    name: 'Artava Kshaya',
    localName: 'PCOS / Oligomenorrhea / Scanty Periods',
    type: 'Gynecological',
    mainDosha: 'Vata-Kapha',
    commonMedicines: ['Metformin 500mg', 'Norethisterone 5mg', 'Vitamin D3 60000 IU', 'Folic Acid 5mg', 'Multivitamin + Multimineral'],
    pathya: 'Warm foods, sesame, castor oil therapy, yoga, stress management, regular sleep cycle',
    apathya: 'Cold food, suppressing natural urges, stress, sedentary lifestyle, excessive exercise',
    description: 'Scanty, irregular or absent menstruation due to hormonal imbalance.',
  },
  {
    name: 'Shukrameha',
    localName: 'Male Reproductive Disorders / Sexual Debility',
    type: 'Reproductive',
    mainDosha: 'Vata',
    commonMedicines: ['Sildenafil 50mg', 'Zinc Sulphate 50mg', 'Multivitamin + Multimineral', 'Vitamin B-Complex', 'Mecobalamin 1500mcg'],
    pathya: 'Milk, ghee, almonds, dates, sesame seeds, adequate rest, meditation, yoga',
    apathya: 'Excessive sexual activity, alcohol, smoking, stress, irregular sleep, fasting',
    description: 'Male reproductive disorders including premature ejaculation and low sperm count.',
  },
  {
    name: 'Vatarakta',
    localName: 'Gout / Hyperuricemia',
    type: 'Musculoskeletal',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Febuxostat 40mg', 'Allopurinol 100mg', 'Colchicine 0.5mg', 'Naproxen 250mg', 'Paracetamol 650mg'],
    pathya: 'Coconut water, pomegranate, cherry juice, plenty of water, alkaline foods, rest',
    apathya: 'Red meat, seafood, alcohol, lentils, spinach, cauliflower, tomato, dehydration',
    description: 'Inflammatory arthritis caused by uric acid crystal deposition in joints.',
  },
  {
    name: 'Kasa-Shwasa',
    localName: 'Cough with Breathlessness / Upper Respiratory Infection',
    type: 'Respiratory',
    mainDosha: 'Kapha-Vata',
    commonMedicines: ['Azithromycin 500mg', 'Ambroxol + Guaifenesin Syrup', 'Levocetirizine 5mg', 'Paracetamol 650mg', 'Salbutamol Inhaler 100mcg'],
    pathya: 'Warm foods, ginger-honey-lemon tea, steam inhalation, tulsi, nasal irrigation, rest',
    apathya: 'Cold food and drinks, dairy, banana, dust, cold weather, smoking, allergens',
    description: 'Combined respiratory condition with productive cough and difficulty breathing.',
  },
  {
    name: 'Agnisara',
    localName: 'Obesity / Weight Management',
    type: 'Metabolic',
    mainDosha: 'Kapha',
    commonMedicines: ['Metformin 500mg', 'Orlistat 120mg', 'Atorvastatin 10mg', 'Multivitamin + Multimineral', 'Vitamin D3 60000 IU'],
    pathya: 'Low carb diet, barley, horse gram, bitter vegetables, warm water with honey-lemon, exercise',
    apathya: 'Sugar, sweets, rice, potato, excess eating, sedentary lifestyle, excess sleep, cold food',
    description: 'Excessive accumulation of body fat (Meda dhatu) leading to weight gain and metabolic issues.',
  },
  {
    name: 'Unmada',
    localName: 'Anxiety / Depression / Mental Disorders',
    type: 'Psychiatric',
    mainDosha: 'Vata-Pitta',
    commonMedicines: ['Escitalopram 10mg', 'Sertraline 50mg', 'Alprazolam 0.25mg', 'Clonazepam 0.5mg', 'Melatonin 3mg'],
    pathya: 'Meditation, yoga, pranayama, warm milk with brahmi, regular sleep, social support',
    apathya: 'Stress, irregular lifestyle, excess screen time, alcohol, stimulants, isolation',
    description: 'Mental disturbances including anxiety, depression, mood disorders and memory issues.',
  },
];

// ─── SEED FUNCTION ────────────────────────────────────────────────────────────
async function seed() {
  console.log('🌱 Connecting to MongoDB Atlas...');
  await mongoose.connect(MONGODB_URI, { dbName: 'ayurclinic' });
  console.log('✅ Connected — database: ayurclinic\n');

  // ── Seed Medicines ──
  console.log('💊 Seeding medicines...');
  let medAdded = 0, medSkipped = 0;
  for (const med of MEDICINES) {
    const exists = await Inventory.findOne({ medicineName: med.medicineName });
    if (exists) { medSkipped++; continue; }
    await new Inventory(med).save();
    medAdded++;
  }
  console.log(`   ✅ Medicines: ${medAdded} added, ${medSkipped} already existed`);
  console.log(`   📦 Total medicines in DB: ${await Inventory.countDocuments()}\n`);

  // ── Seed Diseases ──
  console.log('🏥 Seeding diseases...');
  let diseaseAdded = 0, diseaseSkipped = 0;
  for (const disease of DISEASES) {
    const exists = await Disease.findOne({ name: disease.name });
    if (exists) { diseaseSkipped++; continue; }
    await new Disease(disease).save();
    diseaseAdded++;
  }
  console.log(`   ✅ Diseases: ${diseaseAdded} added, ${diseaseSkipped} already existed`);
  console.log(`   📋 Total diseases in DB: ${await Disease.countDocuments()}\n`);

  console.log('🎉 Seeding complete!');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err.message);
  process.exit(1);
});
