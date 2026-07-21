const { MongoClient } = require('mongodb');

const url = 'mongodb://localhost:27017';
const dbName = 'Gym';

const client = new MongoClient(url);

async function connectDB() {
    try {
        await client.connect();
        console.log('>>> Conexión exitosa a MongoDB desde Node.js');
        return client.db(dbName);
    } catch (error) {
        console.error('>>> Error de conexión:', error);
        process.exit(1);
    }
}

module.exports = { connectDB, client };

module.exports = { connectDB, client };