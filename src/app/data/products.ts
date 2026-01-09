export interface Product {
  id: string;
  name: string;
  category: string;
  gender: 'boys' | 'girls' | 'babies' | 'unisex';
  ageGroup: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  description: string;
  fabric: string;
  careInstructions: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviews: number;
  inStock: boolean;
  isBestSeller?: boolean;
  isNewArrival?: boolean;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Cozy Cloud Hoodie',
    category: 'Hoodies',
    gender: 'boys',
    ageGroup: '4-8 years',
    price: 899,
    originalPrice: 1299,
    discount: 31,
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500',
    images: [
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500',
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500',
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500'
    ],
    description: 'Super soft and cozy hoodie perfect for playtime and cool evenings. Features a kangaroo pocket and adjustable drawstring hood.',
    fabric: '100% Premium Cotton Fleece',
    careInstructions: 'Machine wash cold, tumble dry low, do not bleach',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Cloud Gray', hex: '#D3D3D3' },
      { name: 'Pastel Pink', hex: '#FFB6C1' }
    ],
    rating: 4.8,
    reviews: 124,
    inStock: true,
    isBestSeller: true,
    isNewArrival: false
  },
  {
    id: '2',
    name: 'Rainbow Dreams Dress',
    category: 'Dresses',
    gender: 'girls',
    ageGroup: '3-7 years',
    price: 1199,
    originalPrice: 1599,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500',
      'https://images.unsplash.com/photo-1561053720-76cd73ff22c3?w=500'
    ],
    description: 'Adorable twirl-worthy dress with soft pastel colors. Perfect for parties, playdates, and special occasions.',
    fabric: 'Soft Cotton Blend with Tulle Overlay',
    careInstructions: 'Hand wash or gentle machine wash, lay flat to dry',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y'],
    colors: [
      { name: 'Pastel Rainbow', hex: '#FFB6C1' },
      { name: 'Lavender', hex: '#E6E6FA' },
      { name: 'Mint', hex: '#98FB98' }
    ],
    rating: 4.9,
    reviews: 89,
    inStock: true,
    isBestSeller: true,
    isNewArrival: true
  },
  {
    id: '3',
    name: 'Little Explorer Romper',
    category: 'Rompers',
    gender: 'babies',
    ageGroup: '0-2 years',
    price: 699,
    image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500',
    images: [
      'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=500',
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500'
    ],
    description: 'Comfortable and cute one-piece romper with snap closures for easy diaper changes.',
    fabric: '100% Organic Cotton',
    careInstructions: 'Machine wash gentle, tumble dry low',
    sizes: ['0-3M', '3-6M', '6-12M', '12-18M', '18-24M'],
    colors: [
      { name: 'Soft Blue', hex: '#B0E0E6' },
      { name: 'Peachy', hex: '#FFDAB9' },
      { name: 'Mint Cream', hex: '#F5FFFA' }
    ],
    rating: 4.7,
    reviews: 156,
    inStock: true,
    isNewArrival: true
  },
  {
    id: '4',
    name: 'Adventure Shorts Set',
    category: 'Sets',
    gender: 'boys',
    ageGroup: '2-6 years',
    price: 799,
    originalPrice: 999,
    discount: 20,
    image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=500',
    images: [
      'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=500'
    ],
    description: 'Comfortable t-shirt and shorts set perfect for active play. Breathable fabric keeps kids cool all day.',
    fabric: 'Cotton Jersey Blend',
    careInstructions: 'Machine wash cold, tumble dry low',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y'],
    colors: [
      { name: 'Ocean Blue', hex: '#4682B4' },
      { name: 'Sunny Yellow', hex: '#FFD700' },
      { name: 'Forest Green', hex: '#90EE90' }
    ],
    rating: 4.6,
    reviews: 92,
    inStock: true,
    isBestSeller: false
  },
  {
    id: '5',
    name: 'Butterfly Garden Tutu',
    category: 'Skirts',
    gender: 'girls',
    ageGroup: '2-8 years',
    price: 649,
    image: 'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500',
    images: [
      'https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500'
    ],
    description: 'Fluffy, twirly tutu skirt that makes every day feel magical. Elastic waistband for comfortable all-day wear.',
    fabric: 'Multi-layer Soft Tulle',
    careInstructions: 'Hand wash cold, air dry only',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Pink Blush', hex: '#FFB6C1' },
      { name: 'Lavender', hex: '#E6E6FA' },
      { name: 'Sky Blue', hex: '#87CEEB' }
    ],
    rating: 4.8,
    reviews: 67,
    inStock: true,
    isNewArrival: true
  },
  {
    id: '6',
    name: 'Dino Print Pajama Set',
    category: 'Sleepwear',
    gender: 'boys',
    ageGroup: '3-8 years',
    price: 899,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500'
    ],
    description: 'Fun dinosaur-themed pajama set for cozy bedtimes. Soft fabric ensures comfortable sleep.',
    fabric: '100% Cotton Knit',
    careInstructions: 'Machine wash warm, tumble dry low',
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Navy Blue', hex: '#000080' },
      { name: 'Green', hex: '#90EE90' }
    ],
    rating: 4.7,
    reviews: 103,
    inStock: true,
    isBestSeller: true
  },
  {
    id: '7',
    name: 'Sweet Dreams Onesie',
    category: 'Sleepwear',
    gender: 'babies',
    ageGroup: '0-12 months',
    price: 549,
    image: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500',
    images: [
      'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=500'
    ],
    description: 'Ultra-soft onesie for peaceful nights. Features envelope neckline and covered feet.',
    fabric: '100% Organic Cotton',
    careInstructions: 'Machine wash gentle, tumble dry low',
    sizes: ['0-3M', '3-6M', '6-9M', '9-12M'],
    colors: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Powder Blue', hex: '#B0E0E6' },
      { name: 'Soft Pink', hex: '#FFB6C1' }
    ],
    rating: 4.9,
    reviews: 201,
    inStock: true,
    isBestSeller: true
  },
  {
    id: '8',
    name: 'Sunshine T-Shirt',
    category: 'T-Shirts',
    gender: 'unisex',
    ageGroup: '2-8 years',
    price: 399,
    originalPrice: 599,
    discount: 33,
    image: 'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=500',
    images: [
      'https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?w=500'
    ],
    description: 'Basic essential tee in vibrant colors. Perfect for everyday wear and layering.',
    fabric: '100% Cotton Jersey',
    careInstructions: 'Machine wash cold, tumble dry low',
    sizes: ['2Y', '3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Yellow', hex: '#FFD700' },
      { name: 'Sky Blue', hex: '#87CEEB' },
      { name: 'Coral', hex: '#FF7F50' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    rating: 4.5,
    reviews: 178,
    inStock: true
  },
  {
    id: '9',
    name: 'Denim Overalls',
    category: 'Bottoms',
    gender: 'unisex',
    ageGroup: '1-6 years',
    price: 1099,
    image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500',
    images: [
      'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500'
    ],
    description: 'Classic denim overalls with adjustable straps and multiple pockets. A timeless wardrobe staple.',
    fabric: 'Soft Denim Cotton',
    careInstructions: 'Machine wash cold, line dry',
    sizes: ['12M', '18M', '2Y', '3Y', '4Y', '5Y', '6Y'],
    colors: [
      { name: 'Light Blue Denim', hex: '#ADD8E6' },
      { name: 'Classic Blue', hex: '#4682B4' }
    ],
    rating: 4.7,
    reviews: 85,
    inStock: true
  },
  {
    id: '10',
    name: 'Princess Party Dress',
    category: 'Dresses',
    gender: 'girls',
    ageGroup: '3-8 years',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500',
    images: [
      'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=500'
    ],
    description: 'Elegant party dress with sparkly details and full skirt. Perfect for birthdays and celebrations.',
    fabric: 'Satin and Tulle with Sequin Details',
    careInstructions: 'Dry clean only',
    sizes: ['3Y', '4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Rose Pink', hex: '#FFB6C1' },
      { name: 'Lilac', hex: '#DDA0DD' },
      { name: 'Sky Blue', hex: '#87CEEB' }
    ],
    rating: 4.9,
    reviews: 143,
    inStock: true,
    isNewArrival: true
  },
  {
    id: '11',
    name: 'Sporty Track Pants',
    category: 'Bottoms',
    gender: 'boys',
    ageGroup: '4-8 years',
    price: 649,
    image: 'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500',
    images: [
      'https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=500'
    ],
    description: 'Comfortable athletic pants with elastic waistband. Great for sports and active play.',
    fabric: 'Polyester Blend with Moisture Wicking',
    careInstructions: 'Machine wash cold, tumble dry low',
    sizes: ['4Y', '5Y', '6Y', '7Y', '8Y'],
    colors: [
      { name: 'Navy', hex: '#000080' },
      { name: 'Black', hex: '#000000' },
      { name: 'Gray', hex: '#808080' }
    ],
    rating: 4.6,
    reviews: 74,
    inStock: true
  },
  {
    id: '12',
    name: 'Bunny Ears Beanie',
    category: 'Accessories',
    gender: 'babies',
    ageGroup: '0-2 years',
    price: 299,
    image: 'https://images.unsplash.com/photo-1601925240970-98447486fcdb?w=500',
    images: [
      'https://images.unsplash.com/photo-1601925240970-98447486fcdb?w=500'
    ],
    description: 'Adorable beanie with cute bunny ears. Keeps little heads warm and cozy.',
    fabric: 'Soft Knit Cotton',
    careInstructions: 'Hand wash cold, lay flat to dry',
    sizes: ['0-6M', '6-12M', '12-24M'],
    colors: [
      { name: 'Pink', hex: '#FFB6C1' },
      { name: 'Gray', hex: '#D3D3D3' },
      { name: 'White', hex: '#FFFFFF' }
    ],
    rating: 4.8,
    reviews: 92,
    inStock: true,
    isNewArrival: true
  }
];

export const categories = [
  { name: 'Boys', image: 'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400', slug: 'boys' },
  { name: 'Girls', image: 'https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=400', slug: 'girls' },
  { name: 'Babies', image: 'https://images.unsplash.com/photo-1522771930-78848d9293e8?w=400', slug: 'babies' },
  { name: 'Accessories', image: 'https://images.unsplash.com/photo-1601925240970-98447486fcdb?w=400', slug: 'accessories' }
];
