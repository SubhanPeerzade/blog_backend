const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Attempt to drop stale username index if it exists (legacy migrations)
    try {
      const users = mongoose.connection.db.collection('users');
      const indexes = await users.indexes();
      const hasUsernameIdx = indexes.some(i => i.name === 'username_1');
      if (hasUsernameIdx) {
        await users.dropIndex('username_1');
        console.log('Dropped stale users.username_1 index');
      }
    } catch (idxErr) {
      // Non-fatal; log and continue
      console.warn('Index check/drop skipped:', idxErr.message);
    }
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
};

module.exports = connectDB;
