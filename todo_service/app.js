const express = require('express');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const todoRoutes = require('./routes/todoRoutes');

const app = express();

app.use(express.json());
app.use(bodyParser.json());

app.use('/api/todos', todoRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Todo service running on port ${PORT}`);
});