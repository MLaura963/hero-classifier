import dotenv from "dotenv";
import { exibirHeroi } from "./services/hero-service.js";

dotenv.config();

const herois = [
  { nome: "Arthas", xp: 500 },
  { nome: "Jaina", xp: 1500 },
  { nome: "Thrall", xp: 3500 },
  { nome: "Illidan", xp: 8000 },
  { nome: "Sylvanas", xp: 11000 },
];

for (let i = 0; i < herois.length; i++) {
  console.log(exibirHeroi(herois[i].nome, herois[i].xp));
}