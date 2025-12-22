import { useState } from "react";
import {addEggEntry} from "../api/EggApi";
import "./form.css"

export default function EggForm({result}){
    const [form,setform]=useState({
        name:"",
        numberofeggs:"",
        date:""
    })

    const submit =async(e)=>{
        e.preventDefault();
        
        await addEggEntry(form);
        setform({name:"",numberofeggs:"",date:""})
        refresh();
    }

    return(
        <form onSubmit={submit}>
            <input
                placeholder="Name"
                value={form.name}
                onChange={e => setform({ ...form, name: e.target.value })}
                required
            />
            <input
                type="number"
                placeholder="Number of Eggs"
                value={form.numberOfEggs}
                onChange={e => setform({ ...form, numberOfEggs: e.target.value })}
                required
            />
            <input
                type="date"
                value={form.date}
                onChange={e => setform({ ...form, date: e.target.value })}
                required
            />
            <button>Add Entry</button>
        </form>
    )
}