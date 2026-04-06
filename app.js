const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const pageRoutes = require("./routes/pageRoutes");
const authRoutes = require("./routes/authRoutes");
const themeRoutes = require("./routes/themeRoutes");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.use(express.static(path.join(__dirname, "public")));

app.get("/favicon.ico", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "favicon.ico"));
});

app.set("view engine", "pug");
app.set("views", path.join(__dirname, "views", "pug"));

app.use("/", pageRoutes);
app.use("/auth", authRoutes);
app.use("/theme", themeRoutes);

app.get("/ejs-home", (req, res) => {
  res.render(path.join(__dirname, "views", "ejs", "home.ejs"), {
    title: "EJS Home",
    theme: req.cookies.theme || "light",
  });
});

app.get("/ejs-login", (req, res) => {
  res.render(path.join(__dirname, "views", "ejs", "login.ejs"), {
    title: "EJS Login",
  });
});

app.get("/ejs-register", (req, res) => {
  res.render(path.join(__dirname, "views", "ejs", "register.ejs"), {
    title: "EJS Register",
  });
});

app.use((req, res) => {
  res.status(404).send("404 - Сторінку не знайдено");
});

app.listen(PORT, () => {
  console.log(`🚀 Server started on http://localhost:${PORT}`);
});
