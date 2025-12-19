const express = require("express")
const {addEntry,getEntries,checkCycleStatus,downloadAndDelete} = require("../controllers/eggcontrollers")

const router = express.Router()

router.post("/", addEntry)
router.get("/", getEntries)
router.get("/status", checkCycleStatus)
router.get("/download-delete", downloadAndDelete)

module.exports = router
