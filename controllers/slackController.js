import * as sfService from '../services/snowflakeService.js';
import axios from 'axios'; 

export const handleSlackCommand = async (req, res) => {
  // Capture the response_url provided by Slack 
  const { text, response_url } = req.body; 
  const args = text.split(' ');
  const operation = args[0];

  // 1. Immediate Acknowledgement (Prevents 3-second timeout) 
  res.status(200).send({
    text: "Processing your Snowflake request...",
    response_type: "ephemeral" // Only visible to the user who ran the command
  });

  // 2. Background Processing
  try {
    let message = "";

    if (operation === 'onboard_user') {
      const [_, user, role] = args; 
      // Requirement: create user + assign role 
      const result = await sfService.onboardUser(user, role);
      message = `*User Onboarded*\n*User:* ${result.username}\n*Role:* ${result.role}\n*Temp Pass:* \`${result.tempPass}\``;
    } 
    else if (operation === 'reset_password') {
      const [_, user] = args; 
      // Requirement: reset password + generate temp password
      const result = await sfService.resetPassword(user);
      message = `*Password Reset*\n*User:* ${result.username}\n*New Temp Pass:* \`${result.tempPass}\``;
    } 
    else {
      message = "Unknown command. Use `onboard_user <user> <role>` or `reset_password <user>`.";
    }

    // 3. Post back the final result to Slack 
    await axios.post(response_url, {
      text: message,
      replace_original: true 
    });

  } catch (err) {
    // 4. Return meaningful error messages to Slack 
    await axios.post(response_url, {
      text: `*Snowflake Error:* ${err.message}`,
      replace_original: true
    });
  }
};