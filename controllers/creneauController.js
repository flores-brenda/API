import { horaire } from "../models/horaire.js";

export function listerCreneaux(req, res) {
  res.status(200).json(horaire);
}