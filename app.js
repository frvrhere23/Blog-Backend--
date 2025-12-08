const express = require('express');
const app = express();
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const postRoutes = require('./routes/postRoutes');

app.use(express.json());

// Custom logging middleware
app.use(logger);

// Routes
app.use('/posts', postRoutes);

// Error-handling middleware
app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

