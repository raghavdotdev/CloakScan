const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const { analyze } = require('./scripts/analyze'); // Import the analyze function

app.use(require('cors')());
app.use(express.json());

app.post('/api/links/analyze', async (req, res) => {
  const { url } = req.body;

  if (!url) return res.status(400).json({ error: 'URL is required' });

  try {
    const analysisResults = await analyze(url); // Use the imported analyze function
    res.json({ results: analysisResults });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to analyze URL' });
  }
});

app.get('/', (req, res) => {
  res.send('CloakScan Backend is working 🚀');
});

// Vercel imports the app; running `npm start` locally starts a server.
if (require.main === module) {
  app.listen(port, () => console.log(`CloakScan backend listening on http://localhost:${port}`));
}

module.exports = app;
