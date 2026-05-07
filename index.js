const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "demo_app"
});

// conectar

db.connect(err => {
  if (err) {
    console.log("Error conectando:", err);
  } else {
    console.log("MySQL conectado 🔥");
  }
});

// obtener números
app.get("/numeros", (req, res) => {
  db.query("SELECT * FROM numeros", (err, results) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(results);
  });
});

// agregar número
app.post("/numeros", (req, res) => {
  const { valor } = req.body;

  db.query(
    "INSERT INTO numeros (valor) VALUES (?)",
    [valor],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({ message: "Número agregado" });
    }
  );
});

app.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000 🚀");
});