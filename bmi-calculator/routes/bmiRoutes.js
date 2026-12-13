const express = require('express');
const path = require('path');
const router = express.Router();

router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

router.post('/calculate-bmi', (req, res) => {
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    return res.status(400).json({
      error: 'Please enter valid positive numbers for both weight and height.'
    });
  }

  const bmiValue = weight / (height * height);
  const bmiRounded = Number(bmiValue.toFixed(1));

  let category = '';
  let statusClass = '';

  if (bmiRounded < 18.5) {
    category = 'Underweight';
    statusClass = 'underweight';
  } else if (bmiRounded < 25) {
    category = 'Normal weight';
    statusClass = 'normal';
  } else if (bmiRounded < 30) {
    category = 'Overweight';
    statusClass = 'overweight';
  } else {
    category = 'Obese';
    statusClass = 'obese';
  }

  res.json({
    bmi: bmiRounded,
    category,
    statusClass
  });
});

module.exports = router;