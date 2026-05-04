import type { Collection, Product } from '../types'

/**
 * Fashion-oriented imagery (apparel, footwear, accessories, retail).
 * Source: Unsplash — https://unsplash.com/license
 */
/** Slugs verified HTTP 200 on images.unsplash.com (fashion / retail / portraits). */
const FASHION_PHOTO_IDS = [
  'photo-1434389677669-e08b4cac3105',
  'photo-1445205170230-053b83016050',
  'photo-1469334031218-e382a71b716b',
  'photo-1490481651871-ab68de25d43d',
  'photo-1515886657613-9f3515b0c78f',
  'photo-1549298916-b41d501d3772',
  'photo-1542291026-7eec264c27ff',
  'photo-1521572163474-6864f9cf17ab',
  'photo-1542272604-787c3835535d',
  'photo-1556821840-3a63f95609a7',
  'photo-1594633312681-425c7b97ccd1',
  'photo-1552374196-c4e7ffc6e126',
  'photo-1496747611176-843222e1e57c',
  'photo-1503341504253-dff4815485f1',
  'photo-1539109136881-3be0616acf4b',
  'photo-1532453288672-3a27e9be9efd',
  'photo-1441986300917-64674bd600d8',
  'photo-1523381210434-271e8be1f52b',
  'photo-1560250097-0b93528c311a',
  'photo-1584917865442-de89df76afd3',
] as const

function fashionImage(index: number): string {
  const id = FASHION_PHOTO_IDS[index % FASHION_PHOTO_IDS.length]
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=560&h=560&q=80`
}

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Ribbed Tank Top',
    mrp: 12.99,
    commissionPercentage: 10,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'White'],
    imageUrl: fashionImage(0),
  },
  {
    id: 'p2',
    name: 'High-Waist Jeans',
    mrp: 34.5,
    commissionPercentage: 12,
    sizes: ['26', '28', '30', '32'],
    colors: ['Blue', 'Black'],
    imageUrl: fashionImage(1),
  },
  {
    id: 'p3',
    name: 'Linen Blend Shirt',
    mrp: 22.0,
    commissionPercentage: 10,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Beige', 'Olive'],
    imageUrl: fashionImage(2),
  },
  {
    id: 'p4',
    name: 'Pleated Mini Skirt',
    mrp: 18.75,
    commissionPercentage: 11,
    sizes: ['XS', 'S', 'M'],
    colors: ['Black', 'Plaid'],
    imageUrl: fashionImage(3),
  },
  {
    id: 'p5',
    name: 'Chunky Sneakers',
    mrp: 45.0,
    commissionPercentage: 8,
    sizes: ['6', '7', '8', '9', '10'],
    colors: ['White', 'Grey'],
    imageUrl: fashionImage(4),
  },
  {
    id: 'p6',
    name: 'Crossbody Bag',
    mrp: 19.99,
    commissionPercentage: 10,
    sizes: ['One Size'],
    colors: ['Tan', 'Black'],
    imageUrl: fashionImage(5),
  },
  {
    id: 'p7',
    name: 'Satin Slip Dress',
    mrp: 28.0,
    commissionPercentage: 12,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Champagne', 'Navy'],
    imageUrl: fashionImage(6),
  },
  {
    id: 'p8',
    name: 'Crop Hoodie',
    mrp: 24.5,
    commissionPercentage: 9,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Grey', 'Pink'],
    imageUrl: fashionImage(7),
  },
  {
    id: 'p9',
    name: 'Oversized Blazer',
    mrp: 42.0,
    commissionPercentage: 11,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Black', 'Camel'],
    imageUrl: fashionImage(8),
  },
  {
    id: 'p10',
    name: 'Wide-Leg Trousers',
    mrp: 29.99,
    commissionPercentage: 10,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Stone', 'Navy'],
    imageUrl: fashionImage(9),
  },
  {
    id: 'p11',
    name: 'Mesh Long-Sleeve Top',
    mrp: 15.5,
    commissionPercentage: 10,
    sizes: ['S', 'M', 'L'],
    colors: ['Black', 'White'],
    imageUrl: fashionImage(10),
  },
  {
    id: 'p12',
    name: 'Denim Mini Dress',
    mrp: 26.0,
    commissionPercentage: 12,
    sizes: ['XS', 'S', 'M'],
    colors: ['Light Blue', 'Black'],
    imageUrl: fashionImage(11),
  },
  {
    id: 'p13',
    name: 'Quilted Puffer Jacket',
    mrp: 59.99,
    commissionPercentage: 9,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Olive', 'Black'],
    imageUrl: fashionImage(12),
  },
  {
    id: 'p14',
    name: 'Strappy Heels',
    mrp: 32.0,
    commissionPercentage: 11,
    sizes: ['6', '7', '8', '9'],
    colors: ['Nude', 'Black'],
    imageUrl: fashionImage(13),
  },
  {
    id: 'p15',
    name: 'Cable Knit Cardigan',
    mrp: 36.5,
    commissionPercentage: 10,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Cream', 'Rust'],
    imageUrl: fashionImage(14),
  },
  {
    id: 'p16',
    name: 'Baseball Cap',
    mrp: 9.99,
    commissionPercentage: 8,
    sizes: ['One Size'],
    colors: ['Black', 'Navy', 'Beige'],
    imageUrl: fashionImage(15),
  },
  {
    id: 'p17',
    name: 'Sheer Button Shirt',
    mrp: 21.0,
    commissionPercentage: 10,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory', 'Lilac'],
    imageUrl: fashionImage(16),
  },
  {
    id: 'p18',
    name: 'Pleated Wide Shorts',
    mrp: 17.25,
    commissionPercentage: 11,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Khaki', 'Black'],
    imageUrl: fashionImage(17),
  },
  {
    id: 'p19',
    name: 'Gold Hoop Earrings',
    mrp: 7.5,
    commissionPercentage: 12,
    sizes: ['One Size'],
    colors: ['Gold'],
    imageUrl: fashionImage(18),
  },
  {
    id: 'p20',
    name: 'Faux Leather Tote',
    mrp: 38.0,
    commissionPercentage: 10,
    sizes: ['One Size'],
    colors: ['Black', 'Brown'],
    imageUrl: fashionImage(19),
  },
]

export const MOCK_PREMADE_COLLECTIONS: Collection[] = [
  {
    id: 'pm1',
    name: 'Weekend Basics',
    uniqueLink: '',
    productIds: ['p1', 'p2', 'p6', 'p16'],
    createdAt: Date.now() - 86400000 * 30,
  },
  {
    id: 'pm2',
    name: 'Night Out',
    uniqueLink: '',
    productIds: ['p4', 'p7', 'p5', 'p14'],
    createdAt: Date.now() - 86400000 * 20,
  },
  {
    id: 'pm3',
    name: 'Office Capsule',
    uniqueLink: '',
    productIds: ['p9', 'p10', 'p3', 'p17'],
    createdAt: Date.now() - 86400000 * 10,
  },
]

/** Product IDs shown in Past Purchases (first-time home). */
export const MOCK_PAST_PURCHASE_IDS = ['p2', 'p5', 'p8', 'p12']

/** Product IDs for Recommended section. */
export const MOCK_RECOMMENDED_IDS = [
  'p1',
  'p3',
  'p4',
  'p6',
  'p7',
  'p9',
  'p11',
  'p15',
  'p18',
  'p20',
]

export function productsById(
  list: Product[],
): Record<string, Product> {
  return Object.fromEntries(list.map((p) => [p.id, p]))
}
