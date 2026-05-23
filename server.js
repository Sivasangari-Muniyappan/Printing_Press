const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

/* =========================
   DATABASE CONNECTION
========================= */
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "root", // 🔥 change if your password is different
    database: "printing_press"
});

db.connect(err => {
    if (err) {
        console.log("❌ DB Error:", err);
    } else {
        console.log("✅ MySQL Connected");
    }
});


/* =========================
   SAVE ORDER API
========================= */
app.post("/orders", (req, res) => {


    console.log("🔥 Order API HIT");  
    console.log(req.body); 

    const order = req.body;

    // safety check
    if (!order.address || !order.items) {
        return res.status(400).json({ message: "Invalid order data" });
    }

    const name = order.address.name;
    const phone = order.address.phone;
    const address = order.address.address;
    const payment = order.payment;
    const items = JSON.stringify(order.items);

    const sql = `
        INSERT INTO orders (name, phone, address, payment, items, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, phone, address, payment, items, "Confirmed"],
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).json({ message: "Error saving order" });
            }

            res.json({
                message: "✅ Order saved successfully",
                orderId: result.insertId
            });
        }
    );
});


/* =========================
   GET ALL ORDERS
========================= */
app.get("/orders", (req, res) => {

    db.query("SELECT * FROM orders", (err, result) => {
        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Error fetching orders" });
        }

        res.json(result);
    });
});


/* =========================
   GET SINGLE ORDER (for tracking)
========================= */
app.get("/orders/:id", (req, res) => {

    const id = req.params.id;

    db.query("SELECT * FROM orders WHERE id = ?", [id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Order not found" });
        }

        res.json(result[0]);
    });
});

// =========================
// UPDATE ORDER STATUS (ADMIN)
// =========================
app.put("/orders/:id", (req, res) => {

    const id = req.params.id;
    const status = req.body.status;

    const sql = "UPDATE orders SET status = ? WHERE id = ?";

    db.query(sql, [status, id], (err, result) => {

        if(err){
            console.log(err);
            return res.status(500).json({ message: "Error updating status" });
        }

        res.json({ message: "Status updated successfully" });
    });
});

/* =========================
   START SERVER
========================= */
app.listen(8080, () => {
    console.log("🚀 Server running at http://localhost:8080");
});