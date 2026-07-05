import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
  {
    name:   { type: String, required: true, trim: true },
    timing: { type: String, default: '' },
    anupan: { type: String, default: '' },
    days:   { type: Number, default: 7, min: 1, max: 365 },
  },
  { _id: false }
);

const templateSchema = new mongoose.Schema(
  {
    key:          { type: String, required: true, trim: true },
    emoji:        { type: String, default: '📋' },
    name:         { type: String, required: true, trim: true },
    sanskrit:     { type: String, default: '' },
    diagnosis:    { type: String, default: '' },
    medicines:    { type: [medicineSchema], default: [] },
    pathya:       { type: String, default: '' },
    apathya:      { type: String, default: '' },
    followUpDays: { type: Number, default: 7, min: 1, max: 365 },
    createdBy:    { type: String, default: '' },
    isSystem:     { type: Boolean, default: false },
  },
  { timestamps: true }
);

templateSchema.index({ key: 1 });

export default mongoose.model('Template', templateSchema);
