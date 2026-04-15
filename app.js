// importation du module express
/* Dans package.json, il est nécessaire de faire passer "type": "commonjs" à
 "type": "module" pour pouvoir utiliser les imports ES6 dans Node.js*/
import express from "express";
// création de l'application express
const app = express();
// définition du port d'écoute
const PORT = 3000;
// tableau pour stocker les tâches
const tasks = [];
// middleware pour parser le corps des requêtes en JSON
app.use(express.json());
// middleware pour logger les requêtes
app.use((req, res, next) => {
    console.log(`[${req.method}] ${req.url}`);
    next();
});
// route pour récupérer toutes les tâches
app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});
// route pour créer une nouvelle tâche
app.post("/tasks", (req, res) => {
    // validation de la présence de la propriété 'title' dans le corps de la requête
    const {title} = req.body;
    if(!title) {
        return res.status(400).json({error: "La propiété 'title' est requise."});
    }
    // création de la nouvelle tâche et ajout au tableau
    const newTask = {id: tasks.length + 1, title};
    tasks.push(newTask);
    res.status(201).json(newTask);
});
// démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`); 
});
//Troisième test de texte
// Premier test de texte
// Deuxième test de texte
// Quatrième test de texte cette fois sur la branche fix/branch1_test
// Cinquième test de texte cette fois sur la branche fix/branch1_test
