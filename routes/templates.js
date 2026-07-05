import { Router } from 'express';
import Template from '../models/Template.js';
import { verifyToken } from '../middleware/auth.js';

const router = Router();
router.use(verifyToken);

// 10 seed templates — inserted with isSystem:true on first ever GET so a new
// clinic isn't staring at an empty screen. System templates can still be
// edited or deleted like any other; they're just here to bootstrap.
const DEFAULTS = [
  { key: 'amlapitta', emoji: '🌶️', name: 'Acidity',       sanskrit: 'Amlapitta',
    diagnosis: 'Amlapitta (Acidity)',
    medicines: [
      { name: 'Avipattikar Churna', timing: 'After food', anupan: 'Warm water', days: 15 },
      { name: 'Kamdudha Ras',       timing: 'After food', anupan: 'Warm water', days: 15 },
    ],
    pathya:  'Light meals, warm water, cooked vegetables, ripe sweet fruits, cow ghee',
    apathya: 'Spicy food, fried food, fermented food, curd, coffee, alcohol, late-night meals',
    followUpDays: 15 },
  { key: 'sandhivata', emoji: '💢', name: 'Joint pain',     sanskrit: 'Sandhivata',
    diagnosis: 'Sandhivata (Osteoarthritis)',
    medicines: [
      { name: 'Yograj Guggulu',    timing: 'After food', anupan: 'Warm water', days: 30 },
      { name: 'Mahanarayan Oil',   timing: 'External',   anupan: '',           days: 30 },
    ],
    pathya:  'Warm oil massage, gentle exercise, warm baths, sesame oil, ginger tea',
    apathya: 'Cold water baths, exposure to cold wind, heavy weights, prolonged standing',
    followUpDays: 30 },
  { key: 'jwara', emoji: '🤒', name: 'Fever',           sanskrit: 'Jwara',
    diagnosis: 'Jwara (Fever)',
    medicines: [
      { name: 'Sanjivani Vati',       timing: 'Before food', anupan: 'Warm water', days: 3 },
      { name: 'Tribhuvan Kirti Ras',  timing: 'Before food', anupan: 'Warm water', days: 3 },
      { name: 'Sudarshan Churna',     timing: 'Before food', anupan: 'Warm water', days: 5 },
    ],
    pathya:  'Complete rest, warm liquids, light khichdi, plenty of fluids, tulsi tea',
    apathya: 'Cold food, heavy meals, exposure to cold, sun exposure, exertion',
    followUpDays: 3 },
  { key: 'kasa', emoji: '🌬️', name: 'Cough',           sanskrit: 'Kasa',
    diagnosis: 'Kasa (Cough)',
    medicines: [
      { name: 'Sitopaladi Churna', timing: 'After food', anupan: 'Honey', days: 7 },
      { name: 'Talisadi Churna',   timing: 'After food', anupan: 'Honey', days: 7 },
    ],
    pathya:  'Warm water, warm soups, ginger tea, turmeric milk, steam inhalation',
    apathya: 'Cold drinks, ice cream, curd at night, exposure to cold, fried food',
    followUpDays: 7 },
  { key: 'pratishyaya', emoji: '🤧', name: 'Cold',      sanskrit: 'Pratishyaya',
    diagnosis: 'Pratishyaya (Common Cold)',
    medicines: [
      { name: 'Sitopaladi Churna', timing: 'After food',           anupan: 'Honey', days: 7 },
      { name: 'Anu Taila',         timing: 'Nasya (nasal drops)',  anupan: '',      days: 7 },
    ],
    pathya:  'Warm water, steam inhalation, rest, tulsi-ginger tea',
    apathya: 'Cold water, exposure to cold wind, spicy food, dairy',
    followUpDays: 7 },
  { key: 'vibandha', emoji: '🚽', name: 'Constipation', sanskrit: 'Vibandha',
    diagnosis: 'Vibandha (Constipation)',
    medicines: [
      { name: 'Triphala Churna',       timing: 'At bedtime', anupan: 'Warm water', days: 15 },
      { name: 'Avipattikar Churna',    timing: 'After food', anupan: 'Warm water', days: 15 },
    ],
    pathya:  'Fibrous food, warm water, physical activity, cow ghee, soaked raisins',
    apathya: 'Dry food, refined food, prolonged sitting, holding urges, stress',
    followUpDays: 15 },
  { key: 'anidra', emoji: '😴', name: 'Insomnia',       sanskrit: 'Anidra',
    diagnosis: 'Anidra (Insomnia)',
    medicines: [
      { name: 'Ashwagandha Churna', timing: 'At bedtime', anupan: 'Warm milk', days: 30 },
      { name: 'Brahmi Vati',        timing: 'At bedtime', anupan: 'Warm milk', days: 30 },
    ],
    pathya:  'Warm milk before bed, regular sleep schedule, oil head massage, quiet room',
    apathya: 'Caffeine after noon, screen time before bed, heavy dinner, stress',
    followUpDays: 30 },
  { key: 'madhumeha', emoji: '🩺', name: 'Diabetes',    sanskrit: 'Madhumeha',
    diagnosis: 'Madhumeha (Diabetes Mellitus)',
    medicines: [
      { name: 'Madhunashini Vati',   timing: 'Before food', anupan: 'Warm water', days: 30 },
      { name: 'Chandraprabha Vati',  timing: 'After food',  anupan: 'Warm water', days: 30 },
    ],
    pathya:  'Bitter vegetables, karela, whole grains, daily walk, jamun',
    apathya: 'Sugar, sweets, refined flour, white rice, potatoes, sedentary lifestyle',
    followUpDays: 30 },
  { key: 'kushta', emoji: '🌿', name: 'Skin',           sanskrit: 'Kushta',
    diagnosis: 'Kushta (Skin Disorder)',
    medicines: [
      { name: 'Manjishthadi Kwath', timing: 'Before food', anupan: 'Warm water', days: 30 },
      { name: 'Kaishore Guggulu',   timing: 'After food',  anupan: 'Warm water', days: 30 },
    ],
    pathya:  'Neem, turmeric, bitter vegetables, plenty of water, cotton clothing',
    apathya: 'Salty food, curd at night, non-veg, excess sun exposure, harsh soaps',
    followUpDays: 30 },
  { key: 'shirashool', emoji: '🤕', name: 'Headache',   sanskrit: 'Shirashool',
    diagnosis: 'Shirashool (Headache)',
    medicines: [
      { name: 'Godanti Bhasma',      timing: 'After food', anupan: 'Warm water', days: 7 },
      { name: 'Shankhpushpi Syrup',  timing: 'After food', anupan: '',           days: 7 },
    ],
    pathya:  'Rest in dark quiet room, hydration, oil head massage, regular meals',
    apathya: 'Bright light, excess screen time, stress, spicy food, skipping meals',
    followUpDays: 7 },
];

async function ensureDefaults() {
  const count = await Template.estimatedDocumentCount();
  if (count === 0) {
    await Template.insertMany(DEFAULTS.map(d => ({ ...d, isSystem: true })));
  }
}

router.get('/', async (req, res) => {
  try {
    await ensureDefaults();
    const list = await Template.find().sort({ isSystem: -1, name: 1 });
    res.json(list);
  } catch (err) {
    console.error('GET /templates error:', err);
    res.status(500).json({ error: 'Failed to fetch templates' });
  }
});

router.post('/', async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.name) return res.status(400).json({ error: 'Name is required' });
    const key = (body.key || body.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'template';
    const t = new Template({
      key,
      emoji:        body.emoji || '📋',
      name:         body.name,
      sanskrit:     body.sanskrit || '',
      diagnosis:    body.diagnosis || '',
      medicines:    Array.isArray(body.medicines) ? body.medicines : [],
      pathya:       body.pathya || '',
      apathya:      body.apathya || '',
      followUpDays: Number(body.followUpDays) || 7,
      createdBy:    req.user?.uid || '',
      isSystem:     false,
    });
    await t.save();
    res.status(201).json(t);
  } catch (err) {
    console.error('POST /templates error:', err);
    res.status(500).json({ error: 'Failed to create template' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const patch = { ...req.body };
    // Never let clients flip isSystem via update; and never overwrite createdBy
    delete patch.isSystem;
    delete patch.createdBy;
    if (patch.followUpDays != null) patch.followUpDays = Number(patch.followUpDays);
    const t = await Template.findByIdAndUpdate(req.params.id, patch, { new: true, runValidators: true });
    if (!t) return res.status(404).json({ error: 'Template not found' });
    res.json(t);
  } catch (err) {
    console.error('PUT /templates error:', err);
    res.status(500).json({ error: 'Failed to update template' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const t = await Template.findByIdAndDelete(req.params.id);
    if (!t) return res.status(404).json({ error: 'Template not found' });
    res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /templates error:', err);
    res.status(500).json({ error: 'Failed to delete template' });
  }
});

export default router;
