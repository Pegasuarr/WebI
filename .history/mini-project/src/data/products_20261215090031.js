const p = (id, name, category, price, image, featured, isNew) =>
  ({ id, name, category, price, image, featured, isNew,
     description: `${name} គឺជាផលិតផលប្រភេទ ${category} ដែលមានគុណភាពល្អ និងធានារយៈពេល ១ ឆ្នាំ។` })

export const products = [
  p(1, 'Galaxy Phone', 'Phone', 499,
    'https://loremflickr.com/400/300/smartphone?lock=1', true, false),
  p(2, 'Pixel Phone', 'Phone', 599,
    'https://loremflickr.com/400/300/smartphone?lock=2', false, true),
  p(3, 'Office Laptop', 'Laptop', 750,
    'https://loremflickr.com/400/300/laptop?lock=3', true, false),
  p(4, 'Gaming Laptop', 'Laptop', 1299,
    'https://loremflickr.com/400/300/laptop?lock=4', false, true),
  p(5, 'Wireless Headphones', 'Accessory', 89,
    'https://loremflickr.com/400/300/headphones?lock=5', true, true),
  p(6, 'Smart Watch', 'Accessory', 159,
    'https://loremflickr.com/400/300/smartwatch?lock=6', false, true),
  p(7, 'Mechanical Keyboard', 'Accessory', 65,
    'https://loremflickr.com/400/300/keyboard?lock=7', false, false),
  p(8, 'Wireless Mouse', 'Accessory', 25,
    'https://loremflickr.com/400/300/computermouse?lock=8', true, false)
]

export const categories = [...new Set(products.map(x => x.category))]