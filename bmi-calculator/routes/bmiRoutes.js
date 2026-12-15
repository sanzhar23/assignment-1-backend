const express = require('express');
const path = require('path');
const router = express.Router();

// главная страница, отдаем форму
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});

// сюда приходят вес и рост, тут считаем bmi
router.post('/calculate-bmi', (req, res) => {
  // данные могут прийти строкой, поэтому переводим в число
  const weight = parseFloat(req.body.weight);
  const height = parseFloat(req.body.height);

  // проверка на сервере тоже нужна, на клиенте ее можно обойти
  if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
    return res.status(400).json({
      error: 'Please enter valid positive numbers for both weight and height.'
    });
  }

  // формула: вес / рост в квадрате (рост в метрах)
  const bmiValue = weight / (height * height);
  // округляем до 1 знака, toFixed дает строку поэтому Number
  const bmiRounded = Number(bmiValue.toFixed(1));

  let category = '';
  let statusClass = ''; // класс для css, от него зависит цвет

  // сравниваем округленное число, чтобы категория совпадала с тем что видит юзер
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

  // отправляем результат обратно в json
  res.json({
    bmi: bmiRounded,
    category,
    statusClass
  });
});

module.exports = router;