// Premium data and content for New Top Selection boutique website

export const businessDetails = {
  name: "New Top Selection",
  type: "Wholesale & Retail Designer Suits & Fabrics",
  owners: [
    { name: "K.L. Khurana", role: "Co-Founder & Senior Consultant" },
    { name: "Jitender Khurana", role: "Managing Director" }
  ],
  address: {
    line1: "E-14/A, Lower Ground Floor",
    line2: "Lajpat Nagar Part-II",
    city: "New Delhi",
    pincode: "110024",
    full: "E-14/A, Lower Ground Floor, Lajpat Nagar Part-II, New Delhi - 110024"
  },
  phones: [
    { label: "Landline", number: "011-41552170", value: "01141552170" },
    { label: "Mobile (WhatsApp)", number: "+91 9818934070", value: "+919818934070" },
    { label: "Mobile", number: "+91 9711972170", value: "+919711972170" }
  ],
  email: "newtopselection@gmail.com",
  timings: "10:30 AM - 8:30 PM (Tuesday Closed)",
  whatsappNumber: "919818934070" // WhatsApp primary for API prefilled link
};

export const heroSlides = [
  {
    id: 1,
    title: "Premium Designer Suits & Fabrics",
    subtitle: "A legacy of sophistication, trust, and luxury ethnic fashion in Delhi since generations.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=75&w=1400&auto=format&fit=crop&fm=webp",
    position: "80% 20%",
    ctaPrimary: "Explore Collection",
    ctaSecondary: "Contact Us"
  },
  {
    id: 2,
    title: "Wholesale & Retail Fashion Collection",
    subtitle: "Supplying premier handwoven fabrics, boutique designs, and bridal wear to retailers across India.",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=75&w=1400&auto=format&fit=crop&fm=webp",
    position: "80% 25%",
    ctaPrimary: "View Collections",
    ctaSecondary: "Inquire Now"
  },
  {
    id: 3,
    title: "Craftsmanship In Every Thread",
    subtitle: "Exquisite brocades, hand-woven silks, pure georgettes, and custom bridal wear designed to wow.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=75&w=1400&auto=format&fit=crop&fm=webp",
    position: "center 30%",
    ctaPrimary: "See Gallery",
    ctaSecondary: "Visit Store"
  }
];

export const categories = [
  {
    id: "designer-suits",
    name: "Designer Suits",
    description: "Tailored masterpieces with intricate handcrafting, zari borders, and contemporary tailoring.",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "premium-fabrics",
    name: "Premium Fabrics",
    description: "Pure Banarasi Silk, Raw Silk, Georgettes, Organza, Velvet, and high-end boutique cottons.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "wedding-collection",
    name: "Wedding Collection",
    description: "Glorious bridal suits, lehenga fabrics, and heavy-work ethnic ensembles designed for your special day.",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "party-wear",
    name: "Party Wear",
    description: "Sophisticated designer suits, premium dynamic cuts, and fusion ethnic outfits for celebrations.",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    description: "Freshly sourced contemporary designer patterns and fabric textures matching modern trends.",
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "wholesale-collection",
    name: "Wholesale Collection",
    description: "Bulk designer catalogs and custom fabric assortments offered at competitive industry pricing.",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "ethnic-fashion",
    name: "Ethnic Fashion",
    description: "Timeless traditional designs blending rich Indian heritage with modern styling frameworks.",
    image: "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop"
  }
];

export const featuredProducts = [
  {
    id: 1,
    name: "Royal Banarasi Katan Silk Ensemble",
    price: "Premium Range",
    category: "designer-suits",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop&fm=webp",
    description: "Exquisite hand-woven Banarasi pure silk suit with luxury zari bootis and a matching grand border dupatta.",
    specifications: ["100% Pure Silk", "Zari weaving", "Includes unstitched suit fabric & dupatta", "Dry clean only"]
  },
  {
    id: 2,
    name: "Pure Georgette Handcrafted Chikankari",
    price: "Designer Boutique",
    category: "ethnic-fashion",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=600&auto=format&fit=crop&fm=webp",
    description: "Timeless Lucknowi hand-embroidered chikankari with subtle Mukaish detailing, stitched to customized boutique measurements.",
    specifications: ["Pure Lucknow Georgette", "Handmade Chikankari", "Mukaish gold highlights", "Exclusive piece"]
  },
  {
    id: 3,
    name: "Gold-Weaved Brocade Fabric Roll",
    price: "By The Meter",
    category: "premium-fabrics",
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=600&auto=format&fit=crop",
    description: "Luxurious heavy gold brocade fabric suitable for custom sherwanis, bridal blouses, high-end jackets, and designer suits.",
    specifications: ["Brocade Silk blend", "High density gold thread", "44 inch width", "Wholesale bundles available"]
  },
  {
    id: 4,
    name: "Intricate Kashmiri Pashmina Wool Suit",
    price: "Heritage Collection",
    category: "new-arrivals",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=600&auto=format&fit=crop",
    description: "Ultra-soft premium Pashmina wool unstitched suit material featuring beautiful Kashmiri Tilla embroidery detailing.",
    specifications: ["100% Pure Pashmina Wool", "Handmade Tilla work", "Extremely warm and soft texture", "Imported border trims"]
  },
  {
    id: 5,
    name: "Luxury Velvet Royal Bridal Suit Material",
    price: "Wedding Exclusive",
    category: "wedding-collection",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=600&auto=format&fit=crop&fm=webp",
    description: "Royal deep crimson velvet suit material with elaborate dabka, nakshi, and hand-embroidered stone motifs.",
    specifications: ["Premium Micro-Velvet 9000", "Heavily hand-embroidered neckline & border", "Silk satin lining material included", "Bridal collection"]
  },
  {
    id: 6,
    name: "Premium Italian Crepe Printed Collection",
    price: "Modern Boutique",
    category: "party-wear",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=600&auto=format&fit=crop",
    description: "Bespoke digital prints on high-twist pure Italian crepe fabric, perfect for modern suits, kurtas, and coordinates.",
    specifications: ["100% Pure Italian Crepe", "Breathable digital pigment print", "Anti-shrink & color-fast", "Perfect drape quality"]
  }
];

export const galleryItems = [
  {
    id: 1,
    title: "Elegant Boutique Showroom Layout",
    category: "Store Visual",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-2 md:row-span-2"
  },
  {
    id: 2,
    title: "Handcrafted Zardozi Stitch Closeup",
    category: "Embroidery Closeup",
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-1 md:row-span-1"
  },
  {
    id: 3,
    title: "Premium Italian Silk Fabric Roll",
    category: "Fabric Texture",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-1 md:row-span-2"
  },
  {
    id: 4,
    title: "Gold Brocade Threads",
    category: "Fabric Texture",
    image: "https://images.unsplash.com/photo-1606744824163-985d376605aa?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-1 md:row-span-1"
  },
  {
    id: 5,
    title: "Royal Red Designer Anarkali Style",
    category: "Designer Suit",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop&fm=webp",
    cols: "md:col-span-1 md:row-span-2"
  },
  {
    id: 6,
    title: "Bridal Heavy Handcrafted Lehenga Fabric",
    category: "Wedding Showcase",
    image: "https://images.unsplash.com/photo-1608748010899-18f300247112?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-2 md:row-span-1"
  },
  {
    id: 7,
    title: "Draped Royal Purple Velvet Material",
    category: "Fabric Texture",
    image: "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-1 md:row-span-1"
  },
  {
    id: 8,
    title: "Classic Designer Boutique Displays",
    category: "Boutique Visual",
    image: "https://images.unsplash.com/photo-1583391265517-35bbdad01209?q=80&w=800&auto=format&fit=crop",
    cols: "md:col-span-1 md:row-span-1"
  }
];

export const valuePillars = [
  {
    title: "Premium Quality Fabrics",
    description: "We strictly source pure materials: Mulberry Silks, pure Georgettes, rich Crepes, and organic linens with certified thread counts.",
    icon: "Award" // Mapped in App.jsx to Lucide icons
  },
  {
    title: "Latest Fashion Trends",
    description: "Our designer suite catalog updates weekly, adapting directly to high-fashion bridal designs, TV aesthetics, and boutique styles.",
    icon: "Sparkles"
  },
  {
    title: "Wholesale & Retail Supply",
    description: "Dual pricing power. We cater to wholesale buyers (boutiques, local retailers, tailors) as well as single-purchase fashionistas.",
    icon: "Layers"
  },
  {
    title: "Trusted Service Since Years",
    description: "K.L. Khurana and Jitender Khurana have built long-standing relationships with retail families and boutique owners nationwide.",
    icon: "ShieldCheck"
  },
  {
    title: "Vast & Expansive Collection",
    description: "Hundreds of unique catalogs. Over thousands of running fabric yards in multiple embroideries, block prints, and custom textures.",
    icon: "Grid"
  },
  {
    title: "Delhi's Fashion Expertise",
    description: "Deep roots in Lajpat Nagar Part-II, the core epicenter of ethnic Indian fashion. We understand elite taste and custom fits.",
    icon: "MapPin"
  }
];

export const wholesaleFeatures = [
  {
    title: "Bulk Ordering Options",
    description: "Flexible minimum order quantities (MOQ) for boutique startups, tailors, and garment producers across India."
  },
  {
    title: "Direct Mills & Weavers Network",
    description: "Bypassing middlemen allows us to offer high-quality Banarasi, Surat, and Lucknowi weaves at highly competitive prices."
  },
  {
    title: "Catalog Pre-orders & Exclusivity",
    description: "Wholesale customers receive early digital catalogs to pre-book upcoming festival fabrics and bridal seasonal trends."
  },
  {
    title: "Nationwide Secure Shipping",
    description: "Well-established logistics partnerships to ensure safe, insured, and tracked shipping directly to your retail shop door."
  }
];
