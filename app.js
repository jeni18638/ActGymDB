const { connectDB } = require('./config/db');
const usuarioModule = require('./modules/usuarioModule');
const planModule = require('./modules/planModule');
const entrenadorModule = require('./modules/entrenadorModule');
const claseModule = require('./modules/claseModule');
const inscripcionModule = require('./modules/inscripcionModule');

async function main() {
    console.log('\n🏋️ SISTEMA DE GIMNASIO - GymDB\n');
    console.log('--- Conectando a la base de datos... ---\n');

    const db = await connectDB();
    console.log('>>> Base de datos GymDB conectada\n');

    // ========================================
    // 🔥 PRUEBAS CRUD COMPLETAS
    // ========================================

    console.log('========================================');
    console.log('📋 1. CREATE - CREAR DATOS');
    console.log('========================================\n');

    // --- CREAR USUARIOS ---
    console.log('=== 👥 Creando usuarios ===\n');
    const usuario1 = {
        nombre: 'Carlos López',
        email: 'carlos@email.com',
        fecha_registro: new Date(),
        activo: true
    };
    const idUsuario1 = await usuarioModule.crearUsuario(db, usuario1);
    console.log(`✅ Usuario creado con ID: ${idUsuario1}\n`);

    const usuario2 = {
        nombre: 'Elena Martínez',
        email: 'elena@email.com',
        fecha_registro: new Date(),
        activo: true
    };
    const idUsuario2 = await usuarioModule.crearUsuario(db, usuario2);
    console.log(`✅ Usuario creado con ID: ${idUsuario2}\n`);

    // --- CREAR PLANES ---
    console.log('=== 📋 Creando planes ===\n');
    const plan1 = {
        nombre_plan: 'Estudiante',
        precio: 25,
        duracion_meses: 1,
        beneficios: ['Acceso sala', 'Horario flexible']
    };
    await planModule.crearPlan(db, plan1);
    console.log('✅ Plan creado: Estudiante\n');

    // --- CREAR ENTRENADORES ---
    console.log('=== 🏋️ Creando entrenadores ===\n');
    const entrenador1 = {
        nombre: 'María Fernández',
        especialidad: 'Pilates',
        turno: 'Mañana',
        sueldo: 1600
    };
    await entrenadorModule.crearEntrenador(db, entrenador1);
    console.log('✅ Entrenador creado: María Fernández\n');

    // --- CREAR CLASES ---
    console.log('=== 📚 Creando clases ===\n');
    const clase1 = {
        nombre_clase: 'Pilates',
        horario: 'Martes 10:00 AM',
        capacidad: 18,
        salon: 'Sala E'
    };
    await claseModule.crearClase(db, clase1);
    console.log('✅ Clase creada: Pilates\n');

    // --- CREAR INSCRIPCIONES ---
    console.log('=== 📝 Creando inscripciones ===\n');
    const inscripcion1 = {
        usuario: 'Carlos López',
        plan: 'Premium',
        fecha_pago: new Date(),
        estado: 'activo'
    };
    await inscripcionModule.crearInscripcion(db, inscripcion1);
    console.log('✅ Inscripción creada para: Carlos López\n');

    // ========================================
    // 📖 2. READ - LEER DATOS (YA LO TIENES)
    // ========================================

    console.log('========================================');
    console.log('📖 2. READ - LEER DATOS');
    console.log('========================================\n');

    // --- LEER USUARIOS ---
    console.log('=== 👥 USUARIOS ===\n');
    const usuarios = await usuarioModule.obtenerUsuarios(db);
    usuarios.forEach((u, i) => {
        console.log(`  ${i + 1}. ${u.nombre} - ${u.email} (${u.activo ? '✅ Activo' : '❌ Inactivo'})`);
    });
    console.log(`\n📌 Total: ${usuarios.length} usuarios\n`);

    // --- LEER PLANES ---
    console.log('=== 📋 PLANES ===\n');
    const planes = await planModule.obtenerPlanes(db);
    planes.forEach((p, i) => {
        console.log(`  ${i + 1}. ${p.nombre_plan} - $${p.precio}`);
    });
    console.log(`\n📌 Total: ${planes.length} planes\n`);

    // ========================================
    // ✏️ 3. UPDATE - ACTUALIZAR DATOS
    // ========================================

    console.log('========================================');
    console.log('✏️ 3. UPDATE - ACTUALIZAR DATOS');
    console.log('========================================\n');

    // --- ACTUALIZAR USUARIO ---
    console.log('=== 👤 Actualizando usuario ===\n');
    await usuarioModule.actualizarUsuario(db, idUsuario1, {
        nombre: 'Carlos López Actualizado',
        activo: false
    });
    console.log(`✅ Usuario actualizado: Carlos López → Carlos López Actualizado\n`);

    // --- ACTUALIZAR PLAN ---
    console.log('=== 📋 Actualizando plan ===\n');
    const planesList = await planModule.obtenerPlanes(db);
    if (planesList.length > 0) {
        await planModule.actualizarPlan(db, planesList[0]._id, {
            precio: 35
        });
        console.log(`✅ Plan actualizado: ${planesList[0].nombre_plan} - Precio: $35\n`);
    }

    // ========================================
    // 🗑️ 4. DELETE - ELIMINAR DATOS
    // ========================================

    console.log('========================================');
    console.log('🗑️ 4. DELETE - ELIMINAR DATOS');
    console.log('========================================\n');

    // --- ELIMINAR USUARIO ---
    console.log('=== 👤 Eliminando usuario ===\n');
    await usuarioModule.eliminarUsuario(db, idUsuario2);
    console.log(`✅ Usuario eliminado: Elena Martínez\n`);

    // --- ELIMINAR PLAN ---
    console.log('=== 📋 Eliminando plan ===\n');
    const planesList2 = await planModule.obtenerPlanes(db);
    if (planesList2.length > 0) {
        await planModule.eliminarPlan(db, planesList2[0]._id);
        console.log(`✅ Plan eliminado: ${planesList2[0].nombre_plan}\n`);
    }

    // ========================================
    // 📊 CONSULTAS ESPECÍFICAS
    // ========================================

    console.log('========================================');
    console.log('🔍 CONSULTAS ESPECÍFICAS');
    console.log('========================================\n');

    // --- USUARIOS ACTIVOS ---
    console.log('=== ✅ USUARIOS ACTIVOS ===\n');
    const activos = await usuarioModule.obtenerUsuariosActivos(db);
    activos.forEach((u, i) => {
        console.log(`  ${i + 1}. ${u.nombre} - ${u.email}`);
    });
    console.log(`\n📌 Total: ${activos.length} usuarios activos\n`);

    // --- PLANES DE HASTA $50 ---
    console.log('=== 💰 PLANES DE HASTA $50 ===\n');
    const planesBaratos = await planModule.obtenerPlanesPorPrecio(db, 50);
    planesBaratos.forEach((p, i) => {
        console.log(`  ${i + 1}. ${p.nombre_plan} - $${p.precio}`);
    });
    console.log(`\n📌 Total: ${planesBaratos.length} planes\n`);

    // --- ENTRENADORES DE CARDIO ---
    console.log('=== ❤️ ENTRENADORES DE CARDIO ===\n');
    const entrenadoresCardio = await entrenadorModule.obtenerEntrenadoresPorEspecialidad(db, 'Cardio');
    entrenadoresCardio.forEach((e, i) => {
        console.log(`  ${i + 1}. ${e.nombre} - ${e.especialidad}`);
    });
    console.log(`\n📌 Total: ${entrenadoresCardio.length} entrenadores\n`);

    // --- INSCRIPCIONES ACTIVAS ---
    console.log('=== 🟢 INSCRIPCIONES ACTIVAS ===\n');
    const inscripcionesActivas = await inscripcionModule.obtenerInscripcionesPorEstado(db, 'activo');
    inscripcionesActivas.forEach((ins, i) => {
        console.log(`  ${i + 1}. ${ins.usuario} - ${ins.plan}`);
    });
    console.log(`\n📌 Total: ${inscripcionesActivas.length} inscripciones activas\n`);

    console.log('========================================');
    console.log('✅ CRUD COMPLETADO EXITOSAMENTE');
    console.log('========================================\n');
    console.log('📊 Resumen de lo que hizo el CRUD:');
    console.log('  ✅ CREATE: Creó 2 usuarios, 1 plan, 1 entrenador, 1 clase, 1 inscripción');
    console.log('  ✅ READ:   Leyó todos los usuarios y planes');
    console.log('  ✅ UPDATE: Actualizó 1 usuario y 1 plan');
    console.log('  ✅ DELETE: Eliminó 1 usuario y 1 plan');
    console.log('\n>>> Presiona Ctrl+C para cerrar la conexión\n');
}

main().catch(console.error);