import mongoose from 'mongoose';

const imageSchema = new mongoose.Schema({
  url: { type: String, required: true },
  public_id: { type: String, required: true }
}, { _id: false });

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  price: { type: Number, required: true, default: 0 },
  category: { type: String, default: 'General' },
  brand: { type: String, default: '' },
  rating: { type: Number, default: 0 },
  ecoPoints: { type: Number, default: 0 },
  image: { type: imageSchema, required: true },
  createdAt: { type: Date, default: Date.now }
});

productSchema.index({ name: 'text', description: 'text', category: 'text', brand: 'text' });

export default mongoose.model('Product', productSchema);
