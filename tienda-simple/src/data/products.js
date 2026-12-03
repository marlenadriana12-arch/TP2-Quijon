export const products = [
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
    description:
      "vitamina C, ayuda a reducir la apariencia de manchas.",
    category: "Tratamiento facial",
    emoji: "✨",
    color: "peach",
  },
  {
    id: "gel-limpieza-facial-garnier",
    name: "Gel de limpieza facial Garnier",
    price: 10900,
    description:
      "Remueve el maquillaje y ayuda a hidratar la piel.",
    category: "Limpieza facial",
    emoji: "🫧",
    color: "mint",
  },
  {
    id: "balsamo-labial-nivea-cherry",
    name: "Bálsamo labial Nivea Cherry",
    price: 8527,
    description:
      "Brinda humectación con aceites de origen natural.",
    category: "Cuidado de labios",
    emoji: "🍒",
    color: "pink",
  },
];

export function formatPrice(price) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(price);
}
