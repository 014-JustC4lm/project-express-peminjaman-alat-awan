import express from "express";

const app = express();
app.use(express.json());

let items = [
    {id: 1, name: "Lampu Godox SL60W", available: true},
    {id: 2, name: "Kamera Sony A6400", available: false},
    {id: 3, name: "Handy Recorder Zoom H6", available: true}
]

app.get("/items", (req, res) => {
    res.json(items);
});


app.post ("/items", (req, res) => {
    const { name, available } = req.body;

    const newItem = {
        id: items.length + 1,
        name: name,
        available: available
    };
    items.push (newItem);
    res.status(201).json(newItem);
});


app.delete("/items/:id", (req, res) => {
    const { id } = req.params;

    items = items.filter(item => item.id !== parseInt(id));

    res.status(200).json({ message: "Item berhasil dihapus" });
});




app.get("/", (req, res)=> {
    res.send("selamat datang di sistem peminjaman alat!");
});

app.listen(5500, () => console.log("Server running on http://localhost:5500"));