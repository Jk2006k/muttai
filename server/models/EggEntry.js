const mongoose = require('mongoose');


const eggEntrySchema= new mongoose.Schema({
    name:{
        type:String,
        required:true

    },
    numberOfEggs:{
        type:Number,
        required:true
    },
    date:{
        type:Date,
        required:true
    }
})


module.exports = mongoose.model('EggEntry', eggEntrySchema);