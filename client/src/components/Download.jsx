import './download.css'
export default function DownloadButton() {
  const handleDownload = () => {
    const ok = window.confirm(
      "Download Excel and delete all data?"
    )
    if (!ok) return

    window.open(
      "http://localhost:5000/api/eggs/download-delete",
      "_self"
    )
  }

  return (
    <button type="button" onClick={handleDownload}>
      Download & Delete
    </button>
  )
}
