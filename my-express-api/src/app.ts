
import express from "express";
import cors from "cors";
import { Sequelize, Op } from "sequelize";
import { initProductModel } from "./models/Product";

const app = express();
app.use(cors());

const sequelize = new Sequelize("lab_5", "root", "password", {
  host: "localhost",
  dialect: "mysql",
});

// Check DB Connection
sequelize.authenticate()
  .then(() => console.log("Database Connected"))
  .catch(err => console.log("Unable to connect to database"))

const Product = initProductModel(sequelize);

app.get("/api/products", async (req, res) => {
  const query = req.query.query?.toString() || "";
  try {
    const results = await Product.findAll({
    where: {
      name: {
        [Op.like]: `%${query}%`,
      },
    },
  });
  res.json(results);
  } catch(error) {
    console.error(error);
    res.status(500).json({ error: "Server error"});
  }
  });

const PORT = 3001;
app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
