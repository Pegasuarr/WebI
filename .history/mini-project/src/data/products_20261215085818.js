const img = (word, id) => `https://loremflickr.com/400/300/${word}?lock=${id}`

const p = (id, name, category, price, word, featured, isNew) =>
  ({ id, name, category, price, image: img(word, id), featured, isNew,
     description: `${name} គឺជាផលិតផលប្រភេទ ${category} ដែលមានគុណភាពល្អ និងធានារយៈពេល ១ ឆ្នាំ។` })

export const products = [
  p(1, 'Galaxy Phone', 'Phone', 499, 'smartphone', true, false),
  p(2, 'Pixel Phone', 'Phone', 599, 'smartphone', false, true),
  p(3, 'Office Laptop', 'Laptop', 750, 'laptop', true, false),
  p(4, 'Gaming Laptop', 'Laptop', 1299, 'laptop', false, true),
  p(5, 'Wireless Headphones', 'Accessory', 89, 'headphones', true, true),
  p(6, 'Smart Watch', 'Accessory', 159, 'smartwatch', false, true),
  p(7, 'Mechanical Keyboard', 'Accessory', 65, 'keyboard', false, false),
  p(8, 'Wireless Mouse', 'Accessory', 25, 'computermouse', true, false)
]

products[0].image = 'https://your-image-link.jpg'

export const categories = [...new Set(products.map(x => x.category))]