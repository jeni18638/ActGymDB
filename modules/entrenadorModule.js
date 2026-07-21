const { ObjectId } = require('mongodb');

// CREATE - Crear entrenador
async function crearEntrenador(db, entrenador) {
    const res = await db.collection('entrenadores').insertOne(entrenador);
    console.log('>>> Entrenador creado con ID:', res.insertedId);
    return res.insertedId;
}

// READ - Obtener todos los entrenadores
async function obtenerEntrenadores(db) {
    return await db.collection('entrenadores').find({}).toArray();
}

// READ - Obtener entrenador por ID
async function obtenerEntrenadorPorId(db, id) {
    return await db.collection('entrenadores').findOne({ _id: new ObjectId(id) });
}

// UPDATE - Actualizar entrenador
async function actualizarEntrenador(db, id, datos) {
    const res = await db.collection('entrenadores').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );
    console.log('>>> Entrenador actualizado:', res.modifiedCount);
    return res;
}

// DELETE - Eliminar entrenador
async function eliminarEntrenador(db, id) {
    const res = await db.collection('entrenadores').deleteOne({ _id: new ObjectId(id) });
    console.log('>>> Entrenador eliminado:', res.deletedCount);
    return res;
}

// CONSULTA SENCILLA - Obtener entrenadores por especialidad
async function obtenerEntrenadoresPorEspecialidad(db, especialidad) {
    return await db.collection('entrenadores').find({ especialidad: especialidad }).toArray();
}

module.exports = {
    crearEntrenador,
    obtenerEntrenadores,
    obtenerEntrenadorPorId,
    actualizarEntrenador,
    eliminarEntrenador,
    obtenerEntrenadoresPorEspecialidad
};