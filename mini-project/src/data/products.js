const p = (id, name, category, price, image, icon, featured, isNew) =>
  ({ id, name, category, price, image, icon, featured, isNew,
     description: `${name} គឺជាផលិតផលប្រភេទ ${category} ដែលមានគុណភាពល្អ និងធានារយៈពេល ១ ឆ្នាំ។` })

export const products = [
  p(
    1,
    'Galaxy Phone',
    'Phone',
    499,
    'https://cdn.tmobile.com/content/dam/t-mobile/en-p/cell-phones/samsung/Samsung-Galaxy-S26-FE/Graphite/Samsung-Galaxy-S26-FE-Graphite-thumbnail.png',
    'smartphone',
    true,
    false
  ),
  p(
    2,
    'Pixel Phone',
    'Phone',
    599,
    'https://media.wired.com/photos/6a8f54c95dbdac47bfcee2f9/3:2/w_2560%2Cc_limit/Best-Pixel-Phones-.jpg',
    'smartphone',
    false,
    true
  ),
  p(
    3,
    'Office Laptop',
    'Laptop',
    750,
    'https://sm.pcmag.com/pcmag_uk/photo/m/microsoft-/microsoft-surface-laptop-for-business-138-inch-5g_rw53.jpg',
    'laptop',
    true,
    false
  ),
  p(
    4,
    'Gaming Laptop',
    'Laptop',
    1299,
    'https://m.media-amazon.com/images/I/81kOUOwvIYL._AC_UF1000,1000_QL80_.jpg',
    'laptop',
    false,
    true
  ),
  p(
    5,
    'Wireless Headphones',
    'Accessory',
    89,
    'https://i5.walmartimages.com/seo/VEAT00L-Wireless-Earbuds-Bluetooth-5-3-Headset-Microphone-Touch-Control-IPX7-Waterproof-High-Fidelity-Stereo-Earphones-Sports-Work-66H-Playtime-Lapto_51533b6e-c49e-4459-9787-3c45d26de3ec.6ad6cf413848b8ff85c27d97aca66841.jpeg',
    'headphones',
    true,
    true
  ),
  p(
    6,
    'Smart Watch',
    'Accessory',
    159,
    'https://www.reflex-active.com/cdn/shop/files/RA22-2182_1.1.gif?v=1702299124',
    'watch',
    false,
    true
  ),
  p(
    7,
    'Mechanical Keyboard',
    'Accessory',
    65,
    'https://akkogear.eu/cdn/shop/files/Akko-Lord-of-the-Mysteries-5098-V5-SKU-1-1500-1500.png?v=1792736206&width=1500',
    'keyboard',
    false,
    false
  ),
  p(
    8,
    'Wireless Mouse',
    'Accessory',
    25,
    'https://cdn.shopify.com/s/files/1/0549/2681/files/GLO-O3-WL-WHT_Web_Gallery_Front_2x_674bcb8a-fe06-4cc4-8f2b-d1e791640eed.webp?v=1758905625',
    'mouse',
    true,
    false
  )
]
export const categories = [...new Set(products.map(x => x.category))]
