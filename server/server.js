require("dotenv").config()
const express = require("express")
const connectDB = require("./config/db")
const eggRoutes = require("./routes/eggRotes")
const PORT = process.env.PORT || 3000;

const app = express()

connectDB()
app.use(express.json())
app.use("/api/eggs", eggRoutes)

app.get("/", (req, res) => {
    res.send("Muttai server running")
})

app.listen(PORT, () =>
  console.log(`Server running on ${PORT}`)
)
