export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  specifications: Record<string, string>;
  tags?: string[];
}

export const CATEGORIES = [
  "All",
  "Strength",
  "Cardio",
  "Recovery",
  "Apparel",
  "Accessories"
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Hex Dumbbell Set (5-25kg)",
    brand: "Iron Grip",
    category: "Strength",
    price: 12499,
    originalPrice: 15999,
    rating: 5,
    reviews: 428,
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=800&h=1000&fit=crop",
    description: "Premium rubber-encased hex dumbbells with ergonomic chrome handles. Designed for durability and maximum grip during intense sessions.",
    specifications: {
      "Material": "Virgin Rubber / Steel",
      "Handle": "Knurled Chrome",
      "Set Includes": "5kg, 10kg, 15kg, 20kg, 25kg pairs",
      "Warranty": "2 Years"
    },
    tags: ["TOP PICK", "BEST SELLER"]
  },
  {
    id: "2",
    name: "Competition Kettlebell 16kg",
    brand: "Iron Grip",
    category: "Strength",
    price: 4299,
    originalPrice: 5499,
    rating: 5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?w=800&h=1000&fit=crop",
    description: "Standard competition size kettlebell with a smooth finish and wide handle for dynamic movements.",
    specifications: {
      "Weight": "16kg",
      "Material": "Cast Iron",
      "Finish": "Powder Coated",
      "Handle Diameter": "35mm"
    },
    tags: ["HOT"]
  },
  {
    id: "3",
    name: "Performance Power Rack",
    brand: "Titan",
    category: "Strength",
    price: 45999,
    originalPrice: 55000,
    rating: 5,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1534367610401-9f5ed68180aa?w=800&h=1000&fit=crop",
    description: "Heavy-duty 3x3\" steel power rack with multi-grip pull-up bar and J-cups. The foundation of any serious home gym.",
    specifications: {
      "Steel": "11-Gauge Steel",
      "Capacity": "450kg",
      "Height": "90 inches",
      "Includes": "J-Cups, Safety Spotters"
    },
    tags: ["PREMIUM"]
  },
  {
    id: "4",
    name: "Olympic Barbell 20kg",
    brand: "Rogue",
    category: "Strength",
    price: 18999,
    originalPrice: 22000,
    rating: 5,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1567598508481-65985588e295?w=800&h=1000&fit=crop",
    description: "Multi-purpose Olympic barbell with dual knurl marks and a bright zinc finish. Perfect for squats, deadlifts, and cleans.",
    specifications: {
      "Weight": "20kg",
      "Diameter": "28.5mm",
      "Tensile Strength": "190,000 PSI",
      "Bushings": "Bronze"
    },
    tags: ["TOP PICK"]
  },
  {
    id: "5",
    name: "Adjustable Bench G3",
    brand: "Iron Grip",
    category: "Strength",
    price: 14999,
    originalPrice: 18500,
    rating: 5,
    reviews: 245,
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800&h=1000&fit=crop",
    description: "Commercial-grade adjustable bench with 7 back positions and 3 seat positions. High-density foam padding for comfort.",
    specifications: {
      "Positions": "7 (Decline to 90°)",
      "Capacity": "350kg",
      "Padding": "High-Density Foam",
      "Wheels": "Built-in for transport"
    }
  },
  {
    id: "6",
    name: "Air Bike Pro",
    brand: "Assault",
    category: "Cardio",
    price: 68999,
    originalPrice: 75000,
    rating: 5,
    reviews: 187,
    image: "https://images.unsplash.com/photo-1522898467493-49726bf28798?w=800&h=1000&fit=crop",
    description: "The ultimate metabolic conditioning tool. Heavy-duty steel frame and high-output fan for infinite resistance.",
    specifications: {
      "Resistance": "Air Resistance",
      "Console": "LCD with HIIT programs",
      "Drive": "Chain Drive",
      "Weight": "52kg"
    },
    tags: ["HOT"]
  },
  {
    id: "7",
    name: "Speed Jump Rope",
    brand: "Iron Grip",
    category: "Cardio",
    price: 1299,
    rating: 5,
    reviews: 542,
    image: "https://images.unsplash.com/photo-1606902965551-dce093cda6e7?w=800&h=1000&fit=crop",
    description: "Ultra-fast ball bearing speed rope for double unders and high-intensity cardio.",
    specifications: {
      "Cables": "Adjustable Steel Cable",
      "Bearings": "High-Speed Ball Bearings",
      "Handle": "Aluminum",
      "Length": "3 Meters"
    }
  },
  {
    id: "8",
    name: "Percussion Massage Gun",
    brand: "Theragun",
    category: "Recovery",
    price: 24999,
    originalPrice: 29999,
    rating: 5,
    reviews: 321,
    image: "https://images.unsplash.com/photo-1620733723572-11c53f73a416?w=800&h=1000&fit=crop",
    description: "Professional-grade percussion therapy device for deep muscle treatment and faster recovery.",
    specifications: {
      "Speeds": "5 Built-in speeds",
      "Battery": "150 minutes",
      "Force": "27kg no-stall force",
      "Attachments": "6 Pro attachments"
    },
    tags: ["NEW"]
  },
  {
    id: "9",
    name: "High-Density Foam Roller",
    brand: "Iron Grip",
    category: "Recovery",
    price: 1899,
    rating: 5,
    reviews: 890,
    image: "https://images.unsplash.com/photo-1601925228054-84a7c4a08d30?w=800&h=1000&fit=crop",
    description: "Extra firm foam roller for myofascial release and muscle soreness relief.",
    specifications: {
      "Material": "High-Density EPP",
      "Length": "60cm",
      "Diameter": "15cm",
      "Firmness": "Extra Firm"
    }
  },
  {
    id: "10",
    name: "Performance Tech Tee",
    brand: "Iron Grip",
    category: "Apparel",
    price: 2499,
    originalPrice: 3200,
    rating: 5,
    reviews: 1205,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&h=1000&fit=crop",
    description: "Moisture-wicking, breathable performance tee designed for maximum range of motion.",
    specifications: {
      "Fabric": "88% Polyester / 12% Spandex",
      "Fit": "Athletic Fit",
      "Features": "Anti-odor, Quick-dry",
      "Sizes": "S, M, L, XL, XXL"
    },
    tags: ["BEST SELLER"]
  },
  {
    id: "11",
    name: "Compression Training Shorts",
    brand: "Iron Grip",
    category: "Apparel",
    price: 1999,
    rating: 5,
    reviews: 456,
    image: "https://images.unsplash.com/photo-1562886877-f72c26d9c8e2?w=800&h=1000&fit=crop",
    description: "Dual-layer training shorts with built-in compression liner for support and comfort.",
    specifications: {
      "Liner": "Built-in Compression",
      "Pockets": "Hidden phone pocket",
      "Waist": "Elastic with drawstring",
      "Length": "7 inch inseam"
    }
  },
  {
    id: "12",
    name: "Weightlifting Belt (Leather)",
    brand: "Iron Grip",
    category: "Accessories",
    price: 3499,
    originalPrice: 4500,
    rating: 5,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=1000&fit=crop",
    description: "4-inch wide genuine leather weightlifting belt with double-prong buckle for maximum core support.",
    specifications: {
      "Material": "Genuine Suede Leather",
      "Width": "4 inches",
      "Thickness": "10mm",
      "Buckle": "Stainless Steel Double Prong"
    },
    tags: ["TOP PICK"]
  },
  {
    id: "13",
    name: "Padded Lifting Straps",
    brand: "Iron Grip",
    category: "Accessories",
    price: 899,
    rating: 5,
    reviews: 1560,
    image: "https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?w=800&h=1000&fit=crop",
    description: "Heavy-duty cotton lifting straps with neoprene padding for wrist comfort during heavy pulls.",
    specifications: {
      "Material": "Heavy-Duty Cotton",
      "Padding": "5mm Neoprene",
      "Length": "20 inches",
      "Sold as": "Pair"
    }
  },
  {
    id: "14",
    name: "Resistance Band Set (5pc)",
    brand: "Iron Grip",
    category: "Accessories",
    price: 2499,
    originalPrice: 3500,
    rating: 5,
    reviews: 782,
    image: "https://images.unsplash.com/photo-1598971639058-fab3c3109a3a?w=800&h=1000&fit=crop",
    description: "Set of 5 premium latex resistance bands for mobility, strength, and rehabilitation.",
    specifications: {
      "Material": "100% Natural Latex",
      "Levels": "X-Light to X-Heavy",
      "Includes": "Carry bag, Door anchor",
      "Length": "120cm each"
    }
  }
];
