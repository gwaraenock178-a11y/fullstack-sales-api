const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// In-memory data store
let salesData = [
  { id: 1, month: 'January', revenue: 245000, growth: 5.2 },
  { id: 2, month: 'February', revenue: 278000, growth: 13.5 },
  { id: 3, month: 'March', revenue: 312000, growth: 12.2 },
  { id: 4, month: 'April', revenue: 298000, growth: -4.5 },
  { id: 5, month: 'May', revenue: 345000, growth: 15.8 },
];

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.get('/api/sales', (req, res) => {
  res.json({ data: salesData, total: salesData.length });
});

app.get('/api/sales/:id', (req, res) => {
  const item = salesData.find(i => i.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Sales record not found' });
  }
  res.json(item);
});

app.post('/api/sales', (req, res) => {
  const newItem = {
    id: salesData.length + 1,
    ...req.body
  };
  salesData.push(newItem);
  res.status(201).json(newItem);
});

app.put('/api/sales/:id', (req, res) => {
  const index = salesData.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Sales record not found' });
  }
  salesData[index] = { ...salesData[index], ...req.body };
  res.json(salesData[index]);
});

app.delete('/api/sales/:id', (req, res) => {
  const index = salesData.findIndex(i => i.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Sales record not found' });
  }
  salesData.splice(index, 1);
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api/sales`);
});