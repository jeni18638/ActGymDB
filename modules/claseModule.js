const { ObjectId } = require('mongodb');

// CREATE - Crear clase
async function crearClase(db, clase) {
    const res = await db.collection('clases').insertOne(clase);
    console.log('>>> Clase creada con ID:', res.insertedId);
    return res.insertedId;
}

// READ - Obtener todas las clases
async function obtenerClases(db) {
    return await db.collection('clases').find({}).toArray();
}

// READ - Obtener clase por ID
async function obtenerClasePorId(db, id) {
    return await db.collection('clases').findOne({ _id: new ObjectId(id) });
}

// UPDATE - Actualizar clase
async function actualizarClase(db, id, datos) {
    const res = await db.collection('clases').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );
    console.log('>>> Clase actualizada:', res.modifiedCount);
    return res;
}

// DELETE - Eliminar clase
async function eliminarClase(db, id) {
    const res = await db.collection('clases').deleteOne({ _id: new ObjectId(id) });
    console.log('>>> Clase eliminada:', res.deletedCount);
    return res;
}

// CONSULTA SENCILLA - Obtener clases con capacidad disponible
async function obtenerClasesDisponibles(db, capacidadMin) {
    return await db.collection('clases').find({ capacidad: { $gt: capacidadMin } }).toArray();
}

module.exports = {
    crearClase,
    obtenerClases,
    obtenerClasePorId,
    actualizarClase,
    eliminarClase,
    obtenerClasesDisponibles
};