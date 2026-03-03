const express = require('express');
const cors = require('cors');
const createDatabase = require('./db');
const fruitRoutes = require('./routes/fruit.routes');

const app = express();
const PORT = process.env.PORT || 5000;

const db = createDatabase();

app.use(cors());
app.use(express.json());

app.use('/fruit', fruitRoutes(db));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = { app, db };
