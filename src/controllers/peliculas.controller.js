const Pelicula = require("../models/Pelicula");

// GET
const obtenerPeliculas = async(req,res)=>{
    try{
        const peliculas = await Pelicula.find();

        res.json({
            ok:true,
            data:peliculas
        });

    }catch(error){
        res.status(500).json({
            ok:false,
            mensaje:"Error al obtener películas"
        });
    }
};

// GET ID
const obtenerPeliculaPorId = async(req,res)=>{

    try{

        const pelicula = await Pelicula.findById(req.params.id);

        if(!pelicula){
            return res.status(404).json({
                ok:false,
                mensaje:"Película no encontrada"
            });
        }

        res.json({
            ok:true,
            data:pelicula
        });

    }catch(error){

        res.status(500).json({
            ok:false,
            mensaje:"Error al obtener la película"
        });

    }

};

// POST

const crearPelicula = async(req,res)=>{

    try{

        const pelicula = new Pelicula(req.body);

        await pelicula.save();

        res.status(201).json({
            ok:true,
            data:pelicula
        });

    }catch(error){

        res.status(400).json({
            ok:false,
            mensaje:error.message
        });

    }

};

// PUT

const actualizarPelicula = async(req,res)=>{

    try{

        const pelicula = await Pelicula.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true,
                runValidators:true
            }
        );

        if(!pelicula){

            return res.status(404).json({
                ok:false,
                mensaje:"Película no encontrada"
            });

        }

        res.json({
            ok:true,
            data:pelicula
        });

    }catch(error){

        res.status(400).json({
            ok:false,
            mensaje:error.message
        });

    }

};

// DELETE

const eliminarPelicula = async(req,res)=>{

    try{

        const pelicula = await Pelicula.findByIdAndDelete(req.params.id);

        if(!pelicula){

            return res.status(404).json({
                ok:false,
                mensaje:"Película no encontrada"
            });

        }

        res.json({
            ok:true,
            data:pelicula
        });

    }catch(error){

        res.status(500).json({
            ok:false,
            mensaje:"Error al eliminar"
        });

    }

};

module.exports={
    obtenerPeliculas,
    obtenerPeliculaPorId,
    crearPelicula,
    actualizarPelicula,
    eliminarPelicula
};