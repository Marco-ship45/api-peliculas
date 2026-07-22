const mongoose = require("mongoose");

const peliculaSchema = new mongoose.Schema(
{
    titulo:{
        type:String,
        required:true,
        trim:true
    },
    genero:{
        type:String,
        required:true
    },
    anio:{
        type:Number,
        required:true
    },
    director:{
        type:String,
        required:true
    },
    calificacion:{
        type:Number,
        min:0,
        max:10,
        default:0
    }
},
{
    timestamps:true
});

module.exports = mongoose.model("Pelicula", peliculaSchema);