require("dotenv").config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const eggRoutes = require("./routes/eggRotes")

const app = express()

connectDB()

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST"],
  credentials: true
}))

app.use(express.json())
app.use("/api/eggs", eggRoutes)

app.listen(process.env.PORT, () =>
  console.log(`Server running on ${process.env.PORT}`)
)
