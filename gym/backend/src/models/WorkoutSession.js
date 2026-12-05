const mongoose = require('mongoose');

const workoutSessionSchema = new mongoose.Schema({
  memberId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  equipmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Equipment', default: null },
  equipmentName: { type: String, default: '' },
  equipmentCategory: { type: String, default: 'Other' },
  workoutPlanId: { type: mongoose.Schema.Types.ObjectId, ref: 'WorkoutPlan', default: null },
  planExerciseId: { type: String, default: null },
  linkedExerciseName: { type: String, default: '' },
  startTime: { type: Date, default: Date.now },
  endTime: { type: Date, default: null },
  status: { type: String, enum: ['active', 'paused', 'completed'], default: 'active' },
  frontendElapsedSeconds: { type: Number, default: 0 },
  durationSeconds: { type: Number, default: 0 },
  durationMinutes: { type: Number, default: 0 },
  performanceMetrics: { type: mongoose.Schema.Types.Mixed, default: {} },
}, { timestamps: true });

module.exports = mongoose.model('WorkoutSession', workoutSessionSchema);
