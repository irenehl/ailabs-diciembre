/* ===== Wishlists: edit here =====
   An event shows a wishlist when it has `wishlist: "<key>"` in events.js.
   Each item needs a stable `id`: counts are stored by id, so renaming the label
   is fine but changing the id starts that item over at 0.
   This file is loaded by the page and by api/wishlist.js, which only accepts
   ids listed here. */
const WISHLISTS = {
  "devin-cowork": {
    // who the donations are for, shown above the list
    cause: {
      title: { es: "Este meetup también es para ellos", en: "This meetup is for them too" },
      stat:  { es: "≈40 abuelitos", en: "≈40 elders" },
      text:  { es: "El Devin Meetup lo hacemos para la comunidad, pero este diciembre también queremos ayudar a alguien más. En el Albergue del Adulto Mayor Simply Help viven alrededor de 40 abuelitos, y todo lo que llevés al meetup se los entregamos a ellos: víveres para la cocina y artículos de limpieza para la casa.",
               en: "We're hosting the Devin Meetup for the community, but this December we also want to help someone else. About 40 elders live at the Simply Help senior shelter, and everything you bring to the meetup goes to them: groceries for the kitchen and cleaning supplies for the house." },
      how:   { es: "Elegí algo de la lista, marcá «Yo llevo esto» y traelo el sábado 12. Así vemos qué falta y no llevamos todos lo mismo.",
               en: "Pick something from the list, mark \"I'll bring this\" and bring it on Saturday the 12th. That way we can see what's missing and we don't all bring the same thing." },
      place: { es: "Albergue del Adulto Mayor Simply Help · Las Moras, Colón, La Libertad",
               en: "Simply Help senior shelter · Las Moras, Colón, La Libertad" },
      photos: [
        { src: "img/albergue-comedor.jpg", alt: { es: "Los abuelitos del albergue almorzando juntos en una mesa larga", en: "The shelter's elders having lunch together at a long table" } },
        { src: "img/albergue-fachada.jpg", alt: { es: "Fachada del Albergue del Adulto Mayor Simply Help en Las Moras, Colón", en: "Front of the Simply Help senior shelter in Las Moras, Colón" } },
      ],
    },
    items: [
      { id: "desinfectante", label: { es: "Desinfectante", en: "Disinfectant" } },
      { id: "lejia", label: { es: "Lejía", en: "Bleach" } },
      { id: "rinso", label: { es: "Rinso (detergente en polvo)", en: "Powdered laundry detergent (Rinso)" } },
      { id: "jabon-trastes", label: { es: "Jabón para trastes", en: "Dish soap" } },
      { id: "jabon-liquido-ropa", label: { es: "Jabón líquido para ropa", en: "Liquid laundry detergent" } },
      { id: "pasta-dientes", label: { es: "Pasta de dientes", en: "Toothpaste" } },
      { id: "pampers", label: { es: "Pampers talla M, L, G, XL o XG", en: "Diapers, size M, L, G, XL or XG" } },
      { id: "sopas-pollo", label: { es: "Sopas de pollo", en: "Chicken soups" } },
      { id: "consome-pollo", label: { es: "Consomé de pollo", en: "Chicken bouillon" } },
      { id: "leche", label: { es: "Leche en polvo", en: "Powdered milk" } },
      { id: "maicenas-sabor", label: { es: "Maicenas de sabor", en: "Flavored Maicena (cornstarch drink mix)" } },
      { id: "aceite", label: { es: "Aceite", en: "Cooking oil" } },
      { id: "azucar", label: { es: "Azúcar", en: "Sugar" } },
      { id: "frijoles", label: { es: "Frijoles", en: "Beans" } },
      { id: "huevos", label: { es: "Huevos", en: "Eggs" } },
      { id: "fosforos", label: { es: "Fósforos", en: "Matches" } },
      { id: "salsitas", label: { es: "Salsitas", en: "Salsitas" } },
    ],
  },
};

if (typeof module !== "undefined") module.exports = WISHLISTS;
