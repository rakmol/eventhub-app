const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://mongo-service:27017/eventhub");

const EventSchema = new mongoose.Schema({
    title: String,
    date: String,
    location: String,
    description: String
});

const Event = mongoose.model("Event", EventSchema);

// GET events
app.get("/events", async (req, res) => {
    const events = await Event.find();
    res.json(events);
});

// POST event
app.post("/events", async (req, res) => {
    const ev = new Event(req.body);
    await ev.save();
    res.json({ message: "Event added" });
});

app.listen(4000, () => console.log("Backend running on port 4000"));
