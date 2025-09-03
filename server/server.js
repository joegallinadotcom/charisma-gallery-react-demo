const express = require("express");
const path = require("path");
const cors = require("cors");
const { ApolloServer } = require("apollo-server-express");
const { authMiddleware } = require("./utils/auth");
const { typeDefs, resolvers } = require("./schemas");
const db = require("./config/connection");
const galleryRoutes = require("./routes/gallery");
const authRoutes = require("./routes/auth");

const PORT = process.env.PORT || 3001;
const server = new ApolloServer({
  typeDefs,
  resolvers,
  context: ({ req }) => authMiddleware({ req }),
});

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(
  cors({
    origin: "http://joegallina.com",
    credentials: true,
  })
);

app.use("/portfolio/charisma-react", galleryRoutes);
app.use("/", authRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/build")));
}

app.use(
  "/portfolio/charisma-react/gallery",
  express.static(path.join(__dirname, "../gallery"))
);

app.get("/ping", (req, res) => {
  res.send("pong");
});

app.use((req, res, next) => {
  if (req.method === "GET") {
    res.sendFile(path.join(__dirname, "../client/build/index.html"));
  } else {
    next();
  }
});

const startApolloServer = async (typeDefs, resolvers) => {
  await server.start();

  server.applyMiddleware({ app });

  db.once("open", () => {
    app.listen(PORT, () => {
      console.log(`API's running on port ${PORT}`);
      console.log(`GraphQL @ http://127.0.0.1:${PORT}${server.graphqlPath}`);
    });
  });
};

startApolloServer(typeDefs, resolvers);
