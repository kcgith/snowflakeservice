import crypto from 'crypto';

const AUTHORIZED_USERS = ['U1234567', 'U8901234', 'U0APK1FNYGG']; 

export const verifySlackRequest = (req, res, next) => {
  const { user_id } = req.body; 
  const signature = req.headers['x-slack-signature'];
  const timestamp = req.headers['x-slack-request-timestamp'];
  const signingSecret = process.env.SLACK_SIGNING_SECRET;

  const baseString = `v0:${timestamp}:${req.rawBody}`;
  const hmac = crypto.createHmac('sha256', signingSecret).update(baseString).digest('hex');
  
  if (`v0=${hmac}` !== signature) return res.status(401).send('Unauthorized Source');

  // Authorization check 
  if (!AUTHORIZED_USERS.includes(user_id)) {
    return res.send(' Unauthorized Slack User.');
  }

  next();
};