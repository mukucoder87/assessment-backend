require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors()); 
app.use(express.json()); 

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB successfully'))
  .catch((err) => console.error('MongoDB connection error:', err));

const assessmentSchema = new mongoose.Schema({
  locationId: { type: String, required: true },
  observations: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  processedStatus: { type: String, default: 'Pending' } 
});

const Assessment = mongoose.model('Assessment', assessmentSchema);

app.post('/api/assessments', async (req, res) => {
  try {
    const { locationId, observations, timestamp } = req.body;
    
    console.log(`Processing incoming data for Zone: ${locationId}`);

    const newAssessment = new Assessment({
      locationId,
      observations,
      timestamp: timestamp || new Date()
    });

    const savedData = await newAssessment.save();

    res.status(201).json({
      message: 'Data transmitted and secured successfully',
      id: savedData._id
    });

  } catch (error) {
    console.error('Error saving assessment:', error);
    res.status(500).json({ message: 'Internal Server Error during transmission' });
  }
});

app.listen(PORT, () => {
  console.log(`Secure backend server running on port ${PORT}`);
});