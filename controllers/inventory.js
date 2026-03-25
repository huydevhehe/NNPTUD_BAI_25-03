const db = require("../utils/db");

// GET ALL
exports.getAll = async (req, res) => {
    try {
        const result = await db.query(`
      SELECT i.*, p.name, p.price
      FROM inventories i
      JOIN products p ON i.product_id = p.id
    `);

        res.json(result.rows);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// GET BY ID
exports.getById = async (req, res) => {
    try {
        const result = await db.query(
            `SELECT i.*, p.name, p.price
       FROM inventories i
       JOIN products p ON i.product_id = p.id
       WHERE i.id = $1`,
            [req.params.id]
        );

        if (!result.rows.length) {
            return res.status(404).json({ message: "Not found" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// ADD STOCK
exports.addStock = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const result = await db.query(
            `UPDATE inventories
       SET stock = stock + $1
       WHERE product_id = $2
       RETURNING *`,
            [quantity, product]
        );

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// REMOVE STOCK
exports.removeStock = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const result = await db.query(
            `UPDATE inventories
       SET stock = stock - $1
       WHERE product_id = $2 AND stock >= $1
       RETURNING *`,
            [quantity, product]
        );

        if (!result.rows.length) {
            return res.status(400).json({ message: "Not enough stock" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// RESERVE
exports.reserve = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const result = await db.query(
            `UPDATE inventories
       SET stock = stock - $1,
           reserved = reserved + $1
       WHERE product_id = $2 AND stock >= $1
       RETURNING *`,
            [quantity, product]
        );

        if (!result.rows.length) {
            return res.status(400).json({ message: "Not enough stock" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// SOLD
exports.sold = async (req, res) => {
    const { product, quantity } = req.body;

    try {
        const result = await db.query(
            `UPDATE inventories
       SET reserved = reserved - $1,
           sold_count = sold_count + $1
       WHERE product_id = $2 AND reserved >= $1
       RETURNING *`,
            [quantity, product]
        );

        if (!result.rows.length) {
            return res.status(400).json({ message: "Not enough reserved" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};