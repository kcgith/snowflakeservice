import express from 'express';
import bodyParser from 'body-parser';
import { verifySlackRequest } from './middleware/auth.js';
import { handleSlackCommand } from './controllers/slackController.js';
import 'dotenv/config';

const app = express();

// Body parser with raw body for signature verification
app.use(bodyParser.urlencoded({ 
  extended: true, 
  verify: (req, res, buf) => { req.rawBody = buf; } 
}));
app.get('/', (req, res) => res.send('Snowflake Service is running!'));
// Route for Slack Slash Commands
app.post('/snowflake', verifySlackRequest, handleSlackCommand);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Service (ESM) running on port ${PORT}`));