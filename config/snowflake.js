// config/snowflake.js
import snowflake from 'snowflake-sdk';

export const execute = async (sqlText, binds = []) => {
  const connection = snowflake.createConnection({
    account: process.env.SF_ACCOUNT,
    username: process.env.SF_USER,
    password: process.env.SF_PASSWORD,
    warehouse: process.env.SF_WAREHOUSE,
    role: process.env.SF_ROLE
  });

  return new Promise((resolve, reject) => {
    // 1. Establish the connection FIRST
    connection.connect((err, conn) => {
      if (err) {
        return reject(new Error('Unable to connect: ' + err.message));
      }

      // 2. ONLY once connected, run the SQL
      connection.execute({
        sqlText,
        binds,
        complete: (err, stmt, rows) => {
          // 3. Always destroy connection to prevent memory leaks
          connection.destroy(); 
          
          if (err) {
            reject(err);
          } else {
            resolve(rows);
          }
        }
      });
    });
  });
};