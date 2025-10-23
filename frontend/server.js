const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// a simple route that calls backend API
app.get('/hello', async (req, res) => {
  try {
    const resp = await axios.get(process.env.BACKEND_URL || 'http://localhost:5000/api/hello');
    res.json(resp.data);
  } catch (err) {
    res.status(500).json({ error: 'failed to call backend', details: err.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log('Express frontend listening on port', process.env.PORT || 3000);
});
