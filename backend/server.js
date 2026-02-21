const app = require("./src/app");
const authRoutes = require("./routers/authRoutes");
app.use("/api/auth", authRoutes);
app.listen(3000, () => console.log("Server running on port 3000"));
