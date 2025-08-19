/*const express = require('express');
const router = express.Router();
const logger = require('morgan');
const app = express();
const PORT = 3001;
const path = require('path');
const multer = require('multer');
const fs = require('fs');


// ✅ Ensure the upload folder exists
const uploadPath = path.join(__dirname, 'image/upload');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// ✅ Configure multer to use the correct folder
const upload = multer({ dest: uploadPath });

const loggerMiddleware = (req, res, next) => {
  console.log(`${new Date()} -- Request URL: [${req.url}], Method: [${req.method}]`);
  next();
};

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'image')));
app.use(loggerMiddleware);
app.use("/api/users", router);

const getUsers = (req, res) => {
  res.json({ message: 'Get all users' }); 
}
const createUser = (req, res) => {
  res.json({ message: 'Create new user' }); 
}
router.route("/").get(getUsers).post(createUser);

// ✅ FIXED: Add /upload route BEFORE the 404 handler
app.post("/upload", upload.single("image"), (req, res) => {
  console.log(req.file, req.body);
  res.send(req.file);
});

// ✅ FIXED: Add global multer error handler
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ message: error.message });
  }
  next(error);
});

// ❌ 404 Handler (unchanged)
app.use((req, res, next) => {
  res.status(404);
  throw new Error(`Route not found: ${req.originalUrl}`);
});

// ✅ Error handler (unchanged)
const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  console.log(err);
  res.status(statusCode);
  switch (statusCode) {
    case 404:
      res.json({ message: 'Not found' });
      break;
    case 500:
      res.json({ message: 'Internal server error' });
      break;
    case 400:
      res.json({ message: 'Bad request' });
      break;
    default:
      res.json({ message: err.message });
      break;
  }
};

app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
*/
// index.js (main server file)
const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/dbConnection');
const errorHandler = require('./middleware/errorHandler');
const path = require('path');
const multer = require('multer');
const fs = require('fs');

// 🌐 Load environment variables
dotenv.config();

// 📦 Create Express app
const app = express();

// 🌐 Middleware to parse JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔗 Connect to MongoDB
connectDB();

// 📁 Serve static files from /image folder
app.use(express.static(path.join(__dirname, 'image')));

// 🧾 Logging middleware (optional, can be expanded)
app.use((req, res, next) => {
  console.log(`${new Date()} - ${req.method} ${req.originalUrl}`);
  next();
});

// 🛣️ API routes
app.use("/api/contacts", require("./routes/contactRouters"));
app.use("/api/users", require("./routes/userRoutes"));
// 📁 Multer setup for image uploads
const uploadPath = path.join(__dirname, 'image/upload');
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}
const upload = multer({ dest: uploadPath });

// 📤 File upload route
app.post("/upload", upload.single("image"), (req, res) => {
  console.log(req.file, req.body);
  res.send(req.file);
});

// 🛡️ Multer error handler
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    return res.status(400).json({ message: error.message });
  }
  next(error);
});

// ❌ 404 Handler
app.use((req, res, next) => {
  res.status(404);
  throw new Error(`Route not found: ${req.originalUrl}`);
});

// 🔥 Global error handler
app.use(errorHandler);

// 🚀 Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});

