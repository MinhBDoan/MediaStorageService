const express = require('express');
const app = express();

app.use(express.json());

// Temporary memory storage for medias
let mediaStorage = {};

// STORE media reference
app.post('/media', (req, res) => {
    const { mediaId, mediaPath, mediaType } = req.body;

    mediaStorage[mediaId] = {
        mediaPath,
        mediaType
    };

    res.json({
        message: 'Media stored successfully',
        media: mediaStorage[mediaId]
    });
});

// RETRIEVE media reference
app.get('/media/:id', (req, res) => {
    const media = mediaStorage[req.params.id];

    // Safety for no media
    if (!media) {
        return res.status(404).json({
            message: 'Media not found'
        });
    }

    res.json({
        message: 'Media retrieved successfully',
        media: media
    });
});

// DELETE media reference
app.delete('/media/:id', (req, res) => {
    delete mediaStorage[req.params.id];

    res.json({
        message: 'Media deleted successfully'
    });
});

// Port 
app.listen(3000, () => {
    console.log('Media microservice running on port 3000');
});
