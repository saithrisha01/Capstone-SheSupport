
const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Women Rights",
        "Government Schemes",
        "Helplines",
        "Support Organizations"
      ]
    },
    description: {
      type: String,
      required: true
    },
    contactNumber: {
      type: String,
      default: ""
    },
    websiteLink: {
      type: String,
      default: ""
    },
    dateAdded: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resource", resourceSchema);
