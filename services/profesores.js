const Profesor = require('../models/profesores');

const listar = async({ skip = 0, limit = 50 })=>{
    const [items, total] = await Promise.all([
    Profesor.find().skip(skip).limit(limit), Profesor.countDocuments() ]);
  return { items, total };
}


const obtenerPorNumPersonal = async(numPersonal) =>{
  return await Profesor.findOne({ numPersonal }).lean();
}

const crear = async(data) =>{
  const est = new Profesor(data);
  return await est.save();
}

const actualizarPorNumPersonal = async(numPersonal, data) =>{
  return await Profesor.findOneAndUpdate({ numPersonal }, { $set: data }, { new: true, runValidators: true });
}


const eliminarPorNumPersonal = async (numPersonal) =>{
  return await Profesor.findOneAndDelete({ numPersonal });
}

module.exports = { listar, obtenerPorNumPersonal, crear, actualizarPorNumPersonal, eliminarPorNumPersonal};