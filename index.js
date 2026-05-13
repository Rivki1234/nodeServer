const express = require('express');
const axios = require('axios');

const app = express();
const PORT = process.env.PORT || 3000;

const RENDER_API_KEY = process.env.RENDER_API_KEY;

app.get('/services', async (req, res) => {
    try {
        const response = await axios.get('https://api.render.com/v1/services', {
            headers: {
                'Authorization': `Bearer ${RENDER_API_KEY}`,
                'Accept': 'application/json'
            }
        });
        
        res.json(response.data);
    } catch (err) {
        console.error('Error details:', err.response ? err.response.data : err.message);
        res.status(500).json({ error: 'Failed to fetch services from Render' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});