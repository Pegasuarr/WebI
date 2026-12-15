const p = (id, name, category, price, icon, featured, isNew) =>
  ({ id, name, category, price, icon, featured, isNew,
     description: `${name} គឺជាផលិតផលប្រភេទ ${category} ដែលមានគុណភាពល្អ និងធានារយៈពេល ១ ឆ្នាំ។` })

export const products = [
  p(1, 'Galaxy Phone', 'Phone', 499, 'img', true, false),
  p(2, 'Pixel Phone', 'Phone', 599, '📲', false, true),
  p(3, 'Office Laptop', 'Laptop', 750, '💻', true, false),
  p(4, 'Gaming Laptop', 'Laptop', 1299, '🖥️', false, true),
  p(5, 'Wireless Headphones', 'Accessory', 89, '🎧', true, true),
  p(6, 'Smart Watch', 'Accessory', 159, '⌚', false, true),
  p(7, 'Mechanical Keyboard', 'Accessory', 65, '⌨️', false, false),
  p(8, 'Wireless Mouse', 'Accessory', 25, '🖱️', true, false)
]
export const categories = [...new Set(products.map(x => x.category))]