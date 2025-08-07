const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/productivity-tracker', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log(' MongoDB connected'))
.catch((err) => console.error('MongoDB error:', err));

// Schema & Model
const TimeSchema = new mongoose.Schema({
  domain: String,
  timeSpent: Number,
  date: { type: Date, default: Date.now }
});

const TimeEntry = mongoose.model('TimeEntry', TimeSchema);


// 🔍 Classification Map
const domainCategories = {
  "github.com": "productive",
  "stackoverflow.com": "productive",
  "leetcode.com": "productive",
  "chat.openai.com": "productive",
  "youtube.com": "unproductive",
  "facebook.com": "unproductive",
  "instagram.com": "unproductive",
  "netflix.com": "unproductive",
  "twitter.com": "unproductive"
};


// Routes
app.post('/api/time', async (req, res) => {
  try {
    const { domain, timeSpent } = req.body;
    if (!domain || !timeSpent) {
      return res.status(400).json({ error: 'Invalid data' });
    }

    await TimeEntry.findOneAndUpdate(
      { domain },
      { $inc: { timeSpent } },
      { upsert: true, new: true }
    );

    res.status(201).json({ message: 'Time updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to save time' });
  }
});

   

// Weekly Report Route
app.get('/api/report/weekly', async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const entries = await TimeEntry.aggregate([
      {
        $match: {
          date: { $gte: sevenDaysAgo }
        }
      },
      {
        $group: {
          _id: "$domain",
          totalTime: { $sum: "$timeSpent" }
        }
      },
      {
        $sort: { totalTime: -1 }
      }
    ]);

    const withCategory = entries.map(entry => ({
      domain: entry._id,
      totalTime: entry.totalTime,
      category: domainCategories[entry._id] || "neutral"
    }));

    res.json(withCategory);
  } catch (err) {
    res.status(500).json({ error: 'Failed to generate report' });
  }
});



// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
