import mongoose from "mongoose";

const ratingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  teamId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// 🚫 ONE USER → ONE TEAM → ONE VOTE
ratingSchema.index({ userId: 1, teamId: 1 }, { unique: true });

export default mongoose.model("Rating", ratingSchema);
