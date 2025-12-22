import axios from 'axios';

const API =axios.create({
    baseURL: 'http://localhost:5000/api/eggs'
})

export const addEggEntry= data => API.post("/", data)

export const getEggEntries=()=> API.get("/")

export const checkStatus = ()=> API.get("/status")

export const downloadAndDelete = () =>
  API.get("/download-delete", {
    responseType: "blob"
  })