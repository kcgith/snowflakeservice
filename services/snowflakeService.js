import * as sf from '../config/snowflake.js';

// onboard_user operation
export const onboardUser = async (username, role) => {
  const tempPass = Math.random().toString(36).slice(-11) + 'A1!';
  await sf.execute(`CREATE USER ${username} PASSWORD='${tempPass}' MUST_CHANGE_PASSWORD=TRUE`);
  await sf.execute(`GRANT ROLE ${role} TO USER ${username}`);
  return { username, tempPass, role };
};

// reset_password operation
export const resetPassword = async (username) => {
  const tempPass = Math.random().toString(36).slice(-11) + 'B2!';
  await sf.execute(`ALTER USER ${username} SET PASSWORD='${tempPass}' MUST_CHANGE_PASSWORD=TRUE`);
  return { username, tempPass };
};