const mongoose = require("mongoose");

const uri = "mongodb+srv://Sumathi:Sumathi13@cluster0.gl4zixz.mongodb.net/mini-crm?retryWrites=true&w=majority";

mongoose.connect(uri)
  .then(() => {
    console.log("✅ Connected successfully");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection failed:", err.message);
    process.exit(1);
  });
