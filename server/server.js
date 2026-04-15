const express = require('express')
const multer = require('multer')
const cors = require('cors')
const path = require('path')
const { v4: uuidv4 } = require('uuid')
const fs = require('fs')

const app = express()
const PORT = process.env.PORT || 3001

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Serve uploaded files statically
app.use('/uploads', express.static(uploadsDir))

// Enable CORS for all origins
app.use(cors())

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    // Generate unique filename: original-ext with uuid prefix
    const ext = path.extname(file.originalname).toLowerCase()
    const uniqueName = `${uuidv4()}${ext}`
    cb(null, uniqueName)
  }
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/bmp']
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, GIF, WebP, and BMP are allowed.'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024 // 50MB max
  }
})

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'File too large. Maximum size is 50MB.' })
    }
    return res.status(400).json({ error: err.message })
  }
  if (err.message) {
    return res.status(400).json({ error: err.message })
  }
  res.status(500).json({ error: 'Internal server error' })
})

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Upload endpoint
app.post('/api/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded. Please provide an image file.' })
  }

  const protocol = req.headers['x-forwarded-proto'] === 'https' ? 'https' : 'http'
  const host = req.get('host')
  const imageUrl = `${protocol}://${host}/uploads/${req.file.filename}`

  res.json({
    success: true,
    url: imageUrl,
    filename: req.file.filename,
    originalName: req.file.originalname,
    size: req.file.size,
    mimetype: req.file.mimetype,
  })
})

// Delete endpoint (for cleanup)
app.delete('/api/delete/:filename', (req, res) => {
  const { filename } = req.params
  const filePath = path.join(uploadsDir, filename)

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: 'File not found' })
  }

  fs.unlinkSync(filePath)
  res.json({ success: true, deleted: filename })
})

app.listen(PORT, () => {
  console.log(`ImageURL.tools API server running at http://localhost:${PORT}`)
  console.log(`Upload endpoint: POST http://localhost:${PORT}/api/upload`)
  console.log(`Files served at: http://localhost:${PORT}/uploads/`)
})
