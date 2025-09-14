const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let quotes = [
    "El éxito es la suma de pequeños esfuerzos repetidos día tras día.",
    "No sueñes tu vida, vive tu sueño.",
    "La motivación nos impulsa a comenzar, pero el hábito nos mantiene en movimiento."
];

app.get('/random/quotes', (req, res) => res.json(quotes));
app.get('/random/quotes/random', (req, res) => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    res.json({ quote: quotes[randomIndex] });
});
app.post('/random/quotes', (req, res) => {
    const { quote } = req.body;
    if (!quote) return res.status(400).json({ error: "Debes enviar la frase" });
    quotes.push(quote);
    res.status(201).json({ message: "Frase agregada", quotes });
});

app.listen(port, () => console.log(`Servidor corriendo en http://localhost:${port}`));
