import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv"
import { nanoid } from "nanoid"

const app = express();
dotenv.config();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("Mongodb conneted"))
.catch((err) => console.log("Mongo Error", err));

//DB Model
const Url = mongoose.model("Url", new mongoose.Schema({
    originalUrl:String,
    shortId:String,
    clickCount:{type:Number, default:0}
}));

// CRUD operations:-
// POST 
app.post("/api/shorten", async (req, res) => {

    const {originalUrl} = req.body;
    const shortId = nanoid(6)

    await Url.create({originalUrl, shortId});

    res.json({shortUrl: `http://localhost:5000/${shortId}`});
});

// GET
app.get("/:shortId", async(req, res) => {

    try {

        const found = await Url.findOne({shortId: req.params.shortId});
        if (!found) return res.status(404).send("Not Found");
        found.clickCount++;
        await found.save();
        return res.redirect(found.originalUrl);

    } catch(err) {

        console.log("Error in ULR: " + err);

    }
})

app.get("/health", (req, res) => {
    res.send("Hello");
})

app.listen(5000, () => console.log(`server is running on port 5000`)); 