import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    phone: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      enum: ['INDIVIDUAL', 'PROVIDER', 'NGO', 'DELIVERY_PARTNER', 'ADMIN'],
      default: 'INDIVIDUAL',
      required: true
    },
    profileImage: { type: String, default: '' },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point'
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [78.1460, 11.6643] // Default Salem / TN coords
      },
      address: { type: String, default: '' },
      city: { type: String, default: 'Salem' },
      state: { type: String, default: 'Tamil Nadu' },
      pincode: { type: String, default: '636001' }
    },
    organizationDetails: {
      organizationName: { type: String, default: '' },
      organizationType: { type: String, default: '' },
      registrationNumber: { type: String, default: '' },
      address: { type: String, default: '' },
      verificationDocs: [{ type: String }]
    },
    vehicleDetails: {
      vehicleType: { type: String, default: '' }, // Bike, Scooter, Van, Auto
      vehicleNumber: { type: String, default: '' },
      identityDocument: { type: String, default: '' }
    },
    isVerified: { type: Boolean, default: false },
    verificationStatus: {
      type: String,
      enum: ['UNVERIFIED', 'PENDING', 'VERIFIED', 'REJECTED'],
      default: 'UNVERIFIED'
    },
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

userSchema.index({ location: '2dsphere' });

export default mongoose.model('User', userSchema);
