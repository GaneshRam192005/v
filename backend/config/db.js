import mysql from "mysql2";

export const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Ismail@2006",
  database: "mail5"
});

db.connect(err => {
  if (err) throw err;
  console.log("✅ MySQL Connected...");
});

