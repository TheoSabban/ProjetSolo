import express, { json } from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(json());

const db = new Pool({
  host: process.env.PG_HOST,
  port: Number(process.env.PG_PORT),
  user: process.env.PG_USER,
  password: process.env.PG_PASSWORD,
  database: process.env.PG_DATABASE,
});

app.get("/", (req, res) => {
  res.json({ msg: "Hello World!" });
});

app.get("/characters", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, weapon, strength, magic, speed, defense, resistance, charm, img_url FROM characters",
  );
  res.json(rows);
});

app.get("/characters/:id", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, weapon, strength, magic, speed, defense, resistance, charm, img_url FROM characters WHERE id=$1",
    [Number(req.params.id)],
  );
  res.json(rows[0]);
});

app.delete("/characters/:id", async (req, res) => {
  await db.query("DELETE FROM characters WHERE id=$1", [Number(req.params.id)]);
  res.json({ msg: "Personnage supprimé" });
});

app.post("/characters", async (req, res) => {
  const { rows } = await db.query(
    `INSERT INTO characters (name, weapon, strength, magic, speed, defense, resistance, charm, img_url) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
    [
      req.body.name,
      req.body.weapon,
      req.body.strength,
      req.body.magic,
      req.body.speed,
      req.body.defense,
      req.body.resistance,
      req.body.charm,
      req.body.img_url,
    ],
  );

  res.json(rows);
});

app.put("/characters/:id", async (req, res) => {
  const { id } = req.params;
  const {
    name,
    weapon,
    strength,
    magic,
    speed,
    defense,
    resistance,
    charm,
    img_url,
  } = req.body;
  const { rows } = await db.query(
    `UPDATE characters SET name=$1, weapon=$2, strength=$3, magic=$4, speed=$5, defense=$6, resistance=$7, charm=$8, img_url=$9 WHERE id=$10`,
    [
      name,
      weapon,
      strength,
      magic,
      speed,
      defense,
      resistance,
      charm,
      img_url,
      id,
    ],
  );
  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
