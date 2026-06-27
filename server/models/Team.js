import mongoose from "mongoose";

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true
  },
  members: {
    type: [String],
    required: true
  },
  isVisible: {
    type: Boolean,
    default: false
  },
  ratingOpen: {
    type: Boolean,
    default: true
  }
});

export default mongoose.model("Team", teamSchema);
