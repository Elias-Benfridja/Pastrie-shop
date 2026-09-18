const express = require('express');
const router = express.Router();
const prisma = require('../prisma');
const fs = require('fs/promises');
const path = require('path');
const upload = require('../middleware/upload');
const authenticate = require('../middleware/auth');

router.get('/', async (req, res) => {
    try {
        const result = await prisma.cakes.findMany()
        res.status(200).json(result);
    }catch(err) {
        console.log(err);
        res.status(500).json({message: 'Internal server error'});
    }
});

router.get('/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const result = await prisma.cakes.findUnique({where: {id: id}});
        if (!result) {
            return res.status(404).json({message: "Cake not found"});
        }
        else {
            return res.status(200).json(result);
        }
    }catch(err) {
        console.log(err);
        res.status(500).json({message: 'Internal server error'});
    }
})

router.post('/', upload.single('image'), authenticate, async (req, res) => {
    const { name, price, description } = req.body;
    const imagePath = req.file ? `uploads/cakes/${req.file.filename}` : null;

    if (!name || !price) {
        return res.status(400).json({ message: 'Name and price are required' });
    }

    try {
        const result = await prisma.cakes.create({data: {name, price, description, image: imagePath}})
        res.status(201).json(result);
    }catch(err) {
        console.log(err);
        res.status(500).json({message: 'Internal server error'});
    }
});

router.delete('/:id', authenticate, async (req, res) => {
    const id = parseInt(req.params.id);
    try {
        const exist = await prisma.cakes.findUnique({where: {id: id}});
        if (!exist){
            return res.status(404).json({message: "Cake not found"});
        }
        await prisma.cakes.delete({where: {id: id}});
        res.status(200).json({message: "row deleted"});
    } catch (err){
        console.log(err);
        res.status(500).json({message: "Internal server error"});
    }
});

router.put('/:id', authenticate, upload.single('image'), async (req, res) => {
  const id = parseInt(req.params.id);
  const name = req.body.name;
  const price = parseFloat(req.body.price);
  const description = req.body.description;

  if (!name || !price) {
    return res.status(400).json({ message: 'Name and price are required' });
  }

  try {
    const exist = await prisma.cakes.findUnique({ where: { id } });
    if (!exist) {
      return res.status(404).json({ message: 'Cake not found' });
    }

    const data = { name, price, description };
    if (req.file) {
      data.image = `/uploads/cakes/${req.file.filename}`;
    }

    const result = await prisma.cakes.update({ where: { id }, data });

    // Clean up the old image file now that the DB row points to the new one
    if (req.file && exist.image) {
      const oldPath = path.join(__dirname, '..', 'public', exist.image);
      try {
        await fs.unlink(oldPath);
      } catch (unlinkErr) {
        console.log('Failed to delete old image:', unlinkErr.message);
      }
    }

    res.status(200).json(result);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;