import { config } from "dotenv";
config();
import express from "express";
import { engine } from "express-handlebars";
import mydiariesRoute from "./routes/diary.route.js";
import authRoutes from "./routes/auth.route.js";
import profileRoutes from "./routes/profile.route.js";
import path from "path";
import { fileURLToPath } from "url";
import db from "./models/index.js";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime.js";
import session from "express-session";
import connectPgSimple from "connect-pg-simple";
import pool from "./config/db.js";
import csurf from "csurf";
const pgStore = connectPgSimple(session);

dayjs.extend(relativeTime);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// View engine setup with helper
app.engine(
  ".hbs",
  engine({
    extname: ".hbs",
    helpers: {
      fromNow: (date) => dayjs(date).fromNow(),
    },
  })
);
app.set("view engine", ".hbs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
  session({
    store: new pgStore({
      pool,
      tableName: "session",
    }),
    secret: "my secret",
    resave: false,
    saveUninitialized: false,
  })
);
app.use(csurf());
// Routes
app.use("/diary", mydiariesRoute);
app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);


const PORT = process.env.PORT || 8080;

const start = async () => {
  try {
    await db.sequelize.sync({ force: false });
    console.log("✅ Database synchronized successfully");
    app.listen(PORT, (err) => {
      if (err) throw err;
      console.log(`🚀 Server is running on: http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Error starting server:", error);
    process.exit(1);
  }
};

start();
