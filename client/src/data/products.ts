export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Toys' | 'Wears';
  imageUrl: string;
  description: string;
}

const TOYS_IMAGE = "https://plus.unsplash.com/premium_photo-1700028099087-2330d98e860a?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8c2V4JTIwdG95fGVufDB8fDB8fHww";
const WEARS_BOXER_IMAGE = "https://images.pexels.com/photos/8874879/pexels-photo-8874879.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";
const WEARS_THONG_IMAGE = "https://images.pexels.com/photos/11531187/pexels-photo-11531187.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500";

export const products: Product[] = [
  // Toys Category
  {
    id: "t1",
    name: "High-Tech Butt Plugs",
    price: 80,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "Experience unparalleled stimulation with our ergonomically designed high-tech plug. Features whisper-quiet vibrations and a velvety silicone finish for seamless comfort."
  },
  {
    id: "t2",
    name: "Rechargeable Prostate Massagers",
    price: 86,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "Targeted precision meets luxurious power. This waterproof massager offers deep, resonant rumbles tailored to hit the perfect spots with effortless control."
  },
  {
    id: "t3",
    name: "Vibration Strokers",
    price: 75,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "A symphony of sensation. Crafted with ultra-soft materials and customizable vibration patterns to elevate your solo play to an art form."
  },
  {
    id: "t4",
    name: "Multi-Speed Vibrating Rings",
    price: 66,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "Enhance intimacy for both partners. Designed with medical-grade silicone, delivering intense, targeted pulses exactly where they're desired most."
  },
  {
    id: "t5",
    name: "Smart Toy/Remote-Control Vibrators",
    price: 235,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "The pinnacle of connected pleasure. Relinquish control from anywhere in the world with our app-enabled, elegantly contoured smart vibrator."
  },
  {
    id: "t6",
    name: "Silicone Dildos",
    price: 45,
    category: "Toys",
    imageUrl: TOYS_IMAGE,
    description: "A minimalist masterpiece. Dual-density premium silicone provides a lifelike feel, elegantly sculpted for aesthetic appeal and deep satisfaction."
  },
  
  // Wears Category
  {
    id: "w1",
    name: "Designer Briefs",
    price: 30,
    category: "Wears",
    imageUrl: WEARS_BOXER_IMAGE,
    description: "Classic cut meets contemporary luxury. Woven from breathable, moisture-wicking modal blends that contour perfectly to your physique."
  },
  {
    id: "w2",
    name: "Premium Fabric Trunks",
    price: 25,
    category: "Wears",
    imageUrl: WEARS_BOXER_IMAGE,
    description: "The modern essential. Offering exceptional support with a sleek, low-profile silhouette and our signature non-rolling waistband."
  },
  {
    id: "w3",
    name: "Premium Fabric Boxer",
    price: 25,
    category: "Wears",
    imageUrl: WEARS_BOXER_IMAGE,
    description: "Unrestricted movement in sumptuously soft fabrics. A sophisticated approach to everyday comfort that never compromises on style."
  },
  {
    id: "w4",
    name: "Jockstraps",
    price: 35,
    category: "Wears",
    imageUrl: WEARS_THONG_IMAGE,
    description: "Bold, supportive, and undeniably striking. Engineered with high-stretch premium elastics and a lifting pouch for maximum visual impact."
  },
  {
    id: "w5",
    name: "Thong",
    price: 30,
    category: "Wears",
    imageUrl: WEARS_THONG_IMAGE,
    description: "Minimal coverage, maximum confidence. Designed to be entirely invisible under tailored garments while providing secure, comfortable support."
  },
  {
    id: "w6",
    name: "Harness",
    price: 45,
    category: "Wears",
    imageUrl: WEARS_THONG_IMAGE,
    description: "An architectural statement piece. Crafted with premium strapping and sleek matte hardware to emphasize form and invite closer attention."
  }
];
