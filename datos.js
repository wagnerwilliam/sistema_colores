import dotenv from "dotenv";
dotenv.config();
// ------------------------------
import { MongoClient, ObjectId } from "mongodb";


function connect() {
    return MongoClient.connect(process.env.MONGO_URL)
}

export function leerColores() {
    return new Promise((ok, ko) => {
        let connection = null;
        connect()
            .then(connectMongo => {
                connection = connectMongo;
                let collection = connection.db("colores").collection("colores");
                return collection.find({}).toArray();
            })
            .then(colores => ok(colores))
            .catch(error => ko({ error: "Error en bbdd" }))
            .finally(() => {
                if (connection) {
                    connection.close();
                }
            });

    });
}

export function crearColor(objColor) {
    return new Promise((ok, ko) => {
        let connection = null;
        connect()
            .then(connectMongo => {
                connection = connectMongo;
                let collection = connection.db("colores").collection("colores");
                return collection.insertOne(objColor);
            })
            .then(resultado => ok(resultado.insertedId))
            .catch(error => ko({ error: "Error en bbdd" }))
            .finally(() => {
                if (connection) {
                    connection.close();
                }
            });

    });
}

// crear funcion boorrar color recibe id | al cumplir la promesa --> 0 | 1

export function borrarColor(id) {
    return new Promise((ok, ko) => {
        let connection;
        connect()
            .then(connectMongoo => {
                connection = connectMongoo;
                let collection = connection.db("colores").collection("colores");
                return collection.deleteOne({ _id: new ObjectId(id) })
            })
            .then(response => ok(response.deletedCount))
            .catch(error => ko({ error: "Error en bbdd" })
            )
            .finally(() => {
                if (connection) {
                    connection.close();
                }
            });
    });
}


// actualizar color recibe y data y obj a actualizar retorna --> { matchedCount, modifiedCount }


export function actualizarColor(id, objData) {
    return new Promise((ok, ko) => {
        let connection;
        connect()
            .then(connectMongoo => {
                connection = connectMongoo;
                let collection = connection.db("colores").collection("colores");
                return collection.updateOne({ _id: new ObjectId(id) }, { $set: objData })
            })
            .then(response => ok(
                { 
                    "matchedCount": response.matchedCount, 
                    "modifiedCount": response.modifiedCount 
                }
            ))
            .catch(error => ko({ error: "Error en bbdd" })
            )
            .finally(() => {
                if (connection) {
                    connection.close();
                }
            });
    });
}
