import mongoose from "mongoose";

const skillTopicSchema = new mongoose.Schema(
  {
    skill: {
      type: String,
      required: true,
      trim: true
    },
    topics: {
      type: [String],
      default: []
    }
  },
  { _id: false }
);

const schema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 80
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 8,
    select: false
  },
  college: {
    type: String,
    trim: true,
    default: ""
  },
  course: {
    type: String,
    trim: true,
    default: ""
  },
  year: {
    type: String,
    trim: true,
    default: ""
  },

  // Existing skills remain unchanged
  teachSkills: [{ type: String, trim: true }],
  learnSkills: [{ type: String, trim: true }],

  // New topics field
  skillTopics: {
    type: [skillTopicSchema],
    default: []
  }

}, { timestamps: true });

schema.index({
  name: "text",
  teachSkills: "text",
  learnSkills: "text"
});

export default mongoose.model("User", schema);
