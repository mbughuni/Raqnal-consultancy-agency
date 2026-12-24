const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const applicationRoutes = require('./routes/applicationRoutes');
const agentRoutes = require('./routes/agentRoutes');
const taskRoutes = require('./routes/taskRoutes');
const contactRoutes = require('./routes/contactRoutes');
const cors = require('cors')
const path = require('path');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check (used by Render to confirm the service is up)
app.get('/health', (req, res) => res.json({ status: 'ok' }));

// Routes
app.use('/api', authRoutes);

app.use('/api', applicationRoutes);

app.use('/api', taskRoutes);

app.use('/api', contactRoutes);

app.use('/api', agentRoutes);

// app.use("/uploads/applicantDocs", express.static(path.join(__dirname, "uploads/applicantDocs")));

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Server running on port ${port}`));
  })
  .catch(err => console.error(err));