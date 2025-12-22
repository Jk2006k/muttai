import { useEffect } from "react"
import { useNavigate } from "react-router-dom"
import EggForm from "../components/EggForm"
import { checkStatus } from "../api/eggApi"
import "./entry.css"    

export default function EntryPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const check = async () => {
      const { data } = await checkStatus()
      if (data.expired) {
        navigate("/data")
      }
    }
    check()
  }, [])

  return (
    <div className="container">
      <h1>Add Egg Entry 🥚</h1>
      <EggForm />
    </div>
  )
}
