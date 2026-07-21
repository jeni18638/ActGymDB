const { ObjectId } = require('mongodb');

// CREATE - Crear plan
async function crearPlan(db, plan) {
    const res = await db.collection('planes').insertOne(plan);
    console.log('>>> Plan creado con ID:', res.insertedId);
    return res.insertedId;
}

// READ - Obtener todos los planes
async function obtenerPlanes(db) {
    return await db.collection('planes').find({}).toArray();
}

// READ - Obtener plan por ID
async function obtenerPlanPorId(db, id) {
    return await db.collection('planes').findOne({ _id: new ObjectId(id) });
}

// UPDATE - Actualizar plan
async function actualizarPlan(db, id, datos) {
    const res = await db.collection('planes').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );
    console.log('>>> Plan actualizado:', res.modifiedCount);
    return res;
}

// DELETE - Eliminar plan
async function eliminarPlan(db, id) {
    const res = await db.collection('planes').deleteOne({ _id: new ObjectId(id) });
    console.log('>>> Plan eliminado:', res.deletedCount);
    return res;
}

// CONSULTA SENCILLA - Obtener planes por precio
async function obtenerPlanesPorPrecio(db, precioMax) {
    return await db.collection('planes').find({ precio: { $lte: precioMax } }).toArray();
}

module.exports = {
    crearPlan,
    obtenerPlanes,
    obtenerPlanPorId,
    actualizarPlan,
    eliminarPlan,
    obtenerPlanesPorPrecio
};