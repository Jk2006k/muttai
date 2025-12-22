import { Routes, Route, Navigate } from "react-router-dom"
import EntryPage from "./components/EntryPage"
import DataPage from "./components/DataPage"

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<EntryPage />} />
      <Route path="/data" element={<DataPage />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
