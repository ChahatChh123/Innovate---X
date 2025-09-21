const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(bodyParser.json());
app.use(express.static('.'));

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

app.post('/api/recommend', async (req, res) => {
  const { industry, location, stage } = req.body;
  const prompt = `
    Recommend 3 innovative startups for a user interested in:
    - Industry: ${industry}
    - Location: ${location}
    - Stage: ${stage}
    For each, provide a name, a one-line description, and why it matches the user's preferences.
  `;

  try {
    const response = await axios.post(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=' + GEMINI_API_KEY,
      {
        contents: [{ parts: [{ text: prompt }] }]
      }
    );
    const recommendations = response.data.candidates[0].content.parts[0].text;
    res.json({ recommendations });
  } catch (error) {
    res.status(500).json({ error: 'Failed to get recommendations.' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));

/*
============================
How to Run the Workflow
============================
1. Install dependencies:
   npm install express body-parser axios dotenv

2. Create a .env file in the project root with this line:
   GEMINI_API_KEY=your_actual_gemini_api_key_here

3. Make sure your login.html (with the form and JS code) is in the same folder as server.js.

4. Start the server:
   node server.js

5. Open http://localhost:3000/login.html in your browser.

6. Fill the form and submit to get AI-powered startup recommendations!
*/
