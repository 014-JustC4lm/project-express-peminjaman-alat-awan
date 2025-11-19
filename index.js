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

app.put("/items/:id/modify", (req, res) => {
    const { id } = req.params;
    const { name, available } = req.body;

    const item = items.find(item => item.id == id);
    if (item) {
        item.name = name;
        item.available = available;
        res.json(item);
    } else {
        res.status(404).json({ message: "Item tidak ditemukan" });
    }
});

app.put("/items/:id/borrow", (req, res) => {
    const { id } = req.params;
    const item = items.find(item => item.id == id);
    if (!item) {
        return res.status(404).json({ error: "Item tidak ditemukan" });
    }
    if (!item.available) {
        return res.status(400).json({ error: "Item tidak tersedia saat ini" });
    }
    item.available = false;
    res.json({ message: "Item berhasil dipinjam", item });
});

app.put("/items/:id/return", (req, res) => {
    const { id } = req.params;
    const item = items.find(item => item.id == id);
    if (!item) {
        return res.status(404).json({ error: "Item tidak ditemukan" });
    }
    if (item.available) {
        return res.status(400).json({ error: "Item sudah tersedia!" });
    }
    item.available = true;
    res.json({ message: "Item berhasil dikembalikan", item });
});


app.get("/", (req, res)=> {
    res.send("selamat datang di sistem peminjaman alat!");
});

app.listen(5500, () => console.log("Server running on http://localhost:5500"));