
const createProducts = (category, items, startId) =>
  items.map(([name, price, image], index) => ({
    id: startId + index,
    name,
    category,
    price,
    image: `https://images.unsplash.com/${image}?w=600`
  }));

// FASHION - 12 PRODUCTS
const fashionProducts = createProducts("Fashion", [
  ["Classic Sneakers", 1899, "photo-1542291026-7eec264c27ff"],
  ["Premium Backpack", 1499, "photo-1553062407-98eeb64c6a62"],
  ["Designer Handbag", 2799, "photo-1584917865442-de89df76afd3"],
  ["Classic Sunglasses", 999, "photo-1511499767150-a48a237f0083"],
  ["Luxury Wristwatch", 2199, "photo-1524592094714-0f0654e20314"],
  ["Stylish Shoes", 2499, "photo-1543163521-1bf539c55dd2"],
  ["Leather Handbag", 3299, "photo-1590874103328-eac38a683ce7"],
  ["Casual Sneakers", 1799, "photo-1525966222134-fcfa99b8ae77"],
  ["Travel Backpack", 1999, "photo-1622560480654-d96214fdc887"],
  ["Fashion Watch", 2599, "photo-1524805444758-089113d48a6d"],
  ["Leather Wallet", 899, "photo-1627123424574-724758594e93"],
  ["Premium Shoes", 2999, "photo-1495555961986-6d4c1ecb7be3"]
], 1);

// DRESS - 12 PRODUCTS
const dressProducts = [
  {
    id: 13,
    name: "Men's Cotton Shirt",
    category: "Dress",
    price: 999,
    image: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600"
  },
  {
    id: 14,
    name: "Women's Floral Dress",
    category: "Dress",
    price: 1499,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600"
  },
  {
    id: 15,
    name: "Men's Casual T-Shirt",
    category: "Dress",
    price: 699,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600"
  },
  {
    id: 16,
    name: "Women's Kurti",
    category: "Dress",
    price: 1299,
    image: "https://images.unsplash.com/photo-1583391733956-6c78276477e8?w=600"
  },
  {
    id: 17,
    name: "Men's Traditional Kurta",
    category: "Dress",
    price: 1499,
    image: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600"
  },
  {
    id: 18,
    name: "Women's Silk Saree",
    category: "Dress",
    price: 2499,
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=600"
  },
  {
    id: 19,
    name: "Men's Denim Jacket",
    category: "Dress",
    price: 1899,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600"
  },
  {
    id: 20,
    name: "Women's Anarkali Suit",
    category: "Dress",
    price: 1999,
    image: "https://images.unsplash.com/photo-1585487000160-6ebcfcea7b5b?w=600"
  },
  {
    id: 21,
    name: "Men's Traditional Dhoti",
    category: "Dress",
    price: 999,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600"
  },
  {
    id: 22,
    name: "Women's Lehenga",
    category: "Dress",
    price: 2999,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600"
  },
  {
    id: 23,
    name: "Men's Formal Shirt",
    category: "Dress",
    price: 1199,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=600"
  },
  {
    id: 24,
    name: "Women's Ethnic Suit",
    category: "Dress",
    price: 1799,
    image: "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?w=600"
  }
];

// ELECTRONICS - 12 PRODUCTS
const electronicsProducts = createProducts("Electronics", [
  ["Premium Headphones", 2499, "photo-1505740420928-5e560c06d30e"],
  ["Luxury Smart Watch", 3299, "photo-1523275335684-37898b6baf30"],
  ["Wireless Speaker", 1999, "photo-1608043152269-423dbba4e7e1"],
  ["Digital Camera", 8999, "photo-1516035069371-29a1b244cc32"],
  ["Modern Laptop", 55999, "photo-1496181133206-80ce9b88a853"],
  ["Wireless Earbuds", 1799, "photo-1606220945770-b5b6c2c55bf1"],
  ["Premium Keyboard", 2999, "photo-1587829741301-dc798b83add3"],
  ["Gaming Controller", 3499, "photo-1593305841991-05c297ba4575"],
  ["Tablet Device", 18999, "photo-1544244015-0df4b3ffc6b0"],
  ["Modern Monitor", 12999, "photo-1527443224154-c4a3942d3acf"],
  ["Smartphone", 24999, "photo-1511707171634-5f897ff02aa9"],
  ["Computer Mouse", 799, "photo-1527814050087-3793815479db"]
], 25);

// APPLIANCES - 12 PRODUCTS
const appliancesProducts = createProducts("Appliances", [
  ["Modern Washing Machine", 24999, "photo-1626806787461-102c1bfaaea1"],
  ["Premium Refrigerator", 32999, "photo-1571175443880-49e1d25b2bc5"],
  ["Modern Coffee Maker", 3499, "photo-1517668808822-9ebb02f2a0e6"],
  ["Electric Kettle", 1499, "photo-1594213114663-d94db9b1716a"],
  ["Kitchen Blender", 2499, "photo-1570222094114-d054a817e56b"],
  ["Air Conditioner", 28999, "photo-1631545806609-7b1f6e9e8a8b"],
  ["Modern Microwave", 8999, "photo-1585659722983-3a675dabf23d"],
  ["Vacuum Cleaner", 5999, "photo-1558317374-067fb5f30001"],
  ["Electric Toaster", 1299, "photo-1585238342024-78d387f4a707"],
  ["Kitchen Appliance", 3999, "photo-1556911220-bff31c812dba"],
  ["Premium Mixer", 2999, "photo-1570222094114-d054a817e56b"],
  ["Modern Home Appliance", 4999, "photo-1556912172-45b7abe8b7e1"]
], 37);

// FURNITURE - 12 PRODUCTS
const furnitureProducts = createProducts("Furniture", [
  ["Luxury Sofa", 18999, "photo-1555041469-a586c61ea9bc"],
  ["Modern Chair", 5999, "photo-1505693416388-ac5ce068fe85"],
  ["Wooden Table", 8999, "photo-1499933374294-4584851497cc"],
  ["Modern Living Room", 24999, "photo-1600210492486-724fe5c67fb0"],
  ["Designer Chair", 7499, "photo-1598300056393-4aac492f4344"],
  ["Bedroom Furniture", 29999, "photo-1616486338812-3dadae4b4ace"],
  ["Wooden Furniture", 12999, "photo-1538688423619-a81d3f23454b"],
  ["Modern Study Table", 6999, "photo-1497366754035-f200968a6e72"],
  ["Luxury Bed", 34999, "photo-1505693416388-ac5ce068fe85"],
  ["Dining Table", 15999, "photo-1617806118233-18e1de247200"],
  ["Modern Bookshelf", 8999, "photo-1594620302200-9a762244a156"],
  ["Premium Interior Chair", 4999, "photo-1567538096630-e0c55bd6374c"]
], 49);

// ALL 60 PRODUCTS
export const productsData = [
  ...fashionProducts,
  ...dressProducts,
  ...electronicsProducts,
  ...appliancesProducts,
  ...furnitureProducts
];

export default productsData;
