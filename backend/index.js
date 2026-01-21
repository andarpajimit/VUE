const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const resumeRoutes = require('./routes/resumeRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api/resume', resumeRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
