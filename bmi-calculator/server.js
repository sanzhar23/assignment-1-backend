const express = require('express');
const path = require('path');
const bmiRoutes = require('./routes/bmiRoutes'); // наши роуты из отдельного файла

const app = express();
const PORT = 3000;

// чтобы читать данные из формы и из json, без этого req.body будет пустой
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
// раздаем файлы из папки public (html, css)
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

// запускаем сервер на порту 3000
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});