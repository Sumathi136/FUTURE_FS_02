const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, default: "" },
  source: {
    type: String,
    enum: ["Website", "LinkedIn", "Referral", "Cold Email", "Other"],
    default: "Website",
  },
  status: {
    type: String,
    enum: ["new", "contacted", "converted", "lost"],
    default: "new",
  },
  notes: [noteSchema],
  company: { type: String, default: "" },
  assignedTo: { type: String, default: "Admin" },
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);