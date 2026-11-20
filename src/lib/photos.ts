export const photos = [
  { id: 0, src: "/images/client/Megan.jpeg", category: "Portrait", alt: "Megan, owner and designer of M Bee Jewelry" },
  { id: 1, src: "/images/jewelry/Bracelets_M_Bee_Jewelry (2).jpeg", category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 2, src: "/images/jewelry/Bracelets_M_Bee_Jewelry (3).jpeg", category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 3, src: "/images/jewelry/Bracelets_M_Bee_Jewelry.jpeg", category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 4, src: "/images/jewelry/Earrings_M_Bee_Jewelry (2).jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 5, src: "/images/jewelry/Earrings_M_Bee_Jewelry.jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 6, src: "/images/jewelry/Necklaces_M_Bee_Jewelry (2).jpeg", category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 7, src: "/images/jewelry/Necklaces_M_Bee_Jewelry (3).jpeg", category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 8, src: "/images/jewelry/Necklaces_M_Bee_Jewelry.jpeg", category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 9, src: "/images/gallery/Ring_gems_M_Bee_Jewelry.jpeg", category: "All", alt: "A selection of red gemstones" },
  { id: 10, src: "/images/jewelry/Ring_on_finger_M_Bee_Jewelry_package.jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 11, src: "/images/jewelry/Rings_M_Bee_Jewelry (10).jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 12, src: "/images/jewelry/Rings_M_Bee_Jewelry (11).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 13, src: "/images/jewelry/Rings_M_Bee_Jewelry (12).jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 14, src: "/images/jewelry/Rings_M_Bee_Jewelry (13).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 15, src: "/images/jewelry/Rings_M_Bee_Jewelry (2).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 16, src: "/images/jewelry/Rings_M_Bee_Jewelry (3).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 17, src: "/images/jewelry/Rings_M_Bee_Jewelry (4).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 18, src: "/images/jewelry/Rings_M_Bee_Jewelry (5).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 19, src: "/images/jewelry/Rings_M_Bee_Jewelry (6).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 20, src: "/images/jewelry/Rings_M_Bee_Jewelry (7).jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 21, src: "/images/jewelry/Rings_M_Bee_Jewelry (8).jpeg", category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 22, src: "/images/jewelry/Rings_M_Bee_Jewelry (9).jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 23, src: "/images/jewelry/Rings_M_Bee_Jewelry.jpeg", category: "Rings", alt: "Gold and gemstone rings" },
  { id: 24, src: "/images/gallery/Rings_Necklaces_M_Bee_Jewelry (12).jpeg", category: "All", alt: "Fine jewelry selection" },
  { id: 25, src: "/images/gallery/Rings_Necklaces_M_Bee_Jewelry.jpeg", category: "All", alt: "Fine jewelry selection" },
  { id: 26, src: "/images/gallery/Rings_Necklaces_M_Bee_Jewelry_package.jpeg", category: "All", alt: "Fine jewelry selection" },
  { id: 27, src: "/images/gallery/Rings_Necklaces_M_Bee_Jewelry_premium_package.jpeg", category: "All", alt: "Fine jewelry selection" },
  { id: 28, src: "/images/logo/M_Bee_Jewelry_logo.svg", category: "Logo", alt: "M Bee Jewelry official logo" },
];
export const photo = (id: number) => {
  const found = photos.find(p => p.id === id);
  if (!found) throw new Error(`Unknown original photograph: ${id}`);
  return found;
};
export const jewelryPhotos = photos.filter(p => !["Portrait", "Logo"].includes(p.category));
