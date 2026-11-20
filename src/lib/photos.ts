import asset0 from "@/assets/megan.jpeg.asset.json";
import asset1 from "@/assets/bracelets-m-bee-jewelry-2.jpeg.asset.json";
import asset2 from "@/assets/bracelets-m-bee-jewelry-3.jpeg.asset.json";
import asset3 from "@/assets/bracelets-m-bee-jewelry.jpeg.asset.json";
import asset4 from "@/assets/earrings-m-bee-jewelry-2.jpeg.asset.json";
import asset5 from "@/assets/earrings-m-bee-jewelry.jpeg.asset.json";
import asset6 from "@/assets/necklaces-m-bee-jewelry-2.jpeg.asset.json";
import asset7 from "@/assets/necklaces-m-bee-jewelry-3.jpeg.asset.json";
import asset8 from "@/assets/necklaces-m-bee-jewelry.jpeg.asset.json";
import asset9 from "@/assets/ring-gems-m-bee-jewelry.jpeg.asset.json";
import asset10 from "@/assets/ring-on-finger-m-bee-jewelry-package.jpeg.asset.json";
import asset11 from "@/assets/rings-m-bee-jewelry-10.jpeg.asset.json";
import asset12 from "@/assets/rings-m-bee-jewelry-11.jpeg.asset.json";
import asset13 from "@/assets/rings-m-bee-jewelry-12.jpeg.asset.json";
import asset14 from "@/assets/rings-m-bee-jewelry-13.jpeg.asset.json";
import asset15 from "@/assets/rings-m-bee-jewelry-2.jpeg.asset.json";
import asset16 from "@/assets/rings-m-bee-jewelry-3.jpeg.asset.json";
import asset17 from "@/assets/rings-m-bee-jewelry-4.jpeg.asset.json";
import asset18 from "@/assets/rings-m-bee-jewelry-5.jpeg.asset.json";
import asset19 from "@/assets/rings-m-bee-jewelry-6.jpeg.asset.json";
import asset20 from "@/assets/rings-m-bee-jewelry-7.jpeg.asset.json";
import asset21 from "@/assets/rings-m-bee-jewelry-8.jpeg.asset.json";
import asset22 from "@/assets/rings-m-bee-jewelry-9.jpeg.asset.json";
import asset23 from "@/assets/rings-m-bee-jewelry.jpeg.asset.json";
import asset24 from "@/assets/rings-necklaces-m-bee-jewelry-12.jpeg.asset.json";
import asset25 from "@/assets/rings-necklaces-m-bee-jewelry.jpeg.asset.json";
import asset26 from "@/assets/rings-necklaces-m-bee-jewelry-package.jpeg.asset.json";
import asset27 from "@/assets/rings-necklaces-m-bee-jewelry-premium-package.jpeg.asset.json";
import asset28 from "@/assets/m-bee-jewelry-logo.svg.asset.json";

export const photos = [
  { id: 0, src: asset0.url, category: "Portrait", alt: "Megan, owner and designer of M Bee Jewelry" },
  { id: 1, src: asset1.url, category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 2, src: asset2.url, category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 3, src: asset3.url, category: "Bracelets", alt: "Gold and diamond bracelet jewelry" },
  { id: 4, src: asset4.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 5, src: asset5.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 6, src: asset6.url, category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 7, src: asset7.url, category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 8, src: asset8.url, category: "Necklaces", alt: "Gold pendant necklaces" },
  { id: 9, src: asset9.url, category: "All", alt: "A selection of red gemstones" },
  { id: 10, src: asset10.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 11, src: asset11.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 12, src: asset12.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 13, src: asset13.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 14, src: asset14.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 15, src: asset15.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 16, src: asset16.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 17, src: asset17.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 18, src: asset18.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 19, src: asset19.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 20, src: asset20.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 21, src: asset21.url, category: "Earrings", alt: "Fine gold and diamond earrings" },
  { id: 22, src: asset22.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 23, src: asset23.url, category: "Rings", alt: "Gold and gemstone rings" },
  { id: 24, src: asset24.url, category: "All", alt: "Fine jewelry selection" },
  { id: 25, src: asset25.url, category: "All", alt: "Fine jewelry selection" },
  { id: 26, src: asset26.url, category: "All", alt: "Fine jewelry selection" },
  { id: 27, src: asset27.url, category: "All", alt: "Fine jewelry selection" },
  { id: 28, src: asset28.url, category: "Logo", alt: "M Bee Jewelry official logo" },
];
export const photo = (id: number) => {
  const found = photos.find(p => p.id === id);
  if (!found) throw new Error(`Unknown original photograph: ${id}`);
  return found;
};
export const jewelryPhotos = photos.filter(p => !["Portrait", "Logo"].includes(p.category));
