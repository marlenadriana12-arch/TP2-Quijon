import { createServer } from "node:http";

const products = [
  {
    id: "agua-micelar",
    name: "Agua micelar",
    price: 11200,
    description:
      "remueve el maquillage y que ayuda a proteger la barrera de la piel.",
    category: "Limpieza facial",
    emoji: "💧",
    color: "lavender",
  },
  {
    id: "protector-solar-dermaglo-facial",
    name: "Protector solar Dermaglo facial",
    price: 19900,
    description:
      "Hidrata sin dejar sensación oleosa, ayuda a prevenir manchas y protege de los rayos UV.",
    category: "Protección solar",
    emoji: "☀️",
    color: "yellow",
  },
  {
    id: "serum-rostro",
    name: "Sérum rostro",
    price: 24995,
    description: "vitamina C, ayuda a reducir la apariencia de manchas.",
    category: "Tratamiento facial",
    emoji: "✨",
    color: "peach",
  },
  {
    id: "gel-limpieza-facial-garnier",
    name: "Gel de limpieza facial Garnier",
    price: 10900,
    description: "Remueve el maquillaje y ayuda a hidratar la piel.",
    category: "Limpieza facial",
    emoji: "🫧",
    color: "mint",
  },
  {
    id: "balsamo-labial-nivea-cherry",
    name: "Bálsamo labial Nivea Cherry",
    price: 8527,
    description: "Brinda humectación con aceites de origen natural.",
    category: "Cuidado de labios",
    emoji: "🍒",
    color: "pink",
  },
];

const allowedOrigin = process.env.CORS_ORIGIN || "*";
const port = Number(process.env.PORT) || 3000;

const server = createServer((request, response) => {
  response.setHeader("Access-Control-Allow-Origin", allowedOrigin);
  response.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS" && request.url === "/api/products") {
    response.writeHead(204).end();
    return;
  }

  if (request.method !== "GET" || request.url !== "/api/products") {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "Not found" }));
    return;
  }

  response.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8",
  });
  response.end(JSON.stringify(products));
});

server.listen(port, "0.0.0.0", () => {
  console.log(`TiendaSimple API escuchando en el puerto ${port}.`);
});
