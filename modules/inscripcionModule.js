const { ObjectId } = require('mongodb');

// CREATE - Crear inscripción
async function crearInscripcion(db, inscripcion) {
    const res = await db.collection('inscripciones').insertOne(inscripcion);
    console.log('>>> Inscripción creada con ID:', res.insertedId);
    return res.insertedId;
}

// READ - Obtener todas las inscripciones
async function obtenerInscripciones(db) {
    return await db.collection('inscripciones').find({}).toArray();
}

// READ - Obtener inscripción por ID
async function obtenerInscripcionPorId(db, id) {
    return await db.collection('inscripciones').findOne({ _id: new ObjectId(id) });
}

// UPDATE - Actualizar inscripción
async function actualizarInscripcion(db, id, datos) {
    const res = await db.collection('inscripciones').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );
    console.log('>>> Inscripción actualizada:', res.modifiedCount);
    return res;
}

// DELETE - Eliminar inscripción
async function eliminarInscripcion(db, id) {
    const res = await db.collection('inscripciones').deleteOne({ _id: new ObjectId(id) });
    console.log('>>> Inscripción eliminada:', res.deletedCount);
    return res;
}

// CONSULTA SENCILLA - Obtener inscripciones por estado
async function obtenerInscripcionesPorEstado(db, estado) {
    return await db.collection('inscripciones').find({ estado: estado }).toArray();
}

module.exports = {
    crearInscripcion,
    obtenerInscripciones,
    obtenerInscripcionPorId,
    actualizarInscripcion,
    eliminarInscripcion,
    obtenerInscripcionesPorEstado
};