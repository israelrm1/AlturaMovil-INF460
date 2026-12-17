export interface Phone {
  id: number;
  brand: string;
  name: string;
  screen: string;
  storage: number;
  price: number;
}
// Configuraciones y precios de muestra de la tienda académica.
export const phones: Phone[] = [
  {
    id: 123,
    brand: "Apple",
    name: "iPhone 13 Pro",
    screen: "6.1″ OLED",
    storage: 128,
    price: 3850,
  },
  {
    id: 128,
    brand: "Realme",
    name: "Realme C35",
    screen: "6.6″ LCD",
    storage: 64,
    price: 1250,
  },
  {
    id: 133,
    brand: "Samsung",
    name: "Galaxy S10",
    screen: "6.1″ AMOLED",
    storage: 128,
    price: 1900,
  },
  {
    id: 125,
    brand: "Oppo",
    name: "Oppo A57",
    screen: "6.56″ LCD",
    storage: 64,
    price: 1150,
  },
  {
    id: 126,
    brand: "Oppo",
    name: "F19 Pro Plus",
    screen: "6.43″ AMOLED",
    storage: 128,
    price: 1780,
  },
  {
    id: 134,
    brand: "Vivo",
    name: "Vivo S1",
    screen: "6.38″ AMOLED",
    storage: 128,
    price: 1480,
  },
];
export const picture = (phone: Phone) => "./img/" + phone.id + ".webp";
