const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, default: '' },
  name: { type: String, trim: true, default: '' },
  role: { type: String, enum: ['admin', 'trainer', 'member'], default: 'member', index: true },
  authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
  googleId: { type: String, default: '' },
  isEmailVerified: { type: Boolean, default: false },
  verificationCode: { type: String, default: null },
  verificationCodeExpiresAt: { type: Date, default: null },
  resetCode: { type: String, default: null },
  resetCodeExpiresAt: { type: Date, default: null },
  memberType: { type: String, enum: ['normal', 'premium'], default: 'normal' },
  onboardingCompleted: { type: Boolean, default: false },
  assignedTrainerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  points: { type: Number, default: 0 },
  totalLeaveBalance: { type: Number, default: 0 },
  usedLeaveBalance: { type: Number, default: 0 },
}, { timestamps: true, strict: false });

module.exports = mongoose.model('User', userSchema);
