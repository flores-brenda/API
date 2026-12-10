import express from "express";
import reservationRoutes from "./routes/reservationRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import creneauRoutes from "./routes/creneauRoutes.js";

const app = express();
const port = 3000; 

app.use(express.json());

app.use("/reservations", reservationRoutes);
app.use("/users", userRoutes);
app.use("/creneaux", creneauRoutes);


app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});

