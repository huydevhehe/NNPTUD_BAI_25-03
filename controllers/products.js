const db = require("../utils/db");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    const { name, price } = req.body;

    if (!name || !price) {
        return res.status(400).json({ message: "Name and price are required" });
    }

    const client = await db.connect();

    try {
        await client.query("BEGIN");

        const productResult = await client.query(
            `INSERT INTO products(name, price)
       VALUES($1, $2)
       RETURNING *`,
            [name, price]
        );

        const product = productResult.rows[0];

        // tạo inventory
        await client.query(
            `INSERT INTO inventories(product_id)
       VALUES($1)`,
            [product.id]
        );

        await client.query("COMMIT");

        res.status(201).json({
            message: "Product created successfully",
            data: product
        });

    } catch (err) {
        await client.query("ROLLBACK");

        console.error(err);

        res.status(500).json({
            message: "Create product failed",
            error: err.message
        });

    } finally {
        client.release();
    }
};