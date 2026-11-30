/**
 * Carga datos de ejemplo (cuenta demo, chefs, recetas, likes, comentarios y follows).
 *
 * Uso:  MONGO_URI="mongodb+srv://..." yarn seed
 *
 * Se puede ejecutar varias veces: no duplica nada. Solo crea o actualiza los
 * usuarios de ejemplo (emails @sharedflavours.demo) y sus recetas; no toca
 * ningún otro usuario ni receta.
 */
import 'dotenv/config'
import crypto from 'crypto'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import User from '../src/models/user.js'
import Post from '../src/models/post.js'
import UserPostLike from '../src/models/user_post_like.js'
import UserPostComment from '../src/models/user_post_comment.js'

const DEMO_EMAIL = 'demo@sharedflavours.demo'
const DEMO_PASSWORD = 'Demo1234!'

const img = (id) => `https://images.unsplash.com/${id}?w=1000&q=80`

const users = [
  {
    key: 'demo',
    email: DEMO_EMAIL,
    username: 'demo',
    firstName: 'Demo',
    lastName: 'User',
    age: 30,
    gender: 'non-binary',
    country: 'Spain',
    biography: 'Demo account to explore Shared Flavours. Feel free to look around!',
  },
  {
    key: 'lucia',
    email: 'lucia@sharedflavours.demo',
    username: 'lucia_cooks',
    firstName: 'Lucía',
    lastName: 'Moreno',
    age: 34,
    gender: 'female',
    country: 'Spain',
    biography: 'Mediterranean home cook from Seville. Olive oil runs in my veins.',
  },
  {
    key: 'kenji',
    email: 'kenji@sharedflavours.demo',
    username: 'kenji_kitchen',
    firstName: 'Kenji',
    lastName: 'Tanaka',
    age: 41,
    gender: 'male',
    country: 'Japan',
    biography: 'Sushi lover and noodle enthusiast. Asian flavours, simple techniques.',
  },
  {
    key: 'maya',
    email: 'maya@sharedflavours.demo',
    username: 'green_maya',
    firstName: 'Maya',
    lastName: 'Green',
    age: 27,
    gender: 'female',
    country: 'United Kingdom',
    biography: 'Plant-based recipes that are colourful, quick and full of flavour.',
  },
  {
    key: 'jake',
    email: 'jake@sharedflavours.demo',
    username: 'bbq_jake',
    firstName: 'Jake',
    lastName: 'Miller',
    age: 38,
    gender: 'male',
    country: 'United States',
    biography: 'Low and slow is the way to go. Burgers, ribs and everything smoky.',
  },
  {
    key: 'sofia',
    email: 'sofia@sharedflavours.demo',
    username: 'sweet_sofia',
    firstName: 'Sofía',
    lastName: 'Ruiz',
    age: 31,
    gender: 'female',
    country: 'Argentina',
    biography: 'Pastry chef at heart. Breakfasts and desserts are my happy place.',
  },
]

const posts = [
  {
    author: 'maya',
    title: 'Rainbow Buddha Bowl',
    type: 'Vegan',
    difficulty: 'Easy',
    duration: 25,
    diners: 2,
    allergies: ['Sesame'],
    mainImage: img('photo-1512621776951-a57141f2eefd'),
    description:
      'A colourful bowl packed with roasted chickpeas, sweet potato, avocado and crunchy veggies, finished with a lemon tahini dressing.',
    ingredients: [
      { name: 'Chickpeas', quantity: 400, unity: 'Grams' },
      { name: 'Sweet potato', quantity: 300, unity: 'Grams' },
      { name: 'Avocado', quantity: 200, unity: 'Grams' },
      { name: 'Tahini', quantity: 2, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Roast', description: 'Roast the chickpeas and diced sweet potato at 200ºC for 20 minutes.' },
      { title: 'Prepare the veggies', description: 'Slice the avocado, cabbage, tomatoes and lettuce.' },
      { title: 'Dressing', description: 'Whisk the tahini with lemon juice, water and a pinch of salt.' },
      { title: 'Assemble', description: 'Arrange everything in bowls and drizzle with the dressing.' },
    ],
  },
  {
    author: 'lucia',
    title: 'Mediterranean Salad',
    type: 'Salad',
    difficulty: 'Easy',
    duration: 15,
    diners: 2,
    allergies: ['Dairy', 'Nuts'],
    mainImage: img('photo-1540189549336-e6e99c3679fe'),
    description:
      'Fresh greens with feta, olives, red onion, carrot and toasted walnuts. Perfect for a summer lunch.',
    ingredients: [
      { name: 'Mixed lettuce', quantity: 200, unity: 'Grams' },
      { name: 'Feta cheese', quantity: 100, unity: 'Grams' },
      { name: 'Walnuts', quantity: 40, unity: 'Grams' },
      { name: 'Olive oil', quantity: 3, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Wash', description: 'Wash and dry the lettuce and grate the carrot.' },
      { title: 'Combine', description: 'Add sliced red onion, olives and crumbled feta.' },
      { title: 'Finish', description: 'Top with toasted walnuts and dress with olive oil and vinegar.' },
    ],
  },
  {
    author: 'maya',
    title: 'Crispy Tofu Power Bowl',
    type: 'Salad',
    difficulty: 'Intermediate',
    duration: 30,
    diners: 2,
    allergies: ['Soy', 'Eggs'],
    mainImage: img('photo-1546069901-ba9599a7e63c'),
    description:
      'Golden crispy tofu over a bed of greens, sweetcorn, edamame and boiled eggs. High in protein and super filling.',
    ingredients: [
      { name: 'Firm tofu', quantity: 250, unity: 'Grams' },
      { name: 'Eggs', quantity: 2, unity: 'Ounce' },
      { name: 'Sweetcorn', quantity: 100, unity: 'Grams' },
      { name: 'Soy sauce', quantity: 2, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Press the tofu', description: 'Press the tofu for 10 minutes and cut it into cubes.' },
      { title: 'Fry', description: 'Pan-fry the tofu until golden and glaze it with soy sauce.' },
      { title: 'Boil the eggs', description: 'Boil the eggs for 8 minutes, cool and halve them.' },
      { title: 'Serve', description: 'Assemble the bowls with the greens, corn, edamame, eggs and tofu.' },
    ],
  },
  {
    author: 'sofia',
    title: 'Avocado Toast with Fried Egg',
    type: 'Breakfast',
    difficulty: 'Easy',
    duration: 10,
    diners: 1,
    allergies: ['Gluten', 'Eggs'],
    mainImage: img('photo-1525351484163-7529414344d8'),
    description:
      'Crunchy sourdough, creamy smashed avocado and a perfectly runny fried egg with chilli flakes.',
    ingredients: [
      { name: 'Sourdough bread', quantity: 80, unity: 'Grams' },
      { name: 'Avocado', quantity: 100, unity: 'Grams' },
      { name: 'Egg', quantity: 2, unity: 'Ounce' },
    ],
    steps: [
      { title: 'Toast', description: 'Toast the bread until golden.' },
      { title: 'Smash', description: 'Mash the avocado with lemon, salt and pepper and spread it on the toast.' },
      { title: 'Fry the egg', description: 'Fry the egg and place it on top. Sprinkle with chilli flakes.' },
    ],
  },
  {
    author: 'sofia',
    title: 'Fluffy Banana Pancakes',
    type: 'Breakfast',
    difficulty: 'Easy',
    duration: 20,
    diners: 3,
    allergies: ['Gluten', 'Eggs', 'Dairy'],
    mainImage: img('photo-1567620905732-2d1ec7ab7445'),
    description:
      'A tall stack of fluffy pancakes topped with sliced banana and a generous drizzle of maple syrup.',
    ingredients: [
      { name: 'Flour', quantity: 200, unity: 'Grams' },
      { name: 'Milk', quantity: 250, unity: 'Milliliters' },
      { name: 'Egg', quantity: 2, unity: 'Ounce' },
      { name: 'Maple syrup', quantity: 3, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Batter', description: 'Mix the flour, baking powder, milk and eggs until smooth.' },
      { title: 'Cook', description: 'Cook ladlefuls of batter in a hot pan, flipping when bubbles appear.' },
      { title: 'Serve', description: 'Stack the pancakes, add banana slices and pour over the syrup.' },
    ],
  },
  {
    author: 'sofia',
    title: 'Brownie with Ice Cream and Caramel',
    type: 'Dessert',
    difficulty: 'Intermediate',
    duration: 45,
    diners: 6,
    allergies: ['Gluten', 'Eggs', 'Dairy'],
    mainImage: img('photo-1551024506-0bccd828d307'),
    description:
      'Fudgy chocolate brownie served warm with vanilla ice cream and homemade salted caramel sauce.',
    ingredients: [
      { name: 'Dark chocolate', quantity: 200, unity: 'Grams' },
      { name: 'Butter', quantity: 150, unity: 'Grams' },
      { name: 'Sugar', quantity: 180, unity: 'Grams' },
      { name: 'Flour', quantity: 80, unity: 'Grams' },
    ],
    steps: [
      { title: 'Melt', description: 'Melt the chocolate and butter together.' },
      { title: 'Mix', description: 'Whisk in the sugar and eggs, then fold in the flour.' },
      { title: 'Bake', description: 'Bake at 180ºC for 25 minutes and let it cool slightly.' },
      { title: 'Caramel', description: 'Cook the sugar until amber, add cream and a pinch of salt.' },
      { title: 'Serve', description: 'Serve each piece with a scoop of ice cream and caramel on top.' },
    ],
  },
  {
    author: 'kenji',
    title: 'Vegetable Chow Mein',
    type: 'Chinese',
    difficulty: 'Easy',
    duration: 20,
    diners: 2,
    allergies: ['Gluten', 'Soy', 'Sesame'],
    mainImage: img('photo-1585032226651-759b368d7246'),
    description:
      'Stir-fried egg noodles with crunchy vegetables in a savoury soy and sesame sauce. Ready in 20 minutes.',
    ingredients: [
      { name: 'Egg noodles', quantity: 250, unity: 'Grams' },
      { name: 'Cabbage', quantity: 150, unity: 'Grams' },
      { name: 'Soy sauce', quantity: 3, unity: 'Tablespoon' },
      { name: 'Sesame oil', quantity: 1, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Noodles', description: 'Cook the noodles, drain and toss them with a little sesame oil.' },
      { title: 'Stir-fry', description: 'Stir-fry the vegetables over high heat for 3 minutes.' },
      { title: 'Combine', description: 'Add the noodles and sauces and toss until coated.' },
    ],
  },
  {
    author: 'kenji',
    title: 'Salmon Maki Rolls',
    type: 'Japanese',
    difficulty: 'Advanced',
    duration: 60,
    diners: 4,
    allergies: ['Fish', 'Sesame', 'Soy'],
    mainImage: img('photo-1579871494447-9811cf80d66c'),
    description:
      'Homemade sushi rolls with fresh salmon, cream cheese and cucumber. Practice makes perfect!',
    ingredients: [
      { name: 'Sushi rice', quantity: 400, unity: 'Grams' },
      { name: 'Fresh salmon', quantity: 250, unity: 'Grams' },
      { name: 'Rice vinegar', quantity: 4, unity: 'Tablespoon' },
      { name: 'Nori sheets', quantity: 1, unity: 'Ounce' },
    ],
    steps: [
      { title: 'Rice', description: 'Rinse and cook the rice, then season it with rice vinegar, sugar and salt.' },
      { title: 'Prepare the filling', description: 'Cut the salmon and cucumber into long strips.' },
      { title: 'Roll', description: 'Spread rice over the nori, add the filling and roll tightly with a bamboo mat.' },
      { title: 'Slice', description: 'Slice each roll into 8 pieces with a wet sharp knife.' },
    ],
  },
  {
    author: 'kenji',
    title: 'Prawn Pad Thai',
    type: 'Thai',
    difficulty: 'Intermediate',
    duration: 30,
    diners: 2,
    allergies: ['Crustaceans', 'Peanuts', 'Eggs', 'Fish'],
    mainImage: img('photo-1559314809-0d155014e29e'),
    description:
      'Rice noodles stir-fried with prawns, egg, bean sprouts and tamarind sauce, topped with crushed peanuts.',
    ingredients: [
      { name: 'Rice noodles', quantity: 200, unity: 'Grams' },
      { name: 'Prawns', quantity: 200, unity: 'Grams' },
      { name: 'Tamarind paste', quantity: 2, unity: 'Tablespoon' },
      { name: 'Fish sauce', quantity: 2, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Soak', description: 'Soak the noodles in warm water for 15 minutes.' },
      { title: 'Cook the prawns', description: 'Stir-fry the prawns with garlic until pink, then push them aside.' },
      { title: 'Egg and noodles', description: 'Scramble the egg, add the noodles and the sauce and toss well.' },
      { title: 'Finish', description: 'Add bean sprouts and serve with peanuts and lime.' },
    ],
  },
  {
    author: 'lucia',
    title: 'Garlic Prawn Spaghetti',
    type: 'Mediterranean',
    difficulty: 'Easy',
    duration: 25,
    diners: 2,
    allergies: ['Gluten', 'Crustaceans'],
    mainImage: img('photo-1563379926898-05f4575a45d8'),
    description:
      'Spaghetti tossed with garlic prawns, cherry tomatoes, chilli and fresh parsley. Simple and delicious.',
    ingredients: [
      { name: 'Spaghetti', quantity: 200, unity: 'Grams' },
      { name: 'Prawns', quantity: 250, unity: 'Grams' },
      { name: 'Cherry tomatoes', quantity: 150, unity: 'Grams' },
      { name: 'Olive oil', quantity: 3, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Pasta', description: 'Cook the spaghetti in salted water until al dente.' },
      { title: 'Sauce', description: 'Fry garlic and chilli in olive oil, add the prawns and tomatoes.' },
      { title: 'Toss', description: 'Add the pasta with a splash of cooking water and finish with parsley.' },
    ],
  },
  {
    author: 'jake',
    title: 'Smoky BBQ Ribs',
    type: 'American',
    difficulty: 'Advanced',
    duration: 240,
    diners: 4,
    allergies: ['Mustard', 'Celery'],
    mainImage: img('photo-1544025162-d76694265947'),
    description:
      'Fall-off-the-bone pork ribs with a dry rub, slow-cooked for hours and glazed with homemade BBQ sauce.',
    ingredients: [
      { name: 'Pork ribs', quantity: 1.5, unity: 'Kilograms' },
      { name: 'BBQ sauce', quantity: 250, unity: 'Milliliters' },
      { name: 'Brown sugar', quantity: 3, unity: 'Tablespoon' },
      { name: 'Mustard', quantity: 2, unity: 'Tablespoon' },
    ],
    steps: [
      { title: 'Rub', description: 'Coat the ribs with mustard and a rub of paprika, sugar, salt and pepper.' },
      { title: 'Slow cook', description: 'Cook covered at 140ºC for 3 hours.' },
      { title: 'Glaze', description: 'Brush with BBQ sauce and grill for 10 minutes until sticky.' },
    ],
  },
  {
    author: 'jake',
    title: 'Classic Cheeseburger',
    type: 'American',
    difficulty: 'Easy',
    duration: 20,
    diners: 2,
    allergies: ['Gluten', 'Dairy', 'Sesame', 'Mustard'],
    mainImage: img('photo-1568901346375-23c9450c58cd'),
    description:
      'Juicy beef patty with melted cheddar, lettuce, tomato and pickles in a toasted brioche bun.',
    ingredients: [
      { name: 'Ground beef', quantity: 300, unity: 'Grams' },
      { name: 'Cheddar slices', quantity: 2, unity: 'Ounce' },
      { name: 'Brioche buns', quantity: 2, unity: 'Ounce' },
    ],
    steps: [
      { title: 'Shape', description: 'Form two patties and season them generously.' },
      { title: 'Grill', description: 'Cook for 3 minutes per side, adding the cheese at the end.' },
      { title: 'Build', description: 'Toast the buns and assemble with sauce, lettuce, tomato and pickles.' },
    ],
  },
]

// Quién sigue a quién, likes y comentarios
const follows = {
  demo: ['lucia', 'kenji', 'sofia'],
  lucia: ['kenji', 'maya', 'sofia', 'jake'],
  kenji: ['lucia', 'maya', 'jake'],
  maya: ['lucia', 'sofia', 'kenji'],
  jake: ['kenji', 'sofia'],
  sofia: ['lucia', 'maya', 'jake', 'kenji'],
}

const likes = {
  'Rainbow Buddha Bowl': ['lucia', 'sofia', 'kenji', 'demo'],
  'Mediterranean Salad': ['maya', 'sofia'],
  'Crispy Tofu Power Bowl': ['kenji', 'lucia'],
  'Avocado Toast with Fried Egg': ['maya', 'jake', 'lucia', 'kenji'],
  'Fluffy Banana Pancakes': ['jake', 'demo', 'maya'],
  'Brownie with Ice Cream and Caramel': ['jake', 'kenji', 'lucia', 'maya', 'demo'],
  'Vegetable Chow Mein': ['maya', 'sofia'],
  'Salmon Maki Rolls': ['lucia', 'sofia', 'jake', 'demo'],
  'Prawn Pad Thai': ['jake', 'lucia', 'sofia'],
  'Garlic Prawn Spaghetti': ['kenji', 'sofia', 'jake'],
  'Smoky BBQ Ribs': ['kenji', 'sofia'],
  'Classic Cheeseburger': ['kenji', 'demo', 'sofia'],
}

const comments = [
  ['Rainbow Buddha Bowl', 'lucia', 'So colourful! The tahini dressing is a game changer.'],
  ['Brownie with Ice Cream and Caramel', 'jake', 'Made this for my family and it was gone in 5 minutes.'],
  ['Brownie with Ice Cream and Caramel', 'maya', 'Any tips to make a vegan version?'],
  ['Salmon Maki Rolls', 'sofia', 'My rolls fell apart the first time, but the second try was perfect!'],
  ['Prawn Pad Thai', 'lucia', 'Better than my local takeaway. Thanks for sharing!'],
  ['Smoky BBQ Ribs', 'kenji', 'Worth every minute of waiting.'],
  ['Avocado Toast with Fried Egg', 'kenji', 'My go-to breakfast now.'],
  ['Garlic Prawn Spaghetti', 'sofia', 'Simple and delicious, just how I like it.'],
]

const hash = async (password) => {
  const salt = await bcrypt.genSalt(10)
  return { salt, password: await bcrypt.hash(password, salt) }
}

const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.error('Falta MONGO_URI. Ejemplo: $env:MONGO_URI="mongodb+srv://..."; yarn seed')
    process.exit(1)
  }

  await mongoose.connect(process.env.MONGO_URI)
  console.log('Conectado a la base de datos')

  // 1. Usuarios
  const userIds = {}
  for (const { key, ...data } of users) {
    let user = await User.findOne({ email: data.email })
    if (!user) {
      // Los chefs de ejemplo reciben una contraseña aleatoria: solo se puede entrar con la cuenta demo
      const password = key === 'demo' ? DEMO_PASSWORD : crypto.randomBytes(24).toString('hex')
      user = await User.create({ ...data, ...(await hash(password)) })
      console.log(`  + usuario ${data.username}`)
    } else if (key === 'demo') {
      // Asegura que la contraseña demo sea siempre la documentada
      Object.assign(user, await hash(DEMO_PASSWORD))
      await user.save()
    }
    userIds[key] = user._id
  }

  // 2. Recetas
  const postIds = {}
  for (const { author, ...data } of posts) {
    const userId = userIds[author]
    let post = await Post.findOne({ userId, title: data.title })
    if (!post) {
      post = await Post.create({
        ...data,
        userId,
        steps: data.steps.map((step, i) => ({ ...step, order: i + 1 })),
      })
      console.log(`  + receta "${data.title}"`)
    }
    postIds[data.title] = post._id
  }

  // 3. Seguidores
  for (const [key, followed] of Object.entries(follows)) {
    for (const target of followed) {
      await User.updateOne({ _id: userIds[key] }, { $addToSet: { following: userIds[target] } })
      await User.updateOne({ _id: userIds[target] }, { $addToSet: { followers: userIds[key] } })
    }
  }

  // 4. Likes
  for (const [title, likers] of Object.entries(likes)) {
    for (const key of likers) {
      const filter = { postId: postIds[title], userId: userIds[key] }
      await UserPostLike.updateOne(filter, { $setOnInsert: filter }, { upsert: true })
    }
  }

  // 5. Comentarios
  for (const [title, key, comment] of comments) {
    const doc = { postId: postIds[title], userId: userIds[key], comment }
    await UserPostComment.updateOne(doc, { $setOnInsert: doc }, { upsert: true })
  }

  console.log('\nDatos de ejemplo listos.')
  console.log(`Cuenta demo -> email: ${DEMO_EMAIL}  contraseña: ${DEMO_PASSWORD}`)
  await mongoose.disconnect()
}

seed().catch(async (e) => {
  console.error(e)
  await mongoose.disconnect()
  process.exit(1)
})
