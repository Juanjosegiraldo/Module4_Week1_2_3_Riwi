// DELIVERABLE: Content and User Management in MongoDB - StreamHub
//  Author: Juan Jose Giraldo
//
//  Instructions: 
//  1. Open MongoDB Compass.
//  2. Connect to your database.
//  3. Open the "Mongosh" tab (at the bottom).
//  4. Copy and paste these code blocks step-by-step to see the results.


// --- DATABASE SELECTION ---
db = db.getSiblingDB("streamhub_db");


// TASK 1 & 2: Domain Design & Data Insertion

// Drop existing collections to start fresh
db.usuarios.drop();
db.contenido.drop();
db.valoraciones.drop();

// Inserting Users (Variety of cases)
db.usuarios.insertMany([
    {
        nombre: "Juan Perez",
        email: "juan@mail.com",
        edad: 28,
        tipo_suscripcion: "Premium",
        historial: ["Inception", "Interstellar"],
        fecha_registro: new Date("2023-01-15")
    },
    {
        nombre: "Maria Garcia",
        email: "maria@mail.com",
        edad: 22,
        tipo_suscripcion: "Basic",
        historial: ["Friends", "Breaking Bad", "The Crown", "Dark", "Elite", "You"],
        fecha_registro: new Date("2023-05-20")
    },
    {
        nombre: "Carlos Ruiz",
        email: "carlos@mail.com",
        edad: 35,
        tipo_suscripcion: "Premium",
        historial: ["Inception"],
        fecha_registro: new Date("2024-02-10")
    }
]);

// Inserting Audiovisual Content (Movies and Series)
db.contenido.insertMany([
    {
        titulo: "Inception",
        tipo: "pelicula",
        genero: "Ciencia Ficción",
        duracion: 148,
        estreno: 2010,
        elenco: ["Leonardo DiCaprio", "Joseph Gordon-Levitt"]
    },
    {
        titulo: "Interstellar",
        tipo: "pelicula",
        genero: "Ciencia Ficción",
        duracion: 169,
        estreno: 2014,
        elenco: ["Matthew McConaughey", "Anne Hathaway"]
    },
    {
        titulo: "Toy Story",
        tipo: "pelicula",
        genero: "Animación",
        duracion: 81,
        estreno: 1995,
        elenco: ["Tom Hanks", "Tim Allen"]
    },
    {
        titulo: "Dark",
        tipo: "serie",
        genero: "Misterio",
        temporadas: 3,
        estreno: 2017
    }
]);

// Single Insertion for Ratings (Meeting the insertOne requirement)
db.valoraciones.insertOne({
    usuario_email: "juan@mail.com",
    contenido_titulo: "Inception",
    puntuacion: 5,
    comentario: "Masterpiece!",
    fecha: new Date()
});

// TASK 3: Queries (Reading) with Operators

console.log("Movies with duration > 120 min ($gt)");
db.contenido.find({
    tipo: "pelicula",
    duracion: { $gt: 120 }
});

console.log("Users who have watched > 5 contents ($exists)");
db.usuarios.find({
    "historial.5": { $exists: true }
});

console.log("Sci-Fi or Mystery content ($in and $or)");
db.contenido.find({
    $or: [
        { genero: { $in: ["Ciencia Ficción", "Misterio"] } },
        { estreno: { $lt: 2000 } }
    ]
});

console.log("--- Regex Search (titles starting with 'In') ---");
db.contenido.find({ titulo: { $regex: /^In/, $options: 'i' } });

// TASK 4: Updates and Deletions

// Update Maria's subscription to Premium (updateOne)
db.usuarios.updateOne(
    { email: "maria@mail.com" },
    { $set: { tipo_suscripcion: "Premium" } }
);

// Add a tag to all Sci-Fi movies (updateMany)
db.contenido.updateMany(
    { genero: "Ciencia Ficción" },
    { $push: { etiquetas: "Recommended" } }
);

// Delete a document (deleteOne)
db.contenido.deleteOne({ titulo: "Toy Story" });

// TASK 5: Performance Indexes

// Create index on 'genero' to speed up category-based searches
db.contenido.createIndex({ genero: 1 });

// Create unique index on 'email' to prevent duplicate users
db.usuarios.createIndex({ email: 1 }, { unique: true });

// Verify existing indexes
db.contenido.getIndexes();

// Justification:
// The index on 'genero' improves performance for category reports.
// The index on 'email' ensures user data integrity and speeds up login lookups.

// AGGREGATIONS: Metrics and Reports

console.log("Pipeline 1: Average duration by genre");
db.contenido.aggregate([
    { $match: { tipo: "pelicula" } },
    { $group: { _id: "$genero", average_duration: { $avg: "$duracion" } } },
    { $sort: { average_duration: -1 } }
]);

console.log("Pipeline 2: Cast breakdown per movie ($unwind + $project)");
db.contenido.aggregate([
    { $match: { elenco: { $exists: true } } },
    { $unwind: "$elenco" },
    { $project: { _id: 0, title: "$titulo", actor: "$elenco", release_year: "$estreno" } }
]);
