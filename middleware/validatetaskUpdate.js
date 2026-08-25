const validateTaskUpdate = (req, res, next) => {
    const { title, completed } = req.body;
    if (title === undefined && completed === undefined) {
        return res.status(400).json({ message: "At least one field is required" });
    }
    if (completed !== undefined && typeof completed !== 'boolean') {
        return res.status(400).json({ message: "completed must be a boolean" });
    }
    next();
};
module.exports = validateTaskUpdate;