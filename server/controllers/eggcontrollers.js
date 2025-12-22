const EggEntry = require("../models/EggEntry")
const Meta = require("../models/Meta")
const exportExcel = require("../utils/exportExcel")

const addEntry = async (req, res) => {
  const { name, numberOfEggs, date } = req.body

  const meta = await Meta.findOne()
  if (meta) {
    const daysPassed =
      (Date.now() - meta.firstEntryDate.getTime()) /
      (1000 * 60 * 60 * 24)

    if (daysPassed >= 30) {
      return res.status(403).json({
        message: "Cycle expired. Download and delete data first."
      })
    }
  } else {
    await Meta.create({ firstEntryDate: new Date() })
  }

  const entry = await EggEntry.create({
    name,
    numberOfEggs,
    date
  })

  res.status(201).json(entry)
}


const getEntries = async (req, res) => {
  const entries = await EggEntry.find()

  const formatted = entries.map(e => ({
    name: e.name,
    numberOfEggs: e.numberOfEggs,
    price: e.numberOfEggs * 10,
    date: e.date
  }))

  res.json(formatted)
}

const checkCycleStatus = async (req, res) => {
  const meta = await Meta.findOne()
  if (!meta) return res.json({ expired: false })

  const daysPassed =
    (Date.now() - meta.firstEntryDate.getTime()) /
    (1000*60*60*24)
  res.json({ expired: daysPassed >= 30 })
}

const downloadAndDelete = async (req, res) => {
  const entries = await EggEntry.find()

  if (entries.length === 0) {
    return res.status(400).json({ message: "No data to download" })
  }

  const data = entries.map(e => ({
    name: e.name,
    numberOfEggs: e.numberOfEggs,
    price: e.numberOfEggs * 10,
    date: e.date.toISOString().split("T")[0]
  }))

  const filePath = await exportExcel(data)

  await EggEntry.deleteMany()
  await Meta.deleteMany()

  res.download(filePath)
}


module.exports = {addEntry,getEntries,checkCycleStatus,downloadAndDelete};