const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Lead = require("./models/Lead");
const User = require("./models/User");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const sampleLeads = [
  { name: "Alice Johnson", email: "alice@example.com", phone: "555-0101", source: "Website", status: "new", company: "TechCorp", notes: [{ text: "Interested in our new product" }] },
  { name: "Bob Smith", email: "bob@example.com", phone: "555-0102", source: "LinkedIn", status: "contacted", company: "DevSolutions", notes: [{ text: "Sent initial outreach email" }] },
  { name: "Charlie Davis", email: "charlie@example.com", phone: "555-0103", source: "Referral", status: "converted", company: "DesignHub", notes: [{ text: "Signed the contract today!" }] },
  { name: "Diana Prince", email: "diana@example.com", phone: "555-0104", source: "Cold Email", status: "lost", company: "WonderWeb", notes: [{ text: "Budget too low right now" }] },
  { name: "Evan Wright", email: "evan@example.com", phone: "555-0105", source: "Website", status: "new", company: "WrightCo", notes: [] },
  { name: "Fiona Gallagher", email: "fiona@example.com", phone: "555-0106", source: "Other", status: "contacted", company: "Gallagher Inc", notes: [{ text: "Follow up next week" }] },
  { name: "George Miller", email: "george@example.com", phone: "555-0107", source: "LinkedIn", status: "converted", company: "Miller Logic", notes: [{ text: "Closed the deal, starting onboarding" }] }
];

const seedDatabase = async () => {
  try {
    // Clear existing leads (optional, keeps it clean)
    await Lead.deleteMany();
    console.log("Existing leads removed");

    // Insert sample leads
    await Lead.insertMany(sampleLeads);
    console.log("Sample leads added successfully!");

    process.exit();
  } catch (error) {
    console.error("Error with seeding data:", error);
    process.exit(1);
  }
};

seedDatabase();
