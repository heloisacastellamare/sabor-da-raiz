const express = require("express")
const multer = require("multer")
const path = require("path")
const db = require("./db")

const app = express()
app.use (express.json())
app.use (express.urlencoded({ extended: true}))
app.use ("/uploads", express.static("uploads"))
app.use(express.static("public"));

//configurando multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => cb(null, "uploads/"),
    filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
})
const upload = multer({ storage })

//rota para salvar receita
app.post("/addRecipe", upload.single("recipeImage"), (req, res) => {
    const { recipeName, ingredients, prepTime, modo_preparo } = req.body
    const imagem_url = req.file ? "/uploads/" + req.file.filename : null

    const stmt = db.prepare(`INSERT INTO receitas (nome, ingredientes, modo_preparo, tempo_preparo, imagem_url)
              VALUES (?, ?, ?, ?, ?)`)
    const result = stmt.run(recipeName, ingredients, prepTime, modo_preparo, imagem_url);

    // Retorna a receita recém adicionada
    const receita = db.prepare("SELECT * FROM receitas WHERE id = ?").get(result.lastInsertRowid);
    res.json(receita);
})


//rota listar receitas
app.get("/api/receitas", (req, res) => {
    try {
        const rows = db.prepare("SELECT * FROM receitas").all();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
})

// Rota para servir index.html (deve estar por último)
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`))