const mysql = require('mysql');

// Create connection pool
const pool = mysql.createPool({
  connectionLimit: 100,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME
});

// View users
exports.view = (req, res) => {
  // Connect to database
  pool.getConnection((err, connection) => {
    if (err) throw err;  // not connected
    //if(err) console.log('error');  // not connected
    console.log('Connected as ID ' + connection.threadId);

    // Use the connection
    connection.query('SELECT * FROM umuser', (err, rows) => {
      // When done with the connection, release it
      connection.release();

      if(!err) {
        res.render('home', { rows });
      } else {
        console.log(err);
      }

      console.log('The data from umuser table : \n', rows);

    });
  });

};