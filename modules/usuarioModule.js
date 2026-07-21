const { ObjectId } = require('mongodb');

// CREATE - Crear usuario
async function crearUsuario(db, usuario) {
    const res = await db.collection('usuarios').insertOne(usuario);
    console.log('>>> Usuario creado con ID:', res.insertedId);
    return res.insertedId;
}

// READ - Obtener todos los usuarios
async function obtenerUsuarios(db) {
    return await db.collection('usuarios').find({}).toArray();
}

// READ - Obtener usuario por ID
async function obtenerUsuarioPorId(db, id) {
    return await db.collection('usuarios').findOne({ _id: new ObjectId(id) });
}

// UPDATE - Actualizar usuario
async function actualizarUsuario(db, id, datos) {
    const res = await db.collection('usuarios').updateOne(
        { _id: new ObjectId(id) },
        { $set: datos }
    );
    console.log('>>> Usuario actualizado:', res.modifiedCount);
    return res;
}

// DELETE - Eliminar usuario
async function eliminarUsuario(db, id) {
    const res = await db.collection('usuarios').deleteOne({ _id: new ObjectId(id) });
    console.log('>>> Usuario eliminado:', res.deletedCount);
    return res;
}

// CONSULTA SENCILLA - Obtener usuarios activos
async function obtenerUsuariosActivos(db) {
    return await db.collection('usuarios').find({ activo: true }).toArray();
}

module.exports = {
    crearUsuario,
    obtenerUsuarios,
    obtenerUsuarioPorId,
    actualizarUsuario,
    eliminarUsuario,
    obtenerUsuariosActivos
};