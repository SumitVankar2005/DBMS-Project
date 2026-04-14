const db = require("../config/db");

exports.getDashboard = async (req, res) => {
    const userId = req.user.user_id;

    try {
        const [accounts] = await db.query(
            "SELECT * FROM Accounts WHERE user_id = ?", [userId]
        );

        const [expenses] = await db.query(
            "SELECT * FROM Expenses WHERE user_id = ? ORDER BY expense_date DESC LIMIT 5",
            [userId]
        );

        const [investments] = await db.query(
            "SELECT * FROM Investments WHERE user_id = ?", [userId]
        );

        const [subscriptions] = await db.query(
            "SELECT * FROM Subscriptions WHERE user_id = ?", [userId]
        );

        const [loans] = await db.query(
            "SELECT * FROM Loans_Purchases WHERE user_id = ?", [userId]
        );

        res.json({
            accounts,
            expenses,
            investments,
            subscriptions,
            loans
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};