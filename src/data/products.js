import img1 from "../assets/aurora.png";
import img2 from "../assets/modena.png";
import img3 from "../assets/heritage.png";
import img4 from "../assets/foundry.png";
import img5 from "../assets/solstice.png";
import img6 from "../assets/zenith.png";
import { defaults } from "autoprefixer";

export const products = [
    
        {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1726499638665-81bf136a888a?auto=format&fit=crop&w=1000&q=80",
    title: "Aurora Crystal Tiered",
    desc: "A stunning multi-tiered masterpiece featuring...",
    wattage: "60W x 12",
    material: "Brass & Crystal",
    price: "$3,450.00",
    badge: "NEW COLLECTION",
    category: "Ceiling Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1627331043954-c777d178197e?auto=format&fit=crop&w=1000&q=80",
    title: "Modena Linear Pendant",
    desc: "Architectural linear lighting perfect for islands and...",
    wattage: "LED 45W",
    material: "Aluminum",
    price: "$895.00",
    category: "Wall Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 3,
    image:
      "https://images.pexels.com/photos/36652608/pexels-photo-36652608.jpeg",
    title: "Heritage Gold Flush",
    desc: "Classic design meets modern efficiency...",
    wattage: "2 x 40W",
    material: "Hand-Leafed Steel",
    price: "$425.00",
    category: "Lamps",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 4,
    image:
      "https://i.etsystatic.com/13309902/r/il/074825/3446146499/il_1080xN.3446146499_q75u.jpg",
    title: "Foundry Loft Pendant",
    desc: "Rugged industrial charm refined for modern...",
    wattage: "60W Edison",
    material: "Forged Steel",
    price: "$310.00",
    category: "Outdoor Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 5,
    image:
      "https://images.pexels.com/photos/12092231/pexels-photo-12092231.jpeg",
    title: "Solstice Wood Ribbon",
    desc: "Hand-bent oak veneers create a mesmerizing...",
    wattage: "LED 30W",
    material: "Oak & Acrylic",
    price: "$1,120.00",
    category: "Lamps",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 6,
    image:
      "https://images.pexels.com/photos/11105159/pexels-photo-11105159.jpeg",
    title: "Zenith Ultra-Slim LED",
    desc: "Edge-lit technology providing shadowless...",
    wattage: "24W Dimmable",
    material: "Anodized Gold",
    price: "$245.00",
    category: "LED Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 7,
    image:
      "https://images.pexels.com/photos/16043728/pexels-photo-16043728.jpeg",
    title: "Crystal Bloom Chandelier",
    desc: "Sparkling crystal chandelier inspired by blooming flowers.",
    wattage: "50W x 8",
    material: "Crystal",
    price: "$2,250.00",
    badge: "LUXURY",
    category: "Ceiling Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 8,
    image:
      "https://www.e-a-a.com/wp-content/uploads/2024/12/Kitchen-Lighting-Design-Ideas-11.png",
    title: "Empire Brass Pendant",
    desc: "Elegant brass pendant ideal for kitchen islands.",
    wattage: "35W",
    material: "Brass",
    price: "$680.00",
    badge: "TRENDING",
    category: "Ceiling Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 9,
    image:
      "https://images.pexels.com/photos/31402589/pexels-photo-31402589.jpeg",
    title: "Vintage Lantern Wall Light",
    desc: "Traditional lantern-style wall fixture with warm glow.",
    wattage: "40W",
    material: "Steel",
    price: "$190.00",
    badge: "POPULAR",
    category: "Wall Lights",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 10,
    image:
      "https://images.pexels.com/photos/11692364/pexels-photo-11692364.jpeg",
    title: "Nova LED Wall Bar",
    desc: "Modern LED wall fixture for hallways and bedrooms.",
    wattage: "18W",
    material: "Aluminum",
    price: "$145.00",
    badge: "BEST SELLER",
    category: "Wall Lights",
    subCategory: "Modern",
    available: true,
  },
    
          {
    id: 11,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=1000&q=80",
    title: "Royal Crystal Sconce",
    desc: "Luxury wall sconce featuring hand-cut crystal accents.",
    wattage: "25W",
    material: "Crystal",
    price: "$320.00",
    badge: "LUXURY",
    category: "Wall Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 12,
    image:
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80",
    title: "Orbit Ring Pendant",
    desc: "Circular LED pendant creating dramatic visual impact.",
    wattage: "48W",
    material: "Aluminum",
    price: "$760.00",
    badge: "TRENDING",
    category: "Home Accents",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 13,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    title: "Aria Table Lamp",
    desc: "Elegant bedside lamp with soft ambient lighting.",
    wattage: "15W",
    material: "Ceramic",
    price: "$120.00",
    badge: "POPULAR",
    category: "Lamps",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 14,
    image:
      "https://images.pexels.com/photos/7439754/pexels-photo-7439754.jpeg",
    title: "Halo Desk Lamp",
    desc: "Compact LED desk lamp for productivity and style.",
    wattage: "12W",
    material: "Aluminum",
    price: "$95.00",
    badge: "BEST SELLER",
    category: "Offers",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 15,
    image:
      "https://images.pexels.com/photos/19671752/pexels-photo-19671752.jpeg",
    title: "Regency Crystal Lamp",
    desc: "Premium crystal table lamp with gold detailing.",
    wattage: "20W",
    material: "Crystal",
    price: "$380.00",
    badge: "LUXURY",
    category: "Lamps",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 16,
    image:
      "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=1000&q=80",
    title: "Forest Glow Floor Lamp",
    desc: "Tall floor lamp with warm oak finish.",
    wattage: "25W",
    material: "Oak",
    price: "$280.00",
    badge: "NEW COLLECTION",
    category: "Offers",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 17,
    image:
      "https://images.pexels.com/photos/28305642/pexels-photo-28305642.jpeg",
    title: "Eclipse Arc Lamp",
    desc: "Contemporary arc floor lamp for modern living spaces.",
    wattage: "30W",
    material: "Steel",
    price: "$420.00",
    badge: "TRENDING",
    category: "Fans",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 18,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
    title: "Beacon Outdoor Lantern",
    desc: "Weather-resistant outdoor lantern with classic styling.",
    wattage: "18W",
    material: "Steel",
    price: "$165.00",
    badge: "POPULAR",
    category: "Outdoor Lights",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 19,
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=80",
    title: "Pathway Solar Light",
    desc: "Energy-efficient solar pathway illumination.",
    wattage: "8W",
    material: "Aluminum",
    price: "$75.00",
    badge: "ECO",
    category: "Home Accents",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 20,
    image:
      "https://images.pexels.com/photos/35828688/pexels-photo-35828688.jpeg",
    title: "Garden Glow Bollard",
    desc: "Elegant landscape lighting for outdoor pathways.",
    wattage: "12W",
    material: "Steel",
    price: "$140.00",
    badge: "BEST SELLER",
    category: "Outdoor Lights",
    subCategory: "Modern",
    available: true,
  },
    
          {
    id: 21,
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=80",
    title: "Radiant LED Panel",
    desc: "Slim LED panel providing uniform illumination.",
    wattage: "36W",
    material: "Aluminum",
    price: "$110.00",
    badge: "TRENDING",
    category: "LED Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 22,
    image:
      "https://images.pexels.com/photos/15249470/pexels-photo-15249470.jpeg",
    title: "Spectrum Smart Light",
    desc: "App-controlled RGB lighting with smart features.",
    wattage: "15W",
    material: "Polycarbonate",
    price: "$89.00",
    badge: "SMART",
    category: "Offers",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 23,
    image:
      "https://images.pexels.com/photos/31126258/pexels-photo-31126258.jpeg",
    title: "Celestial Ring Chandelier",
    desc: "Floating ring chandelier with integrated LEDs.",
    wattage: "55W",
    material: "Aluminum",
    price: "$1,850.00",
    badge: "LUXURY",
    category: "Ceiling Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 24,
    image:
      "https://images.pexels.com/photos/9797913/pexels-photo-9797913.png",
    title: "Grand Palace Chandelier",
    desc: "Large crystal centerpiece designed for luxury interiors.",
    wattage: "60W x 18",
    material: "Crystal",
    price: "$5,900.00",
    badge: "PREMIUM",
    category: "Fans",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 25,
    image:
      "https://media.istockphoto.com/id/166106291/photo/light-tunnel.jpg?s=2048x2048&w=is&k=20&c=WBI2NdLu3F8n26bwayqYcBAn1bhGZBIFzv0bc8nmsu4=",
    title: "Metro Track Light",
    desc: "Adjustable track lighting for modern homes.",
    wattage: "20W x 4",
    material: "Aluminum",
    price: "$260.00",
    badge: "POPULAR",
    category: "Offers",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 26,
    image:
      "https://images.pexels.com/photos/13068366/pexels-photo-13068366.jpeg",
    title: "Luna Frost Pendant",
    desc: "Elegant frosted glass pendant with ambient glow.",
    wattage: "28W",
    material: "Glass",
    price: "$340.00",
    badge: "NEW COLLECTION",
    category: "Home Accents",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 27,
    image:
      "https://images.pexels.com/photos/32937223/pexels-photo-32937223.jpeg",
    title: "Imperial Crystal Crown",
    desc: "Statement crystal chandelier for luxury interiors.",
    wattage: "60W x 14",
    material: "Crystal",
    price: "$4,200.00",
    badge: "PREMIUM",
    category: "Ceiling Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 28,
    image:
      "https://images.pexels.com/photos/38751950/pexels-photo-38751950.jpeg",
    title: "Nordic Beam Pendant",
    desc: "Minimalist Scandinavian-inspired pendant fixture.",
    wattage: "32W",
    material: "Oak",
    price: "$590.00",
    badge: "TRENDING",
    category: "Ceiling Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 29,
    image:
      "https://images.pexels.com/photos/35068509/pexels-photo-35068509.jpeg",
    title: "Regal Wall Lantern",
    desc: "Classic lantern wall fixture with brass accents.",
    wattage: "40W",
    material: "Brass",
    price: "$220.00",
    badge: "POPULAR",
    category: "Wall Lights",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 30,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=1000&q=80",
    title: "Glow Edge Sconce",
    desc: "Modern wall light with seamless illumination.",
    wattage: "18W",
    material: "Aluminum",
    price: "$160.00",
    badge: "BEST SELLER",
    category: "Wall Lights",
    subCategory: "Modern",
    available: true,
  },
    
          {
    id: 31,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=1000&q=80",
    title: "Diamond Crystal Sconce",
    desc: "Luxury crystal wall fixture with shimmering finish.",
    wattage: "22W",
    material: "Crystal",
    price: "$395.00",
    badge: "LUXURY",
    category: "Wall Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 32,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    title: "Harmony Table Lamp",
    desc: "Elegant ceramic lamp for bedrooms and lounges.",
    wattage: "12W",
    material: "Ceramic",
    price: "$110.00",
    badge: "POPULAR",
    category: "Lamps",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 33,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    title: "Vertex LED Desk Lamp",
    desc: "Adjustable desk lamp with touch controls.",
    wattage: "10W",
    material: "Aluminum",
    price: "$85.00",
    badge: "SMART",
    category: "Lamps",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 34,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    title: "Royal Amber Lamp",
    desc: "Crystal-inspired table lamp with warm glow.",
    wattage: "15W",
    material: "Glass",
    price: "$260.00",
    badge: "LUXURY",
    category: "Lamps",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 35,
    image:
      "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=1000&q=80",
    title: "Auric Floor Lamp",
    desc: "Tall designer floor lamp with premium finish.",
    wattage: "28W",
    material: "Steel",
    price: "$390.00",
    badge: "TRENDING",
    category: "Lamps",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 36,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
    title: "Garden Beacon",
    desc: "Weather-resistant outdoor pathway fixture.",
    wattage: "15W",
    material: "Steel",
    price: "$135.00",
    badge: "BEST SELLER",
    category: "Outdoor Lights",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 37,
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=80",
    title: "Solar Horizon Light",
    desc: "Solar-powered outdoor lighting with dusk sensor.",
    wattage: "8W",
    material: "Polycarbonate",
    price: "$70.00",
    badge: "ECO",
    category: "Outdoor Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 38,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
    title: "Parkway Bollard",
    desc: "Architectural landscape lighting for pathways.",
    wattage: "16W",
    material: "Aluminum",
    price: "$180.00",
    badge: "POPULAR",
    category: "Outdoor Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 39,
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=80",
    title: "Radiance LED Panel",
    desc: "Slim ceiling panel delivering uniform brightness.",
    wattage: "40W",
    material: "Aluminum",
    price: "$130.00",
    badge: "TRENDING",
    category: "LED Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 40,
    image:
      "https://images.pexels.com/photos/20943579/pexels-photo-20943579.jpeg",
    title: "Smart Spectrum Bulb",
    desc: "Wi-Fi enabled bulb with millions of colors.",
    wattage: "12W",
    material: "Polycarbonate",
    price: "$55.00",
    badge: "SMART",
    category: "LED Lights",
    subCategory: "Modern",
    available: true,
  },
    
          {
    id: 41,
    image:
      "https://images.unsplash.com/photo-1726499638665-81bf136a888a?auto=format&fit=crop&w=1000&q=80",
    title: "Imperial Crystal Cascade",
    desc: "Luxurious cascading crystal chandelier with layered brilliance.",
    wattage: "60W x 16",
    material: "Crystal & Brass",
    price: "$4,850.00",
    badge: "PREMIUM",
    category: "Ceiling Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 42,
    image:
      "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1000&q=80",
    title: "Linear Luxe Pendant",
    desc: "Sleek linear pendant designed for contemporary interiors.",
    wattage: "45W",
    material: "Aluminum",
    price: "$780.00",
    badge: "NEW COLLECTION",
    category: "Ceiling Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 43,
    image:
      "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=1000&q=80",
    title: "Crystal Royale Sconce",
    desc: "Elegant crystal wall sconce with refined brass detailing.",
    wattage: "24W",
    material: "Crystal & Brass",
    price: "$350.00",
    badge: "LUXURY",
    category: "Wall Lights",
    subCategory: "Crystal",
    available: true,
  },

  {
    id: 44,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    title: "Classic Ivory Table Lamp",
    desc: "Timeless table lamp offering soft, comfortable illumination.",
    wattage: "15W",
    material: "Ceramic",
    price: "$135.00",
    badge: "POPULAR",
    category: "Lamps",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 45,
    image:
      "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=1000&q=80",
    title: "Modern Arc Floor Lamp",
    desc: "Statement floor lamp with a sweeping contemporary silhouette.",
    wattage: "30W",
    material: "Steel",
    price: "$450.00",
    badge: "TRENDING",
    category: "Lamps",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 46,
    image:
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1000&q=80",
    title: "Estate Outdoor Lantern",
    desc: "Elegant outdoor lantern designed for entrances and patios.",
    wattage: "20W",
    material: "Steel",
    price: "$210.00",
    badge: "POPULAR",
    category: "Outdoor Lights",
    subCategory: "Traditional",
    available: true,
  },

  {
    id: 47,
    image:
      "https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&w=1000&q=80",
    title: "Solar Garden Glow",
    desc: "Energy-efficient solar lighting for gardens and pathways.",
    wattage: "8W",
    material: "Aluminum",
    price: "$80.00",
    badge: "ECO",
    category: "Outdoor Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 48,
    image:
      "https://images.unsplash.com/photo-1565814329452-e1efa11c5b89?auto=format&fit=crop&w=1000&q=80",
    title: "UltraGlow LED Ceiling Panel",
    desc: "Ultra-slim LED panel providing bright, even ceiling illumination.",
    wattage: "36W",
    material: "Aluminum",
    price: "$125.00",
    badge: "BEST SELLER",
    category: "LED Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 49,
    image:
      "https://images.pexels.com/photos/14309813/pexels-photo-14309813.jpeg",
    title: "ColorSync Smart LED",
    desc: "Smart LED lighting with adjustable colors and brightness.",
    wattage: "15W",
    material: "Polycarbonate",
    price: "$65.00",
    badge: "SMART",
    category: "LED Lights",
    subCategory: "Modern",
    available: true,
  },

  {
    id: 50,
    image:
      "https://images.unsplash.com/photo-1726499638665-81bf136a888a?auto=format&fit=crop&w=1000&q=80",
    title: "Grand Crystal Finale",
    desc: "A spectacular statement chandelier designed for luxurious spaces.",
    wattage: "60W x 20",
    material: "Crystal & Brass",
    price: "$6,500.00",
    badge: "EXCLUSIVE",
    category: "Ceiling Lights",
    subCategory: "Crystal",
    available: true,
  },
];


export default products;