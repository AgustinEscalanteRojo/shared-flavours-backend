# Shared Flavours · Backend (REST API)

REST API for **Shared Flavours**, a social network for sharing recipes. It handles users, authentication, recipes, likes, favourites, comments and followers.

🔗 **Live demo:** https://shared-flavours.vercel.app
📖 **API docs (Swagger):** https://shared-flavours-api.onrender.com/api-doc
🎨 **Frontend repo:** [shared-flavours-frontend](https://github.com/AgustinEscalanteRojo/shared-flavours-frontend)

> The API runs on Render's free plan. If it has been idle, the first request can take about 1 minute to wake it up.

## Tech stack

| | |
|---|---|
| Runtime | Node.js 20 + Express (ES modules) |
| Database | MongoDB + Mongoose (MongoDB Atlas in production) |
| Auth | JSON Web Tokens + bcrypt password hashing |
| Docs | Swagger (swagger-jsdoc + swagger-ui-express) |
| Deployment | Render |

## Endpoints

All routes except `/auth/login` and `/auth/signup` require the header `Authorization: Bearer <token>`.

| Method | Route | Description |
|---|---|---|
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Log in and get a token |
| GET | `/users` | List users (ranked for "Top Chefs") |
| GET / PUT | `/users/me` | Get or update the current user |
| GET / DELETE | `/users/:id` | Get or delete a user |
| POST | `/users/:id/follow` | Follow / unfollow a user |
| GET | `/users/:id/followers` · `/users/:id/following` | Followers and following |
| GET / POST | `/posts` | List recipes (filters: type, difficulty, allergies) / create a recipe |
| GET / PUT / DELETE | `/posts/:id` | Get, update or delete a recipe |
| POST | `/posts/:id/likes` · `/posts/:id/favs` | Toggle like / favourite |
| POST | `/posts/:id/share` | Share a recipe to your wall |
| GET | `/posts/comentarios/:postId` | Get the comments of a recipe |
| POST | `/posts/comentarios` | Add a comment |
| DELETE | `/posts/comments/:commentId` | Delete your comment |
| POST | `/posts/:postId/comments/:commentId/reply` | Reply to a comment |

Full interactive documentation is available at `/api-doc`.

## Project structure

```
index.js            # Express app, middlewares and Swagger
src/
├── router/         # Routes (auth, posts, users) with Swagger annotations
├── controllers/    # Business logic
├── models/         # Mongoose schemas (User, Post, Like, Comment)
├── middleware/     # JWT authentication
└── services/       # Database connection
scripts/seed.js     # Demo data (users, recipes, likes, comments)
```

## Run it locally

You need **Node.js 20**, [Yarn](https://yarnpkg.com) and MongoDB (local, Docker or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

```bash
yarn install
cp .env.example .env   # then fill in the values
yarn dev
```

Start a local MongoDB with Docker (optional):

```bash
docker-compose up -d
```

Load demo data (demo account `demo@sharedflavours.demo` / `Demo1234!` and 12 recipes). It can be run several times without duplicating data:

```bash
yarn seed
```

### Environment variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default `8080`) |
| `MONGO_URI` | MongoDB connection string (default `mongodb://localhost:27017/food`) |
| `TOKEN_SECRET` | Secret used to sign the JWT tokens |
| `CORS_ORIGIN` | Allowed frontend URL(s), comma-separated (default: all) |
| `API_URL` | Public URL of the API, shown in Swagger |

## Team

Final project of the **Full Stack Web Development Bootcamp at The Bridge** (2023), built by a team of developers using Git Flow and pull requests:

Reyeslim · Sergio Domínguez · DainNedum · Nihad Mouden · mustakadem · Mario Falcon · Agustín Escalante

**Deployment and maintenance (2026) by Agustín Escalante:** environment-based configuration, deployment to Render with MongoDB Atlas, JWT signature verification and login password check fixes, CORS configuration and the demo data seed script.
