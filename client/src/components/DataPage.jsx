import { useEffect, useState } from "react"
import EggTable from "../components/EggTable"
import DownloadButton from "../components/Download"
import { getEggEntries } from "../api/eggApi"
import './data.css'

export default function DataPage() {
  const [data, setData] = useState([])

  const load = async () => {
    const res = await getEggEntries()
    setData(res.data)
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className="container">
      <h1>Egg Sales Data 📊</h1>
      <EggTable data={data} />
      <DownloadButton />
    </div>
  )
}
