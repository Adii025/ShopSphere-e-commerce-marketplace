// ShopSphere Catalog: 82 categories, 410 distinct products
const CATALOG_SPEC = [
  {
    "name": "Electronics",
    "slug": "electronics",
    "description": "Headphones, speakers, power banks, DACs & smart tech",
    "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Sony WH-1000XM5 Wireless ANC Headphones",
        "brand": "Sony",
        "price": 26990,
        "mrp": 34990,
        "stock": 24,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1001"
      },
      {
        "title": "JBL Charge 5 Portable Waterproof Bluetooth Speaker",
        "brand": "JBL",
        "price": 13999,
        "mrp": 18999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1002"
      },
      {
        "title": "Anker Prime 20000mAh 200W Fast Charging Power Bank",
        "brand": "Anker",
        "price": 8499,
        "mrp": 10999,
        "stock": 42,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1003"
      },
      {
        "title": "Bose QuietComfort Ultra Spatial Audio Earbuds",
        "brand": "Bose",
        "price": 22900,
        "mrp": 25900,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1004"
      },
      {
        "title": "Marshall Stanmore III Bluetooth Home Stereo Speaker",
        "brand": "Marshall",
        "price": 36999,
        "mrp": 41999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1005"
      }
    ]
  },
  {
    "name": "Mobiles",
    "slug": "mobiles",
    "description": "5G flagship & mid-range smartphones",
    "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Samsung Galaxy S24 Ultra 5G (256GB, Titanium Gray)",
        "brand": "Samsung",
        "price": 119999,
        "mrp": 134999,
        "stock": 15,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1006"
      },
      {
        "title": "Apple iPhone 16 Pro (256GB, Natural Titanium)",
        "brand": "Apple",
        "price": 124900,
        "mrp": 129900,
        "stock": 18,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1007"
      },
      {
        "title": "OnePlus 12R 5G (8GB RAM, 256GB, Cool Blue)",
        "brand": "OnePlus",
        "price": 39999,
        "mrp": 42999,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1008"
      },
      {
        "title": "Google Pixel 9 Pro 5G (256GB, Obsidian)",
        "brand": "Google",
        "price": 99999,
        "mrp": 109999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1009"
      },
      {
        "title": "Nothing Phone (2a) Plus 5G (12GB, 256GB)",
        "brand": "Nothing",
        "price": 27999,
        "mrp": 29999,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1010"
      }
    ]
  },
  {
    "name": "Laptops",
    "slug": "laptops",
    "description": "Ultrabooks, creator & gaming laptops",
    "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "MacBook Air 13\" M3 Chip (16GB RAM, 512GB SSD)",
        "brand": "Apple",
        "price": 114900,
        "mrp": 134900,
        "stock": 12,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1011"
      },
      {
        "title": "Dell XPS 13 Intel Core Ultra 7 OLED Laptop",
        "brand": "Dell",
        "price": 139990,
        "mrp": 154990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1012"
      },
      {
        "title": "ASUS ROG Strix G16 RTX 4060 Gaming Laptop",
        "brand": "ASUS",
        "price": 129990,
        "mrp": 149990,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1013"
      },
      {
        "title": "Lenovo ThinkPad X1 Carbon Gen 12 Business Ultrabook",
        "brand": "Lenovo",
        "price": 144990,
        "mrp": 162000,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1014"
      },
      {
        "title": "HP Pavilion Aero 13 Ryzen 7 Lightweight Laptop",
        "brand": "HP",
        "price": 74990,
        "mrp": 86990,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1015"
      }
    ]
  },
  {
    "name": "Tablets",
    "slug": "tablets",
    "description": "iPads, Android tablets & stylus slates",
    "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Apple iPad Air 11\" M2 Wi-Fi (128GB, Space Gray)",
        "brand": "Apple",
        "price": 56900,
        "mrp": 59900,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1016"
      },
      {
        "title": "Samsung Galaxy Tab S9 FE+ 12.4\" with S Pen",
        "brand": "Samsung",
        "price": 41999,
        "mrp": 49999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1017"
      },
      {
        "title": "Xiaomi Pad 6 Snapdragon 870 144Hz Tablet (256GB)",
        "brand": "Xiaomi",
        "price": 26999,
        "mrp": 31999,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1018"
      },
      {
        "title": "OnePlus Pad 2 Snapdragon 8 Gen 3 (12GB, 256GB)",
        "brand": "OnePlus",
        "price": 39999,
        "mrp": 44999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1019"
      },
      {
        "title": "Lenovo Tab P12 12.7\" 3K Matte Display Tablet",
        "brand": "Lenovo",
        "price": 28999,
        "mrp": 34999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1020"
      }
    ]
  },
  {
    "name": "Cameras",
    "slug": "cameras",
    "description": "Mirrorless, DSLR, action cameras & lenses",
    "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Sony Alpha ILCE-7M4 Full-Frame Mirrorless Camera",
        "brand": "Sony",
        "price": 214990,
        "mrp": 242990,
        "stock": 6,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1021"
      },
      {
        "title": "Canon EOS R50 24.2MP 4K Vlogging Camera Kit",
        "brand": "Canon",
        "price": 68990,
        "mrp": 75995,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1022"
      },
      {
        "title": "GoPro HERO13 Black Waterproof 5.3K Action Camera",
        "brand": "GoPro",
        "price": 42990,
        "mrp": 47990,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1023"
      },
      {
        "title": "Nikon Z6 II Mirrorless Camera with 24-70mm Lens",
        "brand": "Nikon",
        "price": 169990,
        "mrp": 194990,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1024"
      },
      {
        "title": "Fujifilm Instax Mini 12 Instant Film Camera",
        "brand": "Fujifilm",
        "price": 7499,
        "mrp": 9499,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1025"
      }
    ]
  },
  {
    "name": "Fashion",
    "slug": "fashion",
    "description": "Curated seasonal apparel & designer staples",
    "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Levi’s Classic Denim Trucker Jacket - Indigo",
        "brand": "Levi’s",
        "price": 3799,
        "mrp": 5999,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1026"
      },
      {
        "title": "Ralph Lauren Slim Fit Oxford Cotton Casual Shirt",
        "brand": "Polo Ralph",
        "price": 4999,
        "mrp": 6999,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1027"
      },
      {
        "title": "Tommy Hilfiger Reversible Quilted Puffer Vest",
        "brand": "Tommy Hilfiger",
        "price": 5499,
        "mrp": 7999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1028"
      },
      {
        "title": "Superdry Vintage Logo Organic Cotton Hoodie",
        "brand": "Superdry",
        "price": 3999,
        "mrp": 5499,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1029"
      },
      {
        "title": "Calvin Klein Monogram Wool Blend Winter Scarf",
        "brand": "Calvin Klein",
        "price": 2499,
        "mrp": 3499,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1030"
      }
    ]
  },
  {
    "name": "Men's Clothing",
    "slug": "men-s-clothing",
    "description": "Shirts, polos, jeans, chinos & formalwear",
    "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Allen Solly Men Slim Fit Formal Cotton Shirt",
        "brand": "Allen Solly",
        "price": 1599,
        "mrp": 2499,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1031"
      },
      {
        "title": "U.S. Polo Assn. Men Pique Solid Polo T-Shirt",
        "brand": "USPA",
        "price": 1299,
        "mrp": 1999,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1032"
      },
      {
        "title": "Wrangler Men Stretch Tapered Fit Mid-Rise Jeans",
        "brand": "Wrangler",
        "price": 2199,
        "mrp": 3299,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1033"
      },
      {
        "title": "Van Heusen Men Single-Breasted Formal Blazer",
        "brand": "Van Heusen",
        "price": 5999,
        "mrp": 8999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1034"
      },
      {
        "title": "Louis Philippe Men Flat Front Stretch Chinos",
        "brand": "Louis Philippe",
        "price": 1899,
        "mrp": 2799,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1035"
      }
    ]
  },
  {
    "name": "Women's Clothing",
    "slug": "women-s-clothing",
    "description": "Dresses, kurtas, tops, denim & ethnic wear",
    "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Fabindia Pure Cotton Handblock Printed Kurta Set",
        "brand": "Fabindia",
        "price": 2899,
        "mrp": 3799,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1036"
      },
      {
        "title": "Zara Floral Midi Wrap Dress - Summer Collection",
        "brand": "Zara",
        "price": 3490,
        "mrp": 4590,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1037"
      },
      {
        "title": "Vero Moda Women High-Rise Tailored Trousers",
        "brand": "Vero Moda",
        "price": 2199,
        "mrp": 2999,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1038"
      },
      {
        "title": "Mango Women Double-Breasted Trench Coat",
        "brand": "Mango",
        "price": 6990,
        "mrp": 8990,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1039"
      },
      {
        "title": "Biba Chanderi Silk Embroidered Anarkali Suit",
        "brand": "Biba",
        "price": 4599,
        "mrp": 6299,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1040"
      }
    ]
  },
  {
    "name": "Kids' Clothing",
    "slug": "kids-clothing",
    "description": "Soft organic cotton outfits for boys & girls",
    "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "H&M Kids 3-Pack Organic Cotton Graphic Tees",
        "brand": "H&M",
        "price": 1299,
        "mrp": 1699,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1041"
      },
      {
        "title": "Gini & Jony Boys Denim Dungaree & Tee Set",
        "brand": "Gini & Jony",
        "price": 1499,
        "mrp": 2199,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1042"
      },
      {
        "title": "Marks & Spencer Girls Tulle Party Frock Dress",
        "brand": "M&S",
        "price": 2199,
        "mrp": 2999,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1043"
      },
      {
        "title": "UCB Kids Fleece Zip-Up Hooded Sweatshirt",
        "brand": "UCB",
        "price": 1399,
        "mrp": 1999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1044"
      },
      {
        "title": "Max Kids Cotton Jogger Track Pants (Pack of 2)",
        "brand": "Max",
        "price": 999,
        "mrp": 1399,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1045"
      }
    ]
  },
  {
    "name": "Footwear",
    "slug": "footwear",
    "description": "Everyday comfort, casual & formal footwear",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Clarks Men Leather Derby Formal Shoes - Tan",
        "brand": "Clarks",
        "price": 4999,
        "mrp": 6999,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1046"
      },
      {
        "title": "Crocs Classic Clogs Unisex Comfort Slip-Ons",
        "brand": "Crocs",
        "price": 2995,
        "mrp": 3495,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1047"
      },
      {
        "title": "Timberland 6-Inch Premium Waterproof Leather Boots",
        "brand": "Timberland",
        "price": 12999,
        "mrp": 15999,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1048"
      },
      {
        "title": "Bata Women Cushioned Block Heel Pumps",
        "brand": "Bata",
        "price": 1799,
        "mrp": 2499,
        "stock": 36,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1049"
      },
      {
        "title": "Red Tape Men Suede Chelsea Ankle Boots",
        "brand": "Red Tape",
        "price": 3299,
        "mrp": 5999,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1050"
      }
    ]
  },
  {
    "name": "Shoes",
    "slug": "shoes",
    "description": "Running, training, loafers & leather shoes",
    "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "ASICS Gel-Kayano 30 Stability Running Shoes",
        "brand": "ASICS",
        "price": 11999,
        "mrp": 15999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1051"
      },
      {
        "title": "Hush Puppies Men Memory Foam Slip-On Loafers",
        "brand": "Hush Puppies",
        "price": 3699,
        "mrp": 4999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1052"
      },
      {
        "title": "Brooks Ghost 16 Neutral Road Running Shoes",
        "brand": "Brooks",
        "price": 10999,
        "mrp": 13999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1053"
      },
      {
        "title": "Skechers Go Walk Flex Hands-Free Slip-Ins",
        "brand": "Skechers",
        "price": 5499,
        "mrp": 6999,
        "stock": 42,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1054"
      },
      {
        "title": "Under Armour TriBase Reign 5 Cross-Training Shoes",
        "brand": "Under Armour",
        "price": 8999,
        "mrp": 11999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1055"
      }
    ]
  },
  {
    "name": "Sneakers",
    "slug": "sneakers",
    "description": "Streetwear & lifestyle sneakers",
    "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Nike Air Max Pulse Lifestyle Sneakers",
        "brand": "Nike",
        "price": 9495,
        "mrp": 13995,
        "stock": 42,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1056"
      },
      {
        "title": "Adidas Originals Samba OG Classic Sneakers",
        "brand": "Adidas",
        "price": 9999,
        "mrp": 10999,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1057"
      },
      {
        "title": "Puma RS-X Efekt Colourblock Street Sneakers",
        "brand": "Puma",
        "price": 6499,
        "mrp": 9999,
        "stock": 34,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1058"
      },
      {
        "title": "New Balance 574 Core Suede Mesh Sneakers",
        "brand": "New Balance",
        "price": 7999,
        "mrp": 9999,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1059"
      },
      {
        "title": "Converse Chuck Taylor All Star High Top Canvas",
        "brand": "Converse",
        "price": 4299,
        "mrp": 4999,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1060"
      }
    ]
  },
  {
    "name": "Sandals",
    "slug": "sandals",
    "description": "Sport sandals, slides & ethnic flats",
    "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Birkenstock Arizona EVA Waterproof Two-Strap Sandals",
        "brand": "Birkenstock",
        "price": 4490,
        "mrp": 4990,
        "stock": 33,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1061"
      },
      {
        "title": "Woodland Men Nubuck Leather Outdoor Fisherman Sandals",
        "brand": "Woodland",
        "price": 2795,
        "mrp": 3695,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1062"
      },
      {
        "title": "Adidas Adilette Comfort Pool & Shower Slides",
        "brand": "Adidas",
        "price": 2199,
        "mrp": 2999,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1063"
      },
      {
        "title": "Metro Women Embellished Kolhapuri Wedge Sandals",
        "brand": "Metro",
        "price": 1590,
        "mrp": 2290,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1064"
      },
      {
        "title": "Teva Hurricane XLT2 All-Terrain Trekking Sandals",
        "brand": "Teva",
        "price": 4999,
        "mrp": 6499,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1065"
      }
    ]
  },
  {
    "name": "Home & Furniture",
    "slug": "home-furniture",
    "description": "Modern living & bedroom furniture",
    "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Urban Ladder Sheesham Wood 4-Tier Bookcase",
        "brand": "Urban Ladder",
        "price": 14999,
        "mrp": 21999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1066"
      },
      {
        "title": "IKEA MALM 6-Drawer Bedroom Dresser - White",
        "brand": "IKEA",
        "price": 16490,
        "mrp": 19990,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1067"
      },
      {
        "title": "Pepperfry Solid Oak TV Media Console Unit (60\")",
        "brand": "Pepperfry",
        "price": 18999,
        "mrp": 26999,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1068"
      },
      {
        "title": "Home Centre 3-Door Sliding Wardrobe with Mirror",
        "brand": "Home Centre",
        "price": 32999,
        "mrp": 44999,
        "stock": 7,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1069"
      },
      {
        "title": "Nilkamal Modular Shoe Rack Cabinet with Seat",
        "brand": "Nilkamal",
        "price": 5499,
        "mrp": 7999,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1070"
      }
    ]
  },
  {
    "name": "Sofas",
    "slug": "sofas",
    "description": "Fabric, leatherette & L-shaped sectional sofas",
    "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Wakefit Solis 3-Seater Velvet Fabric Sofa - Navy",
        "brand": "Wakefit",
        "price": 24999,
        "mrp": 35999,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1071"
      },
      {
        "title": "Pepperfry Casa L-Shaped 5-Seater Sectional Sofa",
        "brand": "Pepperfry",
        "price": 42999,
        "mrp": 58999,
        "stock": 6,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1072"
      },
      {
        "title": "Urban Ladder Chesterfield Tufted Leatherette 2-Seater",
        "brand": "Urban Ladder",
        "price": 29999,
        "mrp": 41999,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1073"
      },
      {
        "title": "IKEA FRIHETEN 3-Seat Sofa-Bed with Chaise Storage",
        "brand": "IKEA",
        "price": 39990,
        "mrp": 46990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1074"
      },
      {
        "title": "La-Z-Boy Single Seater Manual Recliner Lounge Sofa",
        "brand": "La-Z-Boy",
        "price": 28499,
        "mrp": 36999,
        "stock": 11,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1075"
      }
    ]
  },
  {
    "name": "Beds",
    "slug": "beds",
    "description": "Solid wood & hydraulic storage beds",
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Wakefit Taurus King Size Engineered Wood Bed with Storage",
        "brand": "Wakefit",
        "price": 19499,
        "mrp": 27999,
        "stock": 11,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1076"
      },
      {
        "title": "Urban Ladder Solid Teak Queen Size Platform Bed",
        "brand": "Urban Ladder",
        "price": 28999,
        "mrp": 39999,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1077"
      },
      {
        "title": "IKEA HEMNES Daybed Frame with 3 Drawers",
        "brand": "IKEA",
        "price": 26990,
        "mrp": 31990,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1078"
      },
      {
        "title": "Godrej Interio Upholstered Hydraulic Storage Bed",
        "brand": "Godrej",
        "price": 34990,
        "mrp": 45990,
        "stock": 7,
        "featured": 0,
        "image": "https://live.staticflickr.com/8098/8550152601_6feb13f67b_b.jpg",
        "sku": "SS-1079"
      },
      {
        "title": "Duroflex Solid Pine Kids Twin Bunk Bed",
        "brand": "Duroflex",
        "price": 21999,
        "mrp": 29999,
        "stock": 9,
        "featured": 0,
        "image": "https://live.staticflickr.com/8385/8550150679_d4ae98a3f6_b.jpg",
        "sku": "SS-1080"
      }
    ]
  },
  {
    "name": "Tables",
    "slug": "tables",
    "description": "Dining, coffee, study & standing desks",
    "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Jin Office Dual-Motor Electric Height Adjustable Desk",
        "brand": "Jin Office",
        "price": 22990,
        "mrp": 31990,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1081"
      },
      {
        "title": "Solimo Solid Mango Wood 4-Seater Coffee Table",
        "brand": "Solimo",
        "price": 7999,
        "mrp": 11999,
        "stock": 20,
        "featured": 0,
        "image": "https://live.staticflickr.com/8373/8550151603_a2f178e29d_b.jpg",
        "sku": "SS-1082"
      },
      {
        "title": "Urban Ladder 6-Seater Solid Sheesham Dining Table",
        "brand": "Urban Ladder",
        "price": 31999,
        "mrp": 42999,
        "stock": 8,
        "featured": 0,
        "image": "https://live.staticflickr.com/8505/8550149725_d5f4855fcb_b.jpg",
        "sku": "SS-1083"
      },
      {
        "title": "IKEA ALEX White Home Office Study Table (132cm)",
        "brand": "IKEA",
        "price": 12990,
        "mrp": 15990,
        "stock": 16,
        "featured": 0,
        "image": "https://live.staticflickr.com/8244/8551248916_3a6c452d49_b.jpg",
        "sku": "SS-1084"
      },
      {
        "title": "Pepperfry Marble Top Gold Frame Bedside End Table",
        "brand": "Pepperfry",
        "price": 5499,
        "mrp": 7999,
        "stock": 22,
        "featured": 0,
        "image": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        "sku": "SS-1085"
      }
    ]
  },
  {
    "name": "Chairs",
    "slug": "chairs",
    "description": "Ergonomic office, dining & lounge chairs",
    "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Green Soul Monster Ultimate Ergonomic Gaming Chair",
        "brand": "Green Soul",
        "price": 16990,
        "mrp": 24990,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1086"
      },
      {
        "title": "Featherlite Liberate High-Back Mesh Office Chair",
        "brand": "Featherlite",
        "price": 14499,
        "mrp": 19500,
        "stock": 18,
        "featured": 0,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/IBM_Thinkpad_R51.jpg/960px-IBM_Thinkpad_R51.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "sku": "SS-1087"
      },
      {
        "title": "IKEA POÄNG Bentwood Armchair with Cushion",
        "brand": "IKEA",
        "price": 9990,
        "mrp": 12490,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1088"
      },
      {
        "title": "Pepperfry Velvet Accent Lounge Chair - Emerald",
        "brand": "Pepperfry",
        "price": 11499,
        "mrp": 16999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1089"
      },
      {
        "title": "Solimo Set of 2 Solid Wood Upholstered Dining Chairs",
        "brand": "Solimo",
        "price": 8999,
        "mrp": 12999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1090"
      }
    ]
  },
  {
    "name": "Home Appliances",
    "slug": "home-appliances",
    "description": "Vacuum cleaners, air purifiers, microwaves & irons",
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Dyson V12 Detect Slim Cordless Vacuum Cleaner",
        "brand": "Dyson",
        "price": 49900,
        "mrp": 58900,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1091"
      },
      {
        "title": "Philips Smart Air Purifier AC1715 HEPA Filter",
        "brand": "Philips",
        "price": 14999,
        "mrp": 19995,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1092"
      },
      {
        "title": "Samsung 28L Convection Microwave Oven - Black",
        "brand": "Samsung",
        "price": 12490,
        "mrp": 16990,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1093"
      },
      {
        "title": "Philips PerfectCare Steam Generator Garment Iron",
        "brand": "Philips",
        "price": 7999,
        "mrp": 10995,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1094"
      },
      {
        "title": "iRobot Roomba Combo j5+ Robot Vacuum & Mop",
        "brand": "iRobot",
        "price": 44900,
        "mrp": 54900,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1095"
      }
    ]
  },
  {
    "name": "Refrigerators",
    "slug": "refrigerators",
    "description": "Frost-free, double-door & side-by-side fridges",
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "LG 322L 3-Star Smart Inverter Double Door Fridge",
        "brand": "LG",
        "price": 36490,
        "mrp": 45990,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1096"
      },
      {
        "title": "Samsung 653L Convertible 5-in-1 Side-by-Side Fridge",
        "brand": "Samsung",
        "price": 79990,
        "mrp": 109990,
        "stock": 7,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1097"
      },
      {
        "title": "Whirlpool 240L Frost-Free Triple-Door Refrigerator",
        "brand": "Whirlpool",
        "price": 26990,
        "mrp": 34990,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1098"
      },
      {
        "title": "Haier 190L 4-Star Direct Cool Single Door Fridge",
        "brand": "Haier",
        "price": 14990,
        "mrp": 19990,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1099"
      },
      {
        "title": "Godrej 52L Mini Bar Portable Refrigerator",
        "brand": "Godrej",
        "price": 9490,
        "mrp": 12490,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1100"
      }
    ]
  },
  {
    "name": "Washing Machines",
    "slug": "washing-machines",
    "description": "Front-load & top-load inverter washers",
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Bosch 8 kg 5-Star AI ActiveWater Front Load Washer",
        "brand": "Bosch",
        "price": 35990,
        "mrp": 48990,
        "stock": 11,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1101"
      },
      {
        "title": "LG 7 kg 5-Star Direct Drive Steam Front Load Machine",
        "brand": "LG",
        "price": 29990,
        "mrp": 39990,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1102"
      },
      {
        "title": "Samsung 9 kg EcoBubble Wi-Fi Top Load Washer",
        "brand": "Samsung",
        "price": 23990,
        "mrp": 31990,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1103"
      },
      {
        "title": "IFB 8 kg Senator Plus Steam Washer Dryer",
        "brand": "IFB",
        "price": 38990,
        "mrp": 49990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1104"
      },
      {
        "title": "Whirlpool 7.5 kg 5-Star Royal Plus Semi-Automatic",
        "brand": "Whirlpool",
        "price": 11990,
        "mrp": 15490,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1105"
      }
    ]
  },
  {
    "name": "Air Conditioners",
    "slug": "air-conditioners",
    "description": "Inverter split & smart Wi-Fi ACs",
    "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Daikin 1.5 Ton 5-Star Inverter Split AC (Copper)",
        "brand": "Daikin",
        "price": 44990,
        "mrp": 58400,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1106"
      },
      {
        "title": "LG 1.5 Ton 5-Star AI Dual Inverter Convertible AC",
        "brand": "LG",
        "price": 46990,
        "mrp": 68990,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1107"
      },
      {
        "title": "Voltas 1.5 Ton 3-Star Adjustable Inverter Split AC",
        "brand": "Voltas",
        "price": 33990,
        "mrp": 56990,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1108"
      },
      {
        "title": "Mitsubishi Heavy Duty 2 Ton Inverter Split AC",
        "brand": "Mitsubishi",
        "price": 68990,
        "mrp": 82990,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1109"
      },
      {
        "title": "Blue Star 1 Ton 5-Star Portable Tower Air Cooler AC",
        "brand": "Blue Star",
        "price": 31990,
        "mrp": 41990,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1110"
      }
    ]
  },
  {
    "name": "Televisions",
    "slug": "televisions",
    "description": "4K QLED, OLED & Google Smart TVs",
    "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Sony Bravia 55\" 4K Ultra HD Smart Google TV (X74L)",
        "brand": "Sony",
        "price": 54990,
        "mrp": 99900,
        "stock": 10,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1111"
      },
      {
        "title": "Samsung 43\" Crystal 4K iSmart UHD LED TV",
        "brand": "Samsung",
        "price": 31990,
        "mrp": 49900,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1112"
      },
      {
        "title": "LG C4 55\" 4K evo OLED Dolby Vision Gaming TV",
        "brand": "LG",
        "price": 134990,
        "mrp": 179990,
        "stock": 6,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1113"
      },
      {
        "title": "Xiaomi Smart TV X Pro 50\" 4K Dolby Vision QLED",
        "brand": "Xiaomi",
        "price": 34999,
        "mrp": 49999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1114"
      },
      {
        "title": "Hisense 65\" Tornado 4K QLED TV with JBL Soundbar",
        "brand": "Hisense",
        "price": 59990,
        "mrp": 89990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1115"
      }
    ]
  },
  {
    "name": "Beauty & Personal Care",
    "slug": "beauty-personal-care",
    "description": "Luxury bath, perfumes & daily self-care",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Forest Essentials Luxury Ayurveda Travel Gift Box",
        "brand": "Forest Essentials",
        "price": 3450,
        "mrp": 3950,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1116"
      },
      {
        "title": "The Body Shop British Rose Body Care Trio",
        "brand": "The Body Shop",
        "price": 2295,
        "mrp": 2795,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1117"
      },
      {
        "title": "Dior Sauvage Eau de Parfum Men Fragrance (100ml)",
        "brand": "Dior",
        "price": 11200,
        "mrp": 12500,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1118"
      },
      {
        "title": "Bath & Body Works Japanese Cherry Blossom Mist",
        "brand": "B&BW",
        "price": 1499,
        "mrp": 1899,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1119"
      },
      {
        "title": "L’Occitane Shea Butter Hand & Foot Cream Duo",
        "brand": "L’Occitane",
        "price": 2850,
        "mrp": 3200,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1120"
      }
    ]
  },
  {
    "name": "Skincare",
    "slug": "skincare",
    "description": "Serums, sunscreens, cleansers & moisturizers",
    "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Minimalist Vitamin C 16% + Niacinamide Glowing Skin Kit",
        "brand": "Minimalist",
        "price": 1299,
        "mrp": 1699,
        "stock": 75,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1121"
      },
      {
        "title": "La Roche-Posay Anthelios Invisible Fluid SPF 50+",
        "brand": "La Roche-Posay",
        "price": 1850,
        "mrp": 2150,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1122"
      },
      {
        "title": "COSRX Advanced Snail 96 Mucin Power Essence (100ml)",
        "brand": "COSRX",
        "price": 1190,
        "mrp": 1450,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1123"
      },
      {
        "title": "CeraVe Hydrating Facial Cleanser for Dry Skin (473ml)",
        "brand": "CeraVe",
        "price": 1499,
        "mrp": 1750,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1124"
      },
      {
        "title": "Clinique Moisture Surge 100H Auto-Replenishing Hydrator",
        "brand": "Clinique",
        "price": 2950,
        "mrp": 3400,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1125"
      }
    ]
  },
  {
    "name": "Makeup",
    "slug": "makeup",
    "description": "Foundations, lipsticks, palettes & brushes",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "MAC Studio Fix Fluid SPF 15 Foundation - NC35",
        "brand": "MAC",
        "price": 3250,
        "mrp": 3600,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1126"
      },
      {
        "title": "Maybelline Lash Sensational Sky High Waterproof Mascara",
        "brand": "Maybelline",
        "price": 629,
        "mrp": 799,
        "stock": 90,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1127"
      },
      {
        "title": "Huda Beauty Rose Quartz 18-Shade Eyeshadow Palette",
        "brand": "Huda Beauty",
        "price": 5375,
        "mrp": 5950,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1128"
      },
      {
        "title": "Charlotte Tilbury Matte Revolution Lipstick - Pillow Talk",
        "brand": "Charlotte Tilbury",
        "price": 3150,
        "mrp": 3450,
        "stock": 34,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1129"
      },
      {
        "title": "Real Techniques Everyday Essentials 5-Piece Brush Set",
        "brand": "Real Techniques",
        "price": 1499,
        "mrp": 1999,
        "stock": 48,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1130"
      }
    ]
  },
  {
    "name": "Haircare",
    "slug": "haircare",
    "description": "Shampoos, hair serums & repair masks",
    "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Moroccanoil Treatment Hair Serum 100ml",
        "brand": "Moroccanoil",
        "price": 3420,
        "mrp": 3800,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1131"
      },
      {
        "title": "L’Oreal Professionnel Absolut Repair Shampoo & Mask Combo",
        "brand": "L’Oreal",
        "price": 1640,
        "mrp": 1990,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1132"
      },
      {
        "title": "K18 Leave-In Molecular Repair Hair Mask (50ml)",
        "brand": "K18",
        "price": 4950,
        "mrp": 5600,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1133"
      },
      {
        "title": "Olaplex No.3 Hair Perfector Strengthening Treatment",
        "brand": "Olaplex",
        "price": 2950,
        "mrp": 3200,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1134"
      },
      {
        "title": "Kama Ayurveda Bringadi Intensive Hair Oil (200ml)",
        "brand": "Kama Ayurveda",
        "price": 1595,
        "mrp": 1795,
        "stock": 42,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1135"
      }
    ]
  },
  {
    "name": "Grocery",
    "slug": "grocery",
    "description": "Pantry staples, dry fruits, oils & grains",
    "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Daawat Rozana Super Basmati Rice (5 kg Pack)",
        "brand": "Daawat",
        "price": 449,
        "mrp": 580,
        "stock": 120,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1136"
      },
      {
        "title": "Happilo 100% Natural Californian Almonds (1 kg)",
        "brand": "Happilo",
        "price": 849,
        "mrp": 1195,
        "stock": 85,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1137"
      },
      {
        "title": "Borges Extra Virgin Olive Oil Cold Pressed (1 Litre)",
        "brand": "Borges",
        "price": 1199,
        "mrp": 1599,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1138"
      },
      {
        "title": "Kapiva Wild Forest Raw Unprocessed Honey (1 kg)",
        "brand": "Kapiva",
        "price": 549,
        "mrp": 699,
        "stock": 75,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1139"
      },
      {
        "title": "Two Brothers Organic A2 Cultured Bilona Cow Ghee (500ml)",
        "brand": "Two Brothers",
        "price": 1299,
        "mrp": 1499,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1140"
      }
    ]
  },
  {
    "name": "Fruits",
    "slug": "fruits",
    "description": "Farm-fresh seasonal fruits & imported berries",
    "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Fresh Washington Red Apples (1 kg Pack)",
        "brand": "FreshBasket",
        "price": 249,
        "mrp": 320,
        "stock": 100,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1141"
      },
      {
        "title": "Organic Hass Avocados Imported (Pack of 3)",
        "brand": "FreshBasket",
        "price": 399,
        "mrp": 499,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1142"
      },
      {
        "title": "Ratnagiri GI-Tagged Alphonso Mangoes (1 Dozen Box)",
        "brand": "FarmPure",
        "price": 1199,
        "mrp": 1499,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1143"
      },
      {
        "title": "Fresh Blueberries & Strawberries Berry Duo (400g)",
        "brand": "FreshBasket",
        "price": 449,
        "mrp": 599,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1144"
      },
      {
        "title": "Zespri SunGold Sweet Kiwis (Pack of 6)",
        "brand": "Zespri",
        "price": 349,
        "mrp": 420,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1145"
      }
    ]
  },
  {
    "name": "Vegetables",
    "slug": "vegetables",
    "description": "Hydroponic greens & organic farm veggies",
    "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Organic Hydroponic Baby Spinach & Kale Combo (500g)",
        "brand": "GreenHarvest",
        "price": 149,
        "mrp": 199,
        "stock": 95,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1146"
      },
      {
        "title": "Farm Fresh Cherry Tomatoes & Bell Peppers Box (1 kg)",
        "brand": "GreenHarvest",
        "price": 189,
        "mrp": 240,
        "stock": 80,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1147"
      },
      {
        "title": "Fresh Broccoli Florets & Asparagus Bundle (500g)",
        "brand": "GreenHarvest",
        "price": 219,
        "mrp": 280,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1148"
      },
      {
        "title": "Organic Red Onions, Potatoes & Garlic Kitchen Pack (3 kg)",
        "brand": "FarmPure",
        "price": 199,
        "mrp": 260,
        "stock": 110,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1149"
      },
      {
        "title": "Button Mushrooms & Sweet Corn Fresh Pack (600g)",
        "brand": "GreenHarvest",
        "price": 139,
        "mrp": 180,
        "stock": 75,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1150"
      }
    ]
  },
  {
    "name": "Snacks",
    "slug": "snacks",
    "description": "Healthy makhana, protein bars & gourmet snacks",
    "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "The Whole Truth Protein Bars Variety Box (10 Bars)",
        "brand": "Whole Truth",
        "price": 1199,
        "mrp": 1400,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1151"
      },
      {
        "title": "Farmley Roasted Peri-Peri Foxnuts Makhana Jar (250g)",
        "brand": "Farmley",
        "price": 349,
        "mrp": 450,
        "stock": 90,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1152"
      },
      {
        "title": "Lindt Excellence 70% Dark Chocolate Bars (Pack of 3)",
        "brand": "Lindt",
        "price": 899,
        "mrp": 1050,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1153"
      },
      {
        "title": "4700BC Himalayan Salt Caramel Gourmet Popcorn Tin",
        "brand": "4700BC",
        "price": 349,
        "mrp": 425,
        "stock": 80,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1154"
      },
      {
        "title": "Rostaa Trail Mix Roasted Cashews, Cranberries & Seeds",
        "brand": "Rostaa",
        "price": 599,
        "mrp": 750,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1155"
      }
    ]
  },
  {
    "name": "Beverages",
    "slug": "beverages",
    "description": "Specialty coffee, green tea, matcha & cold brew",
    "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Blue Tokai Attikan Estate Arabica Roast Coffee (500g)",
        "brand": "Blue Tokai",
        "price": 790,
        "mrp": 890,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1156"
      },
      {
        "title": "Vahdam Himalayan Organic Green Tea Loose Leaf (200g)",
        "brand": "Vahdam",
        "price": 549,
        "mrp": 699,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1157"
      },
      {
        "title": "Davidoff Rich Aroma Instant Arabica Coffee Jar (100g)",
        "brand": "Davidoff",
        "price": 649,
        "mrp": 799,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1158"
      },
      {
        "title": "Ceremonial Grade Japanese Uji Matcha Powder (100g)",
        "brand": "Ilem Japan",
        "price": 1499,
        "mrp": 1899,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1159"
      },
      {
        "title": "Raw Pressery Cold Pressed Valencia Orange Juice (1L x 4)",
        "brand": "Raw Pressery",
        "price": 680,
        "mrp": 800,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1160"
      }
    ]
  },
  {
    "name": "Sports & Fitness",
    "slug": "sports-fitness",
    "description": "Yoga mats, resistance bands & recovery gear",
    "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Boldfit TPE Anti-Skid 6mm Alignment Yoga Mat",
        "brand": "Boldfit",
        "price": 899,
        "mrp": 1699,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1161"
      },
      {
        "title": "Decathlon Domyos Resistance Band Training Set (5 Levels)",
        "brand": "Domyos",
        "price": 1299,
        "mrp": 1799,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1162"
      },
      {
        "title": "Theragun Relief Deep Tissue Percussion Massage Gun",
        "brand": "Therabody",
        "price": 13999,
        "mrp": 16999,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1163"
      },
      {
        "title": "TriggerPoint GRID High-Density Foam Muscle Roller",
        "brand": "TriggerPoint",
        "price": 2499,
        "mrp": 3299,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1164"
      },
      {
        "title": "Nike Fundamental Weighted Speed Skipping Rope",
        "brand": "Nike",
        "price": 1495,
        "mrp": 1795,
        "stock": 48,
        "featured": 0,
        "image": "https://live.staticflickr.com/8098/8550152601_6feb13f67b_b.jpg",
        "sku": "SS-1165"
      }
    ]
  },
  {
    "name": "Gym Equipment",
    "slug": "gym-equipment",
    "description": "Dumbbells, kettlebells, benches & pull-up bars",
    "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Boldfit Adjustable Cast Iron Dumbbell Set (20 KG Pair)",
        "brand": "Boldfit",
        "price": 2999,
        "mrp": 4999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1166"
      },
      {
        "title": "Kore Multi-Purpose Incline Weight Bench (300kg Load)",
        "brand": "Kore",
        "price": 5499,
        "mrp": 8999,
        "stock": 14,
        "featured": 0,
        "image": "https://live.staticflickr.com/8385/8550150679_d4ae98a3f6_b.jpg",
        "sku": "SS-1167"
      },
      {
        "title": "AmazonBasics Cast Iron Vinyl Coated Kettlebell (16 KG)",
        "brand": "Basics",
        "price": 2499,
        "mrp": 3499,
        "stock": 28,
        "featured": 0,
        "image": "https://live.staticflickr.com/8373/8550151603_a2f178e29d_b.jpg",
        "sku": "SS-1168"
      },
      {
        "title": "Bullrock 7ft Olympic Steel Barbell Rod with Plates",
        "brand": "Bullrock",
        "price": 11999,
        "mrp": 15999,
        "stock": 10,
        "featured": 0,
        "image": "https://live.staticflickr.com/8505/8550149725_d5f4855fcb_b.jpg",
        "sku": "SS-1169"
      },
      {
        "title": "Decathlon Doorway Heavy-Duty Pull-Up Chin-Up Bar",
        "brand": "Decathlon",
        "price": 1999,
        "mrp": 2699,
        "stock": 35,
        "featured": 0,
        "image": "https://live.staticflickr.com/8244/8551248916_3a6c452d49_b.jpg",
        "sku": "SS-1170"
      }
    ]
  },
  {
    "name": "Cricket Equipment",
    "slug": "cricket-equipment",
    "description": "English willow bats, pads, gloves & leather balls",
    "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "SG Sunny Tonny Classic English Willow Cricket Bat",
        "brand": "SG",
        "price": 11999,
        "mrp": 14999,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1171"
      },
      {
        "title": "MRF Genius Grand Complete Cricket Kit Bag with Pads",
        "brand": "MRF",
        "price": 8999,
        "mrp": 11499,
        "stock": 12,
        "featured": 0,
        "image": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        "sku": "SS-1172"
      },
      {
        "title": "Kookaburra Turf White Leather Match Cricket Balls (Box of 2)",
        "brand": "Kookaburra",
        "price": 2499,
        "mrp": 3199,
        "stock": 40,
        "featured": 0,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/IBM_Thinkpad_R51.jpg/960px-IBM_Thinkpad_R51.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "sku": "SS-1173"
      },
      {
        "title": "SS Magnum Pro Titanium Grille Cricket Helmet",
        "brand": "SS",
        "price": 2899,
        "mrp": 3699,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1174"
      },
      {
        "title": "GM Mana Test Grade Pittards Leather Batting Gloves",
        "brand": "Gunn & Moore",
        "price": 2699,
        "mrp": 3499,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1175"
      }
    ]
  },
  {
    "name": "Football Equipment",
    "slug": "football-equipment",
    "description": "Match footballs, turf studs & goalkeeper gloves",
    "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Nivia Shining Star FIFA Pro Match Football (Size 5)",
        "brand": "Nivia",
        "price": 1499,
        "mrp": 1999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1176"
      },
      {
        "title": "Nike Mercurial Vapor 15 Club FG/MG Football Boots",
        "brand": "Nike",
        "price": 4295,
        "mrp": 4995,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1177"
      },
      {
        "title": "Adidas Predator Pro Goalkeeper Latex Grip Gloves",
        "brand": "Adidas",
        "price": 3999,
        "mrp": 4999,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1178"
      },
      {
        "title": "Puma Ultra Light Carbon Shell Football Shin Guards",
        "brand": "Puma",
        "price": 899,
        "mrp": 1299,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1179"
      },
      {
        "title": "Kipsta Portable Pop-Up Football Training Goal (2-Pack)",
        "brand": "Kipsta",
        "price": 3499,
        "mrp": 4499,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1180"
      }
    ]
  },
  {
    "name": "Books",
    "slug": "books",
    "description": "Bestsellers, business, fiction & tech books",
    "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Atomic Habits by James Clear (Hardcover Edition)",
        "brand": "Penguin",
        "price": 549,
        "mrp": 799,
        "stock": 110,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1181"
      },
      {
        "title": "Designing Data-Intensive Applications by M. Kleppmann",
        "brand": "O'Reilly",
        "price": 1699,
        "mrp": 2250,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1182"
      },
      {
        "title": "The Psychology of Money by Morgan Housel",
        "brand": "Jaico",
        "price": 349,
        "mrp": 499,
        "stock": 130,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1183"
      },
      {
        "title": "Sapiens: A Brief History of Humankind by Y. N. Harari",
        "brand": "Vintage",
        "price": 499,
        "mrp": 699,
        "stock": 85,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1184"
      },
      {
        "title": "Dune Complete 6-Book Paperback Boxed Set",
        "brand": "Ace Books",
        "price": 2499,
        "mrp": 3499,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1185"
      }
    ]
  },
  {
    "name": "Stationery",
    "slug": "stationery",
    "description": "Fountain pens, notebooks & desk organizers",
    "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Moleskine Classic Hardcover Ruled Notebook (Large)",
        "brand": "Moleskine",
        "price": 1499,
        "mrp": 1899,
        "stock": 48,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1186"
      },
      {
        "title": "Lamy Safari Charcoal Fountain Pen (Fine Nib)",
        "brand": "Lamy",
        "price": 2450,
        "mrp": 2900,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1187"
      },
      {
        "title": "Casio FX-991CW ClassWiz Scientific Calculator",
        "brand": "Casio",
        "price": 1395,
        "mrp": 1595,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1188"
      },
      {
        "title": "Post-it Super Sticky Notes & Index Tabs Value Pack",
        "brand": "3M Post-it",
        "price": 499,
        "mrp": 650,
        "stock": 100,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1189"
      },
      {
        "title": "Parker Jotter Stainless Steel Ballpoint Gift Pen",
        "brand": "Parker",
        "price": 699,
        "mrp": 850,
        "stock": 75,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1190"
      }
    ]
  },
  {
    "name": "Toys",
    "slug": "toys",
    "description": "LEGO sets, die-cast cars, RC drones & playsets",
    "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "LEGO Technic Porsche 911 RSR 1580-Piece Building Kit",
        "brand": "LEGO",
        "price": 14999,
        "mrp": 17999,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1191"
      },
      {
        "title": "Hot Wheels 20-Car Gift Pack Die-Cast Racing Collection",
        "brand": "Mattel",
        "price": 2499,
        "mrp": 2999,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1192"
      },
      {
        "title": "Nerf Elite 2.0 Commander RD-6 Motorized Dart Blaster",
        "brand": "Hasbro",
        "price": 1799,
        "mrp": 2499,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1193"
      },
      {
        "title": "Barbie Dreamhouse 3-Story Dollhouse Playset",
        "brand": "Mattel",
        "price": 15999,
        "mrp": 19999,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1194"
      },
      {
        "title": "DJI Mini 2 SE Ready-to-Fly Kids & Hobby Camera Drone",
        "brand": "DJI",
        "price": 29990,
        "mrp": 34990,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1195"
      }
    ]
  },
  {
    "name": "Board Games",
    "slug": "board-games",
    "description": "Strategy, party, chess & family tabletop games",
    "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Catan 5th Edition Settlers Strategy Board Game",
        "brand": "Catan Studio",
        "price": 2899,
        "mrp": 3499,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1196"
      },
      {
        "title": "Monopoly Classic Property Trading Family Board Game",
        "brand": "Hasbro",
        "price": 1299,
        "mrp": 1699,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1197"
      },
      {
        "title": "Staunton Handcrafted Rosewood Tournament Chess Set",
        "brand": "ChessBazaar",
        "price": 3499,
        "mrp": 4999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1198"
      },
      {
        "title": "Scrabble Original Crossword Tile Word Board Game",
        "brand": "Mattel",
        "price": 999,
        "mrp": 1399,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1199"
      },
      {
        "title": "Ticket to Ride Europe Railway Strategy Board Game",
        "brand": "Days of Wonder",
        "price": 3299,
        "mrp": 3999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1200"
      }
    ]
  },
  {
    "name": "Automotive Accessories",
    "slug": "automotive-accessories",
    "description": "Tyre inflators, jump starters & dashcams",
    "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "70mai Pro Plus+ A500S Dual Channel 2.7K Dash Cam",
        "brand": "70mai",
        "price": 10999,
        "mrp": 14999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1201"
      },
      {
        "title": "Michelin Digital Portable Tyre Air Compressor 12V",
        "brand": "Michelin",
        "price": 3499,
        "mrp": 4599,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1202"
      },
      {
        "title": "NOCO Boost Plus GB40 1000A Lithium Car Jump Starter",
        "brand": "NOCO",
        "price": 9999,
        "mrp": 12999,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1203"
      },
      {
        "title": "Bosch Clear Advantage Frameless Wiper Blade Pair",
        "brand": "Bosch",
        "price": 999,
        "mrp": 1350,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1204"
      },
      {
        "title": "Garmin DriveSmart 66 6-inch Car GPS Navigator",
        "brand": "Garmin",
        "price": 18999,
        "mrp": 22999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1205"
      }
    ]
  },
  {
    "name": "Car Accessories",
    "slug": "car-accessories",
    "description": "Car vacuums, seat cushions & CarPlay adapters",
    "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Qubo Wireless CarPlay & Android Auto Dongle Adapter",
        "brand": "Qubo",
        "price": 3990,
        "mrp": 5490,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1206"
      },
      {
        "title": "3M Car Care Microfiber Wash & Ceramic Wax Kit",
        "brand": "3M",
        "price": 1499,
        "mrp": 1899,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1207"
      },
      {
        "title": "Tusa High-Power Handheld 12V Car Vacuum Cleaner",
        "brand": "Tusa",
        "price": 2199,
        "mrp": 2999,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1208"
      },
      {
        "title": "Frido Ergonomic Memory Foam Car Seat & Lumbar Cushion",
        "brand": "Frido",
        "price": 1899,
        "mrp": 2999,
        "stock": 42,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1209"
      },
      {
        "title": "Ambi Pur Car Vent Air Freshener Twin Pack - Aqua",
        "brand": "Ambi Pur",
        "price": 499,
        "mrp": 650,
        "stock": 90,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1210"
      }
    ]
  },
  {
    "name": "Bike Accessories",
    "slug": "bike-accessories",
    "description": "ECE helmets, riding gloves, jackets & phone mounts",
    "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Axor Apex Venomous ECE 22.06 Full Face Helmet",
        "brand": "Axor",
        "price": 4799,
        "mrp": 5499,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1211"
      },
      {
        "title": "Rynox Air GT Carbon Knuckle Motorcycle Riding Gloves",
        "brand": "Rynox",
        "price": 2950,
        "mrp": 3350,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1212"
      },
      {
        "title": "Royal Enfield Explorer V4 CE Level-2 Riding Jacket",
        "brand": "Royal Enfield",
        "price": 8950,
        "mrp": 10500,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1213"
      },
      {
        "title": "Bobogears Claw Grip Waterproof Bike Phone Holder",
        "brand": "Bobo",
        "price": 1299,
        "mrp": 1799,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1214"
      },
      {
        "title": "Motul C2 Chain Lube & C1 Chain Clean Combo (400ml)",
        "brand": "Motul",
        "price": 799,
        "mrp": 980,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1215"
      }
    ]
  },
  {
    "name": "Jewellery",
    "slug": "jewellery",
    "description": "Fine rings, necklaces, earrings & bracelets",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "CaratLane Solitaire Halo 18K Rose Gold Pendant",
        "brand": "CaratLane",
        "price": 18999,
        "mrp": 22500,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1216"
      },
      {
        "title": "Swarovski Angelic Sparkling Crystal Tennis Bracelet",
        "brand": "Swarovski",
        "price": 11900,
        "mrp": 13500,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1217"
      },
      {
        "title": "BlueStone Classic 18K White Gold Diamond Studs",
        "brand": "BlueStone",
        "price": 24990,
        "mrp": 28900,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1218"
      },
      {
        "title": "Pandora Moments Sterling Silver Charm Bracelet",
        "brand": "Pandora",
        "price": 6900,
        "mrp": 7900,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1219"
      },
      {
        "title": "Tiffany Style Freshwater Cultured Pearl Necklace",
        "brand": "Zoya",
        "price": 15999,
        "mrp": 19999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1220"
      }
    ]
  },
  {
    "name": "Gold Jewellery",
    "slug": "gold-jewellery",
    "description": "BIS Hallmarked 22K & 18K gold ornaments",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Tanishq 22K BIS Hallmarked Gold Stud Earrings (2.4g)",
        "brand": "Tanishq",
        "price": 21490,
        "mrp": 23500,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1221"
      },
      {
        "title": "Malabar Gold 22K Classic Curb Gold Chain (8g)",
        "brand": "Malabar Gold",
        "price": 66990,
        "mrp": 71000,
        "stock": 6,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1222"
      },
      {
        "title": "Kalyan Jewellers 22K Filigree Gold Bangle (Single)",
        "brand": "Kalyan",
        "price": 54990,
        "mrp": 58990,
        "stock": 7,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1223"
      },
      {
        "title": "PC Jeweller 18K Rose Gold Solitaire Engagement Ring",
        "brand": "PCJ",
        "price": 29990,
        "mrp": 34500,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1224"
      },
      {
        "title": "MMTC-PAMP 24K 999.9 Pure Gold Lakshmi Coin (5g)",
        "brand": "MMTC-PAMP",
        "price": 41990,
        "mrp": 44000,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1225"
      }
    ]
  },
  {
    "name": "Silver Jewellery",
    "slug": "silver-jewellery",
    "description": "925 Sterling silver chains, rings & anklets",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "GIVA 925 Sterling Silver Rose Gold Heart Necklace",
        "brand": "GIVA",
        "price": 2199,
        "mrp": 3599,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1226"
      },
      {
        "title": "Mia by Tanishq 925 Silver Cubic Zirconia Earrings",
        "brand": "Mia",
        "price": 2799,
        "mrp": 3499,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1227"
      },
      {
        "title": "Shaya 925 Sterling Silver Minimalist Band Ring",
        "brand": "Shaya",
        "price": 1499,
        "mrp": 2199,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1228"
      },
      {
        "title": "Clara 925 Rhodium-Plated Silver Curb Men Bracelet",
        "brand": "Clara",
        "price": 2999,
        "mrp": 4299,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1229"
      },
      {
        "title": "GIVA 925 Pure Silver Traditional Ghungroo Anklets",
        "brand": "GIVA",
        "price": 2499,
        "mrp": 3899,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1230"
      }
    ]
  },
  {
    "name": "Artificial Jewellery",
    "slug": "artificial-jewellery",
    "description": "Kundan, oxidized & festive fashion sets",
    "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Zaveri Pearls Traditional Kundan Bridal Choker Set",
        "brand": "Zaveri Pearls",
        "price": 1499,
        "mrp": 3999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1231"
      },
      {
        "title": "Voylla Oxidized Silver Peacock Jhumka Earrings",
        "brand": "Voylla",
        "price": 599,
        "mrp": 1199,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1232"
      },
      {
        "title": "YouBella Rose Gold American Diamond Bangles (Set of 4)",
        "brand": "YouBella",
        "price": 799,
        "mrp": 1999,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1233"
      },
      {
        "title": "Sukkhi Gold Plated Temple Jewellery Haram Necklace",
        "brand": "Sukkhi",
        "price": 1299,
        "mrp": 3499,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1234"
      },
      {
        "title": "Priyaasi Pearl & Meenakari Maang Tikka Set",
        "brand": "Priyaasi",
        "price": 699,
        "mrp": 1799,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1235"
      }
    ]
  },
  {
    "name": "Watches",
    "slug": "watches",
    "description": "Analog chronographs, automatic & luxury watches",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Seiko 5 Sports Automatic Stainless Steel Watch (SRPD55)",
        "brand": "Seiko",
        "price": 24500,
        "mrp": 27500,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1236"
      },
      {
        "title": "Fossil Neutra Chronograph Brown Leather Strap Watch",
        "brand": "Fossil",
        "price": 9495,
        "mrp": 12995,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1237"
      },
      {
        "title": "Tissot PRX Powermatic 80 Swiss Automatic Watch",
        "brand": "Tissot",
        "price": 62500,
        "mrp": 67500,
        "stock": 7,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1238"
      },
      {
        "title": "Casio G-Shock GA-2100 CasiOak Carbon Core Watch",
        "brand": "Casio",
        "price": 8995,
        "mrp": 9995,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1239"
      },
      {
        "title": "Titan Edge Ceramic Ultra-Slim Quartz Dress Watch",
        "brand": "Titan",
        "price": 16995,
        "mrp": 19995,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1240"
      }
    ]
  },
  {
    "name": "Smartwatches",
    "slug": "smartwatches",
    "description": "AMOLED fitness trackers, GPS & calling watches",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Garmin Forerunner 265 AMOLED GPS Running Smartwatch",
        "brand": "Garmin",
        "price": 44990,
        "mrp": 50490,
        "stock": 12,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1241"
      },
      {
        "title": "Apple Watch Series 10 GPS 46mm Jet Black Aluminum",
        "brand": "Apple",
        "price": 49900,
        "mrp": 52900,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1242"
      },
      {
        "title": "Samsung Galaxy Watch 7 Bluetooth 44mm Sapphire Glass",
        "brand": "Samsung",
        "price": 29999,
        "mrp": 35999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1243"
      },
      {
        "title": "Amazfit GTR 4 Dual-Band GPS Alexa Calling Smartwatch",
        "brand": "Amazfit",
        "price": 14999,
        "mrp": 19999,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1244"
      },
      {
        "title": "Fitbit Charge 6 Health & Heart Rate Fitness Tracker",
        "brand": "Fitbit",
        "price": 13499,
        "mrp": 14999,
        "stock": 34,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1245"
      }
    ]
  },
  {
    "name": "Bags",
    "slug": "bags",
    "description": "Messenger bags, duffels & everyday totes",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "DailyObjects Urban Briefcase 15\" Laptop Messenger Bag",
        "brand": "DailyObjects",
        "price": 3299,
        "mrp": 4999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1246"
      },
      {
        "title": "Nike Brasilia 9.5 Medium Training Duffel Bag (60L)",
        "brand": "Nike",
        "price": 2495,
        "mrp": 2995,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1247"
      },
      {
        "title": "Nappa Dori Handcrafted Canvas & Leather Weekender Bag",
        "brand": "Nappa Dori",
        "price": 8900,
        "mrp": 10500,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1248"
      },
      {
        "title": "Wildcraft Wiki Unisex Casual Crossbody Sling Bag",
        "brand": "Wildcraft",
        "price": 999,
        "mrp": 1499,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1249"
      },
      {
        "title": "Carhartt Heavy Duty Canvas Work Tote Bag",
        "brand": "Carhartt",
        "price": 2799,
        "mrp": 3599,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1250"
      }
    ]
  },
  {
    "name": "Backpacks",
    "slug": "backpacks",
    "description": "Anti-theft laptop & travel backpacks",
    "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Bellroy Classic Backpack 20L Water-Resistant Laptop Bag",
        "brand": "Bellroy",
        "price": 11499,
        "mrp": 14500,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1251"
      },
      {
        "title": "Mokobara Transit Backpack 30L Cabin Friendly",
        "brand": "Mokobara",
        "price": 4999,
        "mrp": 6999,
        "stock": 26,
        "featured": 0,
        "image": "https://live.staticflickr.com/8098/8550152601_6feb13f67b_b.jpg",
        "sku": "SS-1252"
      },
      {
        "title": "Fjallraven Kanken Classic 16L Everyday Backpack",
        "brand": "Fjallraven",
        "price": 7499,
        "mrp": 8999,
        "stock": 22,
        "featured": 0,
        "image": "https://live.staticflickr.com/8385/8550150679_d4ae98a3f6_b.jpg",
        "sku": "SS-1253"
      },
      {
        "title": "Samsonite Tectonic Lifestyle 17\" Business Backpack",
        "brand": "Samsonite",
        "price": 5499,
        "mrp": 7999,
        "stock": 24,
        "featured": 0,
        "image": "https://live.staticflickr.com/8373/8550151603_a2f178e29d_b.jpg",
        "sku": "SS-1254"
      },
      {
        "title": "American Tourister Fizz Schbag School & College Pack",
        "brand": "American Tourister",
        "price": 1399,
        "mrp": 2400,
        "stock": 65,
        "featured": 0,
        "image": "https://live.staticflickr.com/8505/8550149725_d5f4855fcb_b.jpg",
        "sku": "SS-1255"
      }
    ]
  },
  {
    "name": "Handbags",
    "slug": "handbags",
    "description": "Totes, slings, clutches & structured purses",
    "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Hidesign Genuine Vegetable Tanned Leather Shoulder Tote",
        "brand": "Hidesign",
        "price": 6495,
        "mrp": 7995,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1256"
      },
      {
        "title": "Lavie Women Structured Saffiano Satchel Handbag",
        "brand": "Lavie",
        "price": 1899,
        "mrp": 3999,
        "stock": 45,
        "featured": 0,
        "image": "https://live.staticflickr.com/8244/8551248916_3a6c452d49_b.jpg",
        "sku": "SS-1257"
      },
      {
        "title": "Michael Kors Jet Set Travel Crossbody Leather Bag",
        "brand": "Michael Kors",
        "price": 16500,
        "mrp": 21000,
        "stock": 10,
        "featured": 0,
        "image": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        "sku": "SS-1258"
      },
      {
        "title": "Da Milano Quilted Chain Strap Evening Clutch",
        "brand": "Da Milano",
        "price": 4999,
        "mrp": 6500,
        "stock": 18,
        "featured": 0,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/IBM_Thinkpad_R51.jpg/960px-IBM_Thinkpad_R51.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "sku": "SS-1259"
      },
      {
        "title": "Caprese Women Faux Leather Hobo Shoulder Bag",
        "brand": "Caprese",
        "price": 2199,
        "mrp": 3699,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1260"
      }
    ]
  },
  {
    "name": "Luggage",
    "slug": "luggage",
    "description": "Polycarbonate cabin & check-in hardshell suitcases",
    "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Samsonite Kamiliant Kapa 68cm TSA Lock Hardshell Suitcase",
        "brand": "Samsonite",
        "price": 6999,
        "mrp": 11500,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1261"
      },
      {
        "title": "Mokobara Cabin Pro Polycarbonate 40L Carry-On with USB",
        "brand": "Mokobara",
        "price": 7999,
        "mrp": 11999,
        "stock": 19,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1262"
      },
      {
        "title": "American Tourister Curio 79cm Large Check-In Trolley",
        "brand": "American Tourister",
        "price": 8999,
        "mrp": 14500,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1263"
      },
      {
        "title": "Safari Pentagon 3-Piece Polypropylene Luggage Combo",
        "brand": "Safari",
        "price": 7499,
        "mrp": 19999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1264"
      },
      {
        "title": "VIP Skybags Trooper 55cm 4-Wheel Cabin Suitcase",
        "brand": "Skybags",
        "price": 3299,
        "mrp": 6900,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1265"
      }
    ]
  },
  {
    "name": "Kitchen & Dining",
    "slug": "kitchen-dining",
    "description": "Espresso makers, air fryers, blenders & storage",
    "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "DeLonghi Dedica 15-Bar Espresso & Cappuccino Maker",
        "brand": "DeLonghi",
        "price": 19990,
        "mrp": 24990,
        "stock": 14,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1266"
      },
      {
        "title": "Philips Digital Airfryer XL 6.2L Rapid Air Technology",
        "brand": "Philips",
        "price": 10999,
        "mrp": 14995,
        "stock": 31,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1267"
      },
      {
        "title": "KitchenAid Artisan 4.8L Tilt-Head Stand Mixer",
        "brand": "KitchenAid",
        "price": 42990,
        "mrp": 49990,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1268"
      },
      {
        "title": "NutriBullet Pro 900W High-Speed Smoothie Blender",
        "brand": "NutriBullet",
        "price": 6999,
        "mrp": 8999,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1269"
      },
      {
        "title": "Borosil Airtight Glass Meal Prep Containers (Set of 6)",
        "brand": "Borosil",
        "price": 1599,
        "mrp": 2195,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1270"
      }
    ]
  },
  {
    "name": "Cookware",
    "slug": "cookware",
    "description": "Tri-ply stainless steel, cast iron & non-stick pans",
    "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Stahl Artisan Triply Stainless Steel Kadai with Lid (26cm)",
        "brand": "Stahl",
        "price": 3299,
        "mrp": 4290,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1271"
      },
      {
        "title": "Lodge Pre-Seasoned Cast Iron Skillet Frying Pan (10.25\")",
        "brand": "Lodge",
        "price": 3699,
        "mrp": 4500,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1272"
      },
      {
        "title": "Le Creuset Signature Enameled Cast Iron Dutch Oven",
        "brand": "Le Creuset",
        "price": 24990,
        "mrp": 29500,
        "stock": 7,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1273"
      },
      {
        "title": "Prestige Svachh Hard Anodized Pressure Cooker (5L)",
        "brand": "Prestige",
        "price": 2499,
        "mrp": 3495,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1274"
      },
      {
        "title": "Meyer Select Granite Non-Stick Induction Frypan & Wok",
        "brand": "Meyer",
        "price": 2799,
        "mrp": 3999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1275"
      }
    ]
  },
  {
    "name": "Dinner Sets",
    "slug": "dinner-sets",
    "description": "Opalware, ceramic & stoneware dining sets",
    "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "La Opala Diva Quadra 33-Piece Opalware Dinner Set",
        "brand": "La Opala",
        "price": 3499,
        "mrp": 4995,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1276"
      },
      {
        "title": "Corelle Vitrelle 18-Piece Chip-Resistant Dinnerware Set",
        "brand": "Corelle",
        "price": 7499,
        "mrp": 9500,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1277"
      },
      {
        "title": "Ellementry Handcrafted Terracotta & Stoneware Thali Set",
        "brand": "Ellementry",
        "price": 4299,
        "mrp": 5499,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1278"
      },
      {
        "title": "Cello Imperial Melamine 40-Piece Serving Dinner Set",
        "brand": "Cello",
        "price": 2299,
        "mrp": 3499,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1279"
      },
      {
        "title": "Noritake Golden Border Fine Porcelain 20-Piece Tea & Dinner Set",
        "brand": "Noritake",
        "price": 11999,
        "mrp": 14999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1280"
      }
    ]
  },
  {
    "name": "Pet Supplies",
    "slug": "pet-supplies",
    "description": "Beds, leashes, grooming brushes & cat trees",
    "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Heads Up For Tails Orthopedic Memory Foam Dog Bed (Large)",
        "brand": "HUFT",
        "price": 3999,
        "mrp": 4999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1281"
      },
      {
        "title": "Trixie Multi-Level Sisal Scratching Post & Cat Condo",
        "brand": "Trixie",
        "price": 4499,
        "mrp": 5899,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1282"
      },
      {
        "title": "Flexi Classic Retractable Cord Dog Leash (5m, Medium)",
        "brand": "Flexi",
        "price": 1499,
        "mrp": 1899,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1283"
      },
      {
        "title": "Petkit Automatic 3L Stainless Steel Pet Water Fountain",
        "brand": "Petkit",
        "price": 2999,
        "mrp": 3999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1284"
      },
      {
        "title": "FURminator Undercoat DeShedding Grooming Tool for Dogs",
        "brand": "FURminator",
        "price": 2299,
        "mrp": 2899,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1285"
      }
    ]
  },
  {
    "name": "Pet Food",
    "slug": "pet-food",
    "description": "Nutritious dry & wet dog and cat food",
    "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Royal Canin Maxi Adult Dry Dog Food (10 kg Bag)",
        "brand": "Royal Canin",
        "price": 5499,
        "mrp": 6200,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1286"
      },
      {
        "title": "Whiskas Ocean Fish Adult Cat Dry Food (3 kg Pack)",
        "brand": "Whiskas",
        "price": 999,
        "mrp": 1180,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1287"
      },
      {
        "title": "Pedigree Chicken & Vegetables Adult Dog Kibble (10 kg)",
        "brand": "Pedigree",
        "price": 2149,
        "mrp": 2500,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1288"
      },
      {
        "title": "Farmina N&D Grain-Free Lamb & Blueberry Puppy Food",
        "brand": "Farmina",
        "price": 2899,
        "mrp": 3299,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1289"
      },
      {
        "title": "Sheba Rich Premium Tuna & Pumpkin Wet Cat Pouches (24x70g)",
        "brand": "Sheba",
        "price": 1440,
        "mrp": 1680,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1290"
      }
    ]
  },
  {
    "name": "Baby Products",
    "slug": "baby-products",
    "description": "Strollers, carriers, monitors & sterilizers",
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "LuvLap Sunshine Compact Fold Baby Stroller & Pram",
        "brand": "LuvLap",
        "price": 5499,
        "mrp": 7999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1291"
      },
      {
        "title": "Philips Avent Electric Steam Baby Bottle Sterilizer",
        "brand": "Philips Avent",
        "price": 5899,
        "mrp": 7295,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1292"
      },
      {
        "title": "Ergobaby Omni 360 Cool Air Mesh Baby Carrier",
        "brand": "Ergobaby",
        "price": 11999,
        "mrp": 14999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1293"
      },
      {
        "title": "Pampers Premium Care Pants Diapers Mega Box (Size M, 108)",
        "brand": "Pampers",
        "price": 1899,
        "mrp": 2499,
        "stock": 75,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1294"
      },
      {
        "title": "Chicco Next2Me Magic Side-Sleeping Baby Bassinet Crib",
        "brand": "Chicco",
        "price": 16999,
        "mrp": 21999,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1295"
      }
    ]
  },
  {
    "name": "Baby Clothing",
    "slug": "baby-clothing",
    "description": "100% organic muslin rompers & onesies",
    "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Mothercare 5-Pack Pure Cotton Newborn Bodysuits",
        "brand": "Mothercare",
        "price": 1499,
        "mrp": 1999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1296"
      },
      {
        "title": "Hopscotch Organic Muslin Baby Swaddle & Romper Set",
        "brand": "Hopscotch",
        "price": 1199,
        "mrp": 1699,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1297"
      },
      {
        "title": "Carter’s 3-Piece Fleece Baby Cardigan & Pant Set",
        "brand": "Carter’s",
        "price": 1799,
        "mrp": 2399,
        "stock": 36,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1298"
      },
      {
        "title": "Mee Mee Soft Knitted Baby Mittens, Cap & Booties Gift Set",
        "brand": "Mee Mee",
        "price": 599,
        "mrp": 899,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1299"
      },
      {
        "title": "FirstCry Babyhug Cotton Sleeveless Summer Rompers (Pack of 3)",
        "brand": "Babyhug",
        "price": 899,
        "mrp": 1299,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1300"
      }
    ]
  },
  {
    "name": "Health & Wellness",
    "slug": "health-wellness",
    "description": "BP monitors, oximeters, whey protein & vitamins",
    "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Omron HEM-7120 Automatic Digital Blood Pressure Monitor",
        "brand": "Omron",
        "price": 2199,
        "mrp": 2790,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1301"
      },
      {
        "title": "Optimum Nutrition Gold Standard 100% Whey Protein (2.27 kg)",
        "brand": "ON",
        "price": 6899,
        "mrp": 8099,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1302"
      },
      {
        "title": "Dr. Trust Fingertip Pulse Oximeter with OLED Display",
        "brand": "Dr. Trust",
        "price": 1199,
        "mrp": 1999,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1303"
      },
      {
        "title": "Withings Body Smart Wi-Fi Digital Body Composition Scale",
        "brand": "Withings",
        "price": 8999,
        "mrp": 10999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1304"
      },
      {
        "title": "MuscleBlaze Omega 3 Triple Strength Fish Oil (90 Caps)",
        "brand": "MuscleBlaze",
        "price": 999,
        "mrp": 1399,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1305"
      }
    ]
  },
  {
    "name": "Musical Instruments",
    "slug": "musical-instruments",
    "description": "Acoustic guitars, digital pianos & studio mics",
    "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Yamaha F310 6-String Acoustic Guitar - Natural",
        "brand": "Yamaha",
        "price": 10490,
        "mrp": 12490,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1306"
      },
      {
        "title": "Casio CT-X870IN 61-Key Portable Indian Tone Keyboard",
        "brand": "Casio",
        "price": 13995,
        "mrp": 16495,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1307"
      },
      {
        "title": "Fender Player Stratocaster Electric Guitar - Sunburst",
        "brand": "Fender",
        "price": 64990,
        "mrp": 72990,
        "stock": 6,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1308"
      },
      {
        "title": "Shure SM7B Dynamic Vocal Studio Microphone",
        "brand": "Shure",
        "price": 36990,
        "mrp": 41990,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1309"
      },
      {
        "title": "Kala KA-15S Satin Mahogany Soprano Ukulele",
        "brand": "Kala",
        "price": 4899,
        "mrp": 5999,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1310"
      }
    ]
  },
  {
    "name": "Industrial Tools",
    "slug": "industrial-tools",
    "description": "Cordless hammer drills, angle grinders & multimeters",
    "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Bosch GSB 185-LI 18V Brushless Cordless Hammer Drill Kit",
        "brand": "Bosch",
        "price": 11499,
        "mrp": 15900,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1311"
      },
      {
        "title": "Fluke 101 Basic Digital Pocket Multimeter CAT III 600V",
        "brand": "Fluke",
        "price": 4299,
        "mrp": 5200,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1312"
      },
      {
        "title": "DeWalt DWE8200PL 850W Heavy Duty Angle Grinder",
        "brand": "DeWalt",
        "price": 3699,
        "mrp": 4999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1313"
      },
      {
        "title": "Makita 18V LXT Cordless Brushless Impact Driver",
        "brand": "Makita",
        "price": 13499,
        "mrp": 16999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1314"
      },
      {
        "title": "Bosch GLM 50-23 G Green Laser Distance Meter (50m)",
        "brand": "Bosch",
        "price": 9499,
        "mrp": 11999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1315"
      }
    ]
  },
  {
    "name": "Hardware",
    "slug": "hardware",
    "description": "Smart door locks, toolkits & heavy-duty fasteners",
    "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Stanley 100-Piece Home & Auto Mechanic Hand Tool Kit",
        "brand": "Stanley",
        "price": 4899,
        "mrp": 6799,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1316"
      },
      {
        "title": "Yale YDM 7116A Biometric Fingerprint Smart Door Lock",
        "brand": "Yale",
        "price": 28990,
        "mrp": 35990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1317"
      },
      {
        "title": "Taparia Heavy Duty Steel Pipe Wrench & Pliers Set",
        "brand": "Taparia",
        "price": 1499,
        "mrp": 1999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1318"
      },
      {
        "title": "Godrej Solitaire Digital Electronic Home Safe Locker (27L)",
        "brand": "Godrej",
        "price": 12499,
        "mrp": 15999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1319"
      },
      {
        "title": "Bathla Step-Up 5-Step Foldable Aluminium Household Ladder",
        "brand": "Bathla",
        "price": 4499,
        "mrp": 5999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1320"
      }
    ]
  },
  {
    "name": "Gardening",
    "slug": "gardening",
    "description": "Planters, pruning shears, seeds & drip kits",
    "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Ugaoo Self-Watering Ceramic Indoor Planters (Set of 3)",
        "brand": "Ugaoo",
        "price": 1299,
        "mrp": 1899,
        "stock": 42,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1321"
      },
      {
        "title": "Kraft Seeds 20-Drop Automatic Balcony Drip Irrigation Kit",
        "brand": "Kraft Seeds",
        "price": 799,
        "mrp": 1299,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1322"
      },
      {
        "title": "Fiskars Bypass Pruning Shears & Garden Trowel Set",
        "brand": "Fiskars",
        "price": 1899,
        "mrp": 2499,
        "stock": 34,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1323"
      },
      {
        "title": "TrustBasket Organic Vermicompost & Cocopeat Soil Mix (10kg)",
        "brand": "TrustBasket",
        "price": 699,
        "mrp": 999,
        "stock": 65,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1324"
      },
      {
        "title": "IKEA VATTENKRASSE Galvanized Steel Watering Can",
        "brand": "IKEA",
        "price": 999,
        "mrp": 1299,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1325"
      }
    ]
  },
  {
    "name": "Outdoor Equipment",
    "slug": "outdoor-equipment",
    "description": "Camping tents, sleeping bags & trekking gear",
    "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Decathlon Quechua MH100 3-Person Waterproof Camping Tent",
        "brand": "Quechua",
        "price": 4999,
        "mrp": 5999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1326"
      },
      {
        "title": "Wildcraft Hypadry 45L Rucksack Trekking Backpack",
        "brand": "Wildcraft",
        "price": 3299,
        "mrp": 4499,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1327"
      },
      {
        "title": "Coleman Mummy Zero-Degree Insulated Sleeping Bag",
        "brand": "Coleman",
        "price": 4499,
        "mrp": 5799,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1328"
      },
      {
        "title": "Black Diamond Spot 400-R Rechargeable Trekking Headlamp",
        "brand": "Black Diamond",
        "price": 3999,
        "mrp": 4999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1329"
      },
      {
        "title": "Stanley Classic Vacuum Insulated Stainless Thermos (1.4L)",
        "brand": "Stanley",
        "price": 3499,
        "mrp": 4299,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1330"
      }
    ]
  },
  {
    "name": "Office Supplies",
    "slug": "office-supplies",
    "description": "Monitor arms, shredders, whiteboards & organizers",
    "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "AmazonBasics Gas-Spring Single Monitor Desk Arm Mount",
        "brand": "Basics",
        "price": 2899,
        "mrp": 3999,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1331"
      },
      {
        "title": "Fellowes Powershred 8-Sheet Cross-Cut Paper Shredder",
        "brand": "Fellowes",
        "price": 5499,
        "mrp": 7299,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1332"
      },
      {
        "title": "Pragati Systems Magnetic Dry-Erase Whiteboard (3x2 ft)",
        "brand": "Pragati",
        "price": 1899,
        "mrp": 2499,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1333"
      },
      {
        "title": "Satechi Eco-Leather Extended Desk Mat Protector",
        "brand": "Satechi",
        "price": 2199,
        "mrp": 2799,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1334"
      },
      {
        "title": "Kangaro Heavy-Duty Stapler & Metal Mesh Desk Tray Set",
        "brand": "Kangaro",
        "price": 899,
        "mrp": 1199,
        "stock": 60,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1335"
      }
    ]
  },
  {
    "name": "Travel Accessories",
    "slug": "travel-accessories",
    "description": "Universal adapters, neck pillows & packing cubes",
    "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Epicka Universal Travel Power Adapter with 4 USB-C/A Ports",
        "brand": "Epicka",
        "price": 1999,
        "mrp": 2799,
        "stock": 48,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1336"
      },
      {
        "title": "Cabeau Evolution S3 Memory Foam Travel Neck Pillow",
        "brand": "Cabeau",
        "price": 2999,
        "mrp": 3799,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1337"
      },
      {
        "title": "Mokobara 6-Piece Compression Travel Packing Cubes Set",
        "brand": "Mokobara",
        "price": 1799,
        "mrp": 2499,
        "stock": 45,
        "featured": 0,
        "image": "https://live.staticflickr.com/8098/8550152601_6feb13f67b_b.jpg",
        "sku": "SS-1338"
      },
      {
        "title": "Apple AirTag 4-Pack Bluetooth Luggage & Key Tracker",
        "brand": "Apple",
        "price": 10900,
        "mrp": 11900,
        "stock": 25,
        "featured": 0,
        "image": "https://live.staticflickr.com/8385/8550150679_d4ae98a3f6_b.jpg",
        "sku": "SS-1339"
      },
      {
        "title": "DailyObjects RFID-Blocking Vegan Leather Passport Wallet",
        "brand": "DailyObjects",
        "price": 1299,
        "mrp": 1799,
        "stock": 50,
        "featured": 0,
        "image": "https://live.staticflickr.com/8373/8550151603_a2f178e29d_b.jpg",
        "sku": "SS-1340"
      }
    ]
  },
  {
    "name": "Art & Crafts",
    "slug": "art-crafts",
    "description": "Acrylic paints, easels & graphic sketch markers",
    "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Faber-Castell Polychromos 36 Artists’ Color Pencil Tin",
        "brand": "Faber-Castell",
        "price": 4899,
        "mrp": 5600,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1341"
      },
      {
        "title": "Brustro Wooden Tabletop Studio Easel & 24 Acrylic Set",
        "brand": "Brustro",
        "price": 2499,
        "mrp": 3299,
        "stock": 28,
        "featured": 0,
        "image": "https://live.staticflickr.com/8505/8550149725_d5f4855fcb_b.jpg",
        "sku": "SS-1342"
      },
      {
        "title": "Winsor & Newton Cotman 24 Half-Pan Watercolor Studio Box",
        "brand": "Winsor & Newton",
        "price": 3299,
        "mrp": 3999,
        "stock": 24,
        "featured": 0,
        "image": "https://live.staticflickr.com/8244/8551248916_3a6c452d49_b.jpg",
        "sku": "SS-1343"
      },
      {
        "title": "Ohuhu 80-Color Dual-Tip Alcohol Art Markers Carrying Case",
        "brand": "Ohuhu",
        "price": 3999,
        "mrp": 4999,
        "stock": 30,
        "featured": 0,
        "image": "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp",
        "sku": "SS-1344"
      },
      {
        "title": "Cricut Explore 3 Smart DIY Craft & Vinyl Cutting Machine",
        "brand": "Cricut",
        "price": 27999,
        "mrp": 32999,
        "stock": 8,
        "featured": 0,
        "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/IBM_Thinkpad_R51.jpg/960px-IBM_Thinkpad_R51.jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail",
        "sku": "SS-1345"
      }
    ]
  },
  {
    "name": "Home Decor",
    "slug": "home-decor",
    "description": "Wall art, ceramic vases & handwoven rugs",
    "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Chumbak Handcrafted Floral Ceramic Table Vase Set",
        "brand": "Chumbak",
        "price": 1895,
        "mrp": 2495,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513519245088-029295015038?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1346"
      },
      {
        "title": "Jaipur Rugs Hand-Tufted Geometric Wool Area Rug (5x7 ft)",
        "brand": "Jaipur Rugs",
        "price": 8999,
        "mrp": 12999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1347"
      },
      {
        "title": "Art Street Framed Minimalist Botanical Wall Art (Set of 3)",
        "brand": "Art Street",
        "price": 1499,
        "mrp": 2499,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1348"
      },
      {
        "title": "Umbra Hubba 34-Inch Brass Frame Round Wall Mirror",
        "brand": "Umbra",
        "price": 5499,
        "mrp": 7499,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1349"
      },
      {
        "title": "Yankee Candle Large Jar Aromatherapy Soy Wax Candle",
        "brand": "Yankee Candle",
        "price": 1999,
        "mrp": 2499,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1350"
      }
    ]
  },
  {
    "name": "Lighting",
    "slug": "lighting",
    "description": "Smart LED strips, floor lamps & chandeliers",
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Philips Hue White & Color Ambiance Smart Bulb Starter Kit",
        "brand": "Philips Hue",
        "price": 7999,
        "mrp": 9999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1351"
      },
      {
        "title": "Wipro Tripod Nordic Linen Shade Standing Floor Lamp",
        "brand": "Wipro",
        "price": 3499,
        "mrp": 4999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1352"
      },
      {
        "title": "IKEA TERTIAL Articulated Architect Work Desk Lamp",
        "brand": "IKEA",
        "price": 1490,
        "mrp": 1990,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1353"
      },
      {
        "title": "Govee RGBIC Pro 5m Wi-Fi Gaming LED Strip Lights",
        "brand": "Govee",
        "price": 3999,
        "mrp": 5299,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1354"
      },
      {
        "title": "Kreo Industrial Matte Black 3-Pendant Dining Chandelier",
        "brand": "Kreo",
        "price": 4599,
        "mrp": 6999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1483985988655-71728e1935b8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1355"
      }
    ]
  },
  {
    "name": "Mattresses",
    "slug": "mattresses",
    "description": "Orthopedic memory foam, latex & spring mattresses",
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Wakefit Orthopedic Memory Foam Queen Mattress (78x60x8\")",
        "brand": "Wakefit",
        "price": 11499,
        "mrp": 16999,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1356"
      },
      {
        "title": "Sleepyhead BodyIQ Orthopedic Hybrid Pocket Spring Mattress",
        "brand": "Sleepyhead",
        "price": 14999,
        "mrp": 21999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1357"
      },
      {
        "title": "Sunday Ortho Plus 100% Natural Latex King Mattress",
        "brand": "Sunday",
        "price": 29999,
        "mrp": 36999,
        "stock": 8,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1358"
      },
      {
        "title": "Emma Original Award-Winning Adaptive Foam Mattress",
        "brand": "Emma",
        "price": 16499,
        "mrp": 24999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1359"
      },
      {
        "title": "Flo Ergo Gel-Infused Cooling Dual-Sided Mattress",
        "brand": "Flo",
        "price": 10999,
        "mrp": 15999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1360"
      }
    ]
  },
  {
    "name": "Cleaning Supplies",
    "slug": "cleaning-supplies",
    "description": "Spin mops, dishwashing pods & disinfectants",
    "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Scotch-Brite 360° Twin Bucket Spin Mop with 2 Refills",
        "brand": "Scotch-Brite",
        "price": 1499,
        "mrp": 1999,
        "stock": 55,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1585421514738-01798e348b17?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1361"
      },
      {
        "title": "Finish Quantum All-in-1 Dishwasher Tablets (60 Pods)",
        "brand": "Finish",
        "price": 1399,
        "mrp": 1750,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1362"
      },
      {
        "title": "Dettol Surface Disinfectant & Multi-Purpose Cleaner (5L)",
        "brand": "Dettol",
        "price": 899,
        "mrp": 1150,
        "stock": 70,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1363"
      },
      {
        "title": "Ariel Matic Front Load Liquid Detergent Refill Pack (4L)",
        "brand": "Ariel",
        "price": 799,
        "mrp": 999,
        "stock": 80,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1364"
      },
      {
        "title": "Karcher WV 2 Plus Cordless Electric Window Vacuum Squeegee",
        "brand": "Karcher",
        "price": 5499,
        "mrp": 6999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1365"
      }
    ]
  },
  {
    "name": "Computer Accessories",
    "slug": "computer-accessories",
    "description": "Mechanical keyboards, wireless mice & USB-C hubs",
    "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Keychron K2 Pro QMK/VIA Wireless Mechanical Keyboard",
        "brand": "Keychron",
        "price": 8999,
        "mrp": 11499,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1366"
      },
      {
        "title": "Logitech MX Master 3S Performance Wireless Mouse",
        "brand": "Logitech",
        "price": 8995,
        "mrp": 10995,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1580480055273-228ff5388ef8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1367"
      },
      {
        "title": "Samsung T7 Shield 2TB Rugged Portable NVMe SSD",
        "brand": "Samsung",
        "price": 16999,
        "mrp": 21999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1368"
      },
      {
        "title": "Logitech Brio 4K Ultra HD Pro Streaming Webcam",
        "brand": "Logitech",
        "price": 14995,
        "mrp": 19995,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1369"
      },
      {
        "title": "Anker PowerExpand 11-in-1 USB-C PD Docking Hub",
        "brand": "Anker",
        "price": 5499,
        "mrp": 6999,
        "stock": 32,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1370"
      }
    ]
  },
  {
    "name": "Gaming Consoles",
    "slug": "gaming-consoles",
    "description": "PS5, Xbox Series X & handheld gaming consoles",
    "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Sony PlayStation 5 Slim Console (1TB SSD Disc Edition)",
        "brand": "Sony",
        "price": 54990,
        "mrp": 54990,
        "stock": 10,
        "featured": 1,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1371"
      },
      {
        "title": "Nintendo Switch OLED Model with Neon Red/Blue Joy-Con",
        "brand": "Nintendo",
        "price": 32999,
        "mrp": 37999,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1372"
      },
      {
        "title": "Microsoft Xbox Series X 1TB 4K Gaming Console",
        "brand": "Microsoft",
        "price": 49990,
        "mrp": 54990,
        "stock": 9,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1373"
      },
      {
        "title": "ASUS ROG Ally Z1 Extreme Handheld Windows Gaming PC",
        "brand": "ASUS",
        "price": 54990,
        "mrp": 69990,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1374"
      },
      {
        "title": "Sony DualSense Wireless PS5 Controller - Cobalt Blue",
        "brand": "Sony",
        "price": 5990,
        "mrp": 6490,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1375"
      }
    ]
  },
  {
    "name": "Video Games",
    "slug": "video-games",
    "description": "PS5, Xbox & Nintendo physical disc/cartridge titles",
    "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Marvel’s Spider-Man 2 Standard Edition (PS5)",
        "brand": "PlayStation",
        "price": 4299,
        "mrp": 4999,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1376"
      },
      {
        "title": "EA Sports FC 26 Ultimate Football Edition (PS5)",
        "brand": "EA Sports",
        "price": 4499,
        "mrp": 4999,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1377"
      },
      {
        "title": "The Legend of Zelda: Tears of the Kingdom (Switch)",
        "brand": "Nintendo",
        "price": 4599,
        "mrp": 4999,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1378"
      },
      {
        "title": "Elden Ring Shadow of the Erdtree Edition (PS5)",
        "brand": "Bandai Namco",
        "price": 4499,
        "mrp": 5499,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1379"
      },
      {
        "title": "Grand Theft Auto V Premium Edition (Xbox Series X)",
        "brand": "Rockstar",
        "price": 2199,
        "mrp": 2999,
        "stock": 40,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1380"
      }
    ]
  },
  {
    "name": "Printers",
    "slug": "printers",
    "description": "Wi-Fi EcoTank, laser & all-in-one printers",
    "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Epson EcoTank L3250 Wi-Fi All-in-One Ink Tank Printer",
        "brand": "Epson",
        "price": 13499,
        "mrp": 16999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1381"
      },
      {
        "title": "HP LaserJet M141w Compact Wireless Mono Laser Printer",
        "brand": "HP",
        "price": 14999,
        "mrp": 18500,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1382"
      },
      {
        "title": "Canon PIXMA G3010 Wireless Refillable Ink Printer",
        "brand": "Canon",
        "price": 12999,
        "mrp": 16995,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1383"
      },
      {
        "title": "Brother DCP-B7535DW Auto-Duplex Wireless Laser AIO",
        "brand": "Brother",
        "price": 20999,
        "mrp": 24990,
        "stock": 14,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1384"
      },
      {
        "title": "HP Sprocket Portable Bluetooth Instant Photo Printer",
        "brand": "HP",
        "price": 9999,
        "mrp": 12499,
        "stock": 25,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558060370-d644479cb6f7?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1385"
      }
    ]
  },
  {
    "name": "Networking Devices",
    "slug": "networking-devices",
    "description": "Wi-Fi 6/7 routers, mesh systems & gigabit switches",
    "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "TP-Link Deco AX3000 Dual-Band Wi-Fi 6 Mesh System (2-Pack)",
        "brand": "TP-Link",
        "price": 10999,
        "mrp": 15999,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1386"
      },
      {
        "title": "ASUS RT-AX58U Dual-Band Wi-Fi 6 Gaming Router",
        "brand": "ASUS",
        "price": 9499,
        "mrp": 12999,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1387"
      },
      {
        "title": "Netgear Nighthawk RAX50 AX5400 6-Stream Wi-Fi 6 Router",
        "brand": "Netgear",
        "price": 14999,
        "mrp": 19999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1388"
      },
      {
        "title": "TP-Link TL-SG108 8-Port Gigabit Ethernet Metal Switch",
        "brand": "TP-Link",
        "price": 1899,
        "mrp": 2799,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1389"
      },
      {
        "title": "Ubiquiti UniFi U6+ Dual-Band Wi-Fi 6 Ceiling Access Point",
        "brand": "Ubiquiti",
        "price": 11999,
        "mrp": 14500,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1390"
      }
    ]
  },
  {
    "name": "Security Cameras",
    "slug": "security-cameras",
    "description": "2K/4K Wi-Fi pan-tilt CCTV & outdoor cameras",
    "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "TP-Link Tapo C210 3MP 360° Pan/Tilt Wi-Fi Camera",
        "brand": "Tapo",
        "price": 2199,
        "mrp": 3599,
        "stock": 48,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1557324232-b8917d3c3dcb?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1391"
      },
      {
        "title": "Qubo Smart Outdoor 2K Pro Weatherproof Security Camera",
        "brand": "Qubo",
        "price": 3990,
        "mrp": 5490,
        "stock": 30,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1392"
      },
      {
        "title": "CP Plus 4-Channel 2.4MP Full HD Dome & Bullet CCTV Kit",
        "brand": "CP Plus",
        "price": 7999,
        "mrp": 11500,
        "stock": 16,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1393"
      },
      {
        "title": "Arlo Pro 5S 2K Wireless Spotlight Security Camera",
        "brand": "Arlo",
        "price": 16999,
        "mrp": 21999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1394"
      },
      {
        "title": "Ring Video Doorbell Wired 1080p HD Two-Way Talk",
        "brand": "Ring",
        "price": 6499,
        "mrp": 8499,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1395"
      }
    ]
  },
  {
    "name": "Smart Home Devices",
    "slug": "smart-home-devices",
    "description": "Smart speakers, plugs, hubs & voice assistants",
    "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Amazon Echo Pop Smart Speaker with Alexa - Charcoal",
        "brand": "Amazon",
        "price": 3999,
        "mrp": 4999,
        "stock": 45,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1396"
      },
      {
        "title": "Wipro 16A Wi-Fi Smart Plug with Energy Monitoring",
        "brand": "Wipro",
        "price": 899,
        "mrp": 1590,
        "stock": 80,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1397"
      },
      {
        "title": "Google Nest Hub (2nd Gen) 7\" Smart Display with Sleep Sensing",
        "brand": "Google",
        "price": 7999,
        "mrp": 9999,
        "stock": 22,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1398"
      },
      {
        "title": "Apple HomePod mini Smart Speaker - Space Gray",
        "brand": "Apple",
        "price": 9900,
        "mrp": 10900,
        "stock": 18,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1584990347449-a2d4c2c044c9?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1399"
      },
      {
        "title": "SwitchBot Hub 2 Matter-Enabled Smart IR Remote Controller",
        "brand": "SwitchBot",
        "price": 5999,
        "mrp": 7499,
        "stock": 20,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1400"
      }
    ]
  },
  {
    "name": "Gift Items",
    "slug": "gift-items",
    "description": "Curated luxury hampers, mugs & personalized sets",
    "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Ferrero Rocher & Artisan Scented Candle Festive Gift Hamper",
        "brand": "ShopSphere Gifts",
        "price": 1999,
        "mrp": 2499,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1401"
      },
      {
        "title": "Ember Temperature Control Smart Mug² 10 oz - Black",
        "brand": "Ember",
        "price": 9999,
        "mrp": 11999,
        "stock": 15,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1402"
      },
      {
        "title": "Cross Classic Century Chrome Pen & Leather Cardholder Set",
        "brand": "Cross",
        "price": 3499,
        "mrp": 4499,
        "stock": 28,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1403"
      },
      {
        "title": "Preserved Forever Rose in Illuminated Glass Dome",
        "brand": "Bloomsy",
        "price": 1499,
        "mrp": 2299,
        "stock": 35,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1404"
      },
      {
        "title": "Personalized Brass Compass & Wooden Keepsake Box",
        "brand": "Heritage",
        "price": 1699,
        "mrp": 2499,
        "stock": 24,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1405"
      }
    ]
  },
  {
    "name": "Personal Care Appliances",
    "slug": "personal-care-appliances",
    "description": "Trimmers, hair dryers, electric toothbrushes & stylers",
    "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
    "items": [
      {
        "title": "Philips OneBlade Pro Face & Body Hybrid Trimmer",
        "brand": "Philips",
        "price": 4299,
        "mrp": 5495,
        "stock": 50,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1406"
      },
      {
        "title": "Oral-B iO Series 4 Electric Toothbrush with Pressure Sensor",
        "brand": "Oral-B",
        "price": 6499,
        "mrp": 8999,
        "stock": 26,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1407"
      },
      {
        "title": "Dyson Supersonic Hair Dryer with 5 Magnetic Attachments",
        "brand": "Dyson",
        "price": 36900,
        "mrp": 41900,
        "stock": 10,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1408"
      },
      {
        "title": "Braun Series 9 Pro Wet & Dry Electric Foil Shaver",
        "brand": "Braun",
        "price": 24999,
        "mrp": 29999,
        "stock": 12,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1409"
      },
      {
        "title": "Philips Kerashine Titanium Wide Plate Hair Straightener",
        "brand": "Philips",
        "price": 2999,
        "mrp": 3995,
        "stock": 38,
        "featured": 0,
        "image": "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=700&q=80",
        "sku": "SS-1410"
      }
    ]
  }
];

function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

function buildCatalog() {
  const categories = [];
  const products = [];

  for (const cat of CATALOG_SPEC) {
    categories.push({
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      image_url: cat.image,
    });

    for (const item of cat.items) {
      const skuNum = Number(item.sku.replace('SS-', '')) || 1000;
      products.push({
        catSlug: cat.slug,
        title: item.title,
        slug: `${slugify(item.title)}-${skuNum}`,
        brand: item.brand,
        sku: item.sku,
        description: `${item.title} by ${item.brand}. Verified quality product in ${cat.name} with GST tax invoice and fast pan-India delivery.`,
        highlights: [
          `Authentic ${item.brand} Product`,
          `Category: ${cat.name}`,
          '7-Day Easy Return & Replacement',
          'GST Tax Invoice Included',
        ],
        specs: {
          Brand: item.brand,
          Category: cat.name,
          ModelCode: item.sku,
          Warranty: 'Standard Manufacturer Warranty',
        },
        price: item.price,
        mrp: item.mrp,
        stock: item.stock,
        rating: Number((4.3 + ((skuNum % 7) * 0.1)).toFixed(1)),
        review_count: 0,
        image_url: item.image,
        gallery: [],
        is_featured: item.featured ? 1 : 0,
      });
    }
  }

  return { categories, products };
}

module.exports = { buildCatalog };
