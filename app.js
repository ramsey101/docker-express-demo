const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send("Hello from version 2 of my Docker app!");
});

app.get("/api/info", (req, res) => {
  res.json({
    application: "Docker Express Demo",
    message: "The API is running inside a container",
    port: PORT
  });
});
app.get("/api/students", (req, res) => {
  res.json([
    { id: 1, name: "Awa" },
    { id: 2, name: "Kouadio" },
    { id: 3, name: "Fatou" }
  ]);
});

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});
