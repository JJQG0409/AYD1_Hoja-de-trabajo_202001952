const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.json({
    nombre: 'Jose Javier Quan Garcia',
    cancion_favorita: 'Zero - Imagine Dragons'
  });
});

app.listen(PORT, () => console.log(`API en http://localhost:${PORT}`));