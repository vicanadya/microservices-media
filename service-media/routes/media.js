const express = require('express');
const router = express.Router();
const isBase64 = require('is-base64');
const base64Img = require('base64-img');
const fs = require('fs');
const path = require('path');

const { Media } = require('../models');

// GET ALL MEDIA
router.get('/', async (req, res) => {
  try {
    const media = await Media.findAll({
      attributes: ['id', 'image']
    });

    const mappedMedia = media.map((n) => ({
      id: n.id,
      image: `http://${req.get('host')}/${n.image}`
    }));

    return res.json({
      status: 'success',
      data: mappedMedia
    });

  } catch (error) {
    console.log("GET ERROR:", error);
    return res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// CREATE MEDIA (FIXED)
router.post('/', async (req, res) => {
  try {
    const image = req.body.image;

    console.log("REQUEST MASUK");

    // validasi input
    if (!image) {
      return res.status(400).json({
        status: 'error',
        message: 'Image is required'
      });
    }

    if (!isBase64(image, { mimeRequired: true })) {
      return res.status(400).json({
        status: 'error',
        message: 'Invalid base64'
      });
    }

    // pastikan folder ada
    const dir = path.join(__dirname, '../public/images');
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    // ubah base64 jadi file (pakai promise)
    const saveImage = () => {
      return new Promise((resolve, reject) => {
        base64Img.img(image, 'public/images', Date.now().toString(), (err, filepath) => {
          if (err) return reject(err);
          resolve(filepath);
        });
      });
    };

    const filepath = await saveImage();

    console.log("FILEPATH:", filepath);

    const filename = filepath.split('\\').pop(); // fix windows path

    // simpan ke database
    let media;
    try {
      media = await Media.create({
        image: `images/${filename}`
      });
    } catch (dbError) {
      console.log("DB ERROR:", dbError);
      return res.status(500).json({
        status: 'error',
        message: dbError.message
      });
    }

    return res.json({
      status: 'success',
      data: {
        id: media.id,
        image: `http://${req.get('host')}/images/${filename}`
      }
    });

  } catch (error) {
    console.log("POST ERROR:", error);
    return res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE MEDIA
router.delete('/:id', async (req, res) => {
  try {
    const id = req.params.id;

    const media = await Media.findByPk(id);

    if (!media) {
      return res.status(404).json({
        status: 'error',
        message: 'Media not found'
      });
    }

    try {
      fs.unlinkSync(`./public/${media.image}`);
    } catch (err) {
      console.log("DELETE FILE ERROR:", err);
    }

    await media.destroy();

    return res.json({
      status: 'success',
      message: 'Media deleted successfully'
    });

  } catch (error) {
    console.log("DELETE ERROR:", error);
    return res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

module.exports = router;