const db = require("../config/db");
const jwt = require("jsonwebtoken");

exports.login = async (req, res) => {
    const { email } = req.body;

    try {
        const [users] = await db.query(
            "SELECT * FROM Users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {
            return res.status(404).json({ message: "User not found" });
        }

        const token = jwt.sign(
            { user_id: users[0].user_id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({ token });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};