import express from "express";
import cors from "cors";
import perfumeRoutes from "./routes/perfumeRoutes.js";
import { notFound } from "./middleware/notFound.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    app: "Fumezam Backend",
    version: "1.0.0",
    docs: {
      health: "/api/health",
      perfumes: "/api/perfumes",
      scans: "/api/scans",
      match: "/api/scans/match"
    }
  });
});

app.use("/api", perfumeRoutes);
app.use(notFound);

app.listen(PORT, () => {
  console.log(`Fumezam backend running on http://localhost:${PORT}`);
});
