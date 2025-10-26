// server/src/models/codingGoal.model.js
import mongoose, { Schema } from "mongoose";

const codingGoalSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    goalType: {
      type: String,
      // Define types based on potential tracking metrics
      enum: ["commit_streak", "repo_count", "star_count", "language_mastery", "learning_goal"],
      required: true,
    },
    targetValue: { // e.g., 30 for 30-day streak, 100 for star count
      type: Schema.Types.Mixed,
      required: true,
    },
    currentValue: { // dynamically updated from latest snapshot/history
      type: Schema.Types.Mixed,
      default: 0,
    },
    isCompleted: {
      type: Boolean,
      default: false,
    },
    progressPercent: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },
    startDate: {
      type: Date,
      default: Date.now,
    },
    completionDate: {
      type: Date,
    },
  },
  { timestamps: true }
);

codingGoalSchema.index({ user: 1, isCompleted: 1 });

export const CodingGoal = mongoose.model("CodingGoal", codingGoalSchema);
