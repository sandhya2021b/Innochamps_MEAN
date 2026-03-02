import express from 'express';

const router = express.Router();

router.get("/", (req, res) => {
    res.json("User1", "User2");
});

router.post("/", (req, res) => {
    res.json({message: "user added"});
});

export default router;