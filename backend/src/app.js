import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import dotenv from 'dotenv';
import fileRouter from './routers/upload.router.js';
import storageRouter from './routers/storage.router.js'
import deleteRouter from './routers/delete.router.js';

dotenv.config();
const app = express();
app.use(bodyParser.json());
app.use(cors());

app.use(
  "/storage",
  express.static("storage")
);
app.use("/dhrurast/upload",fileRouter);
app.use("/dhrurast/storage", storageRouter);
app.use("/dhrurast/del", deleteRouter);
app.get("/dhrurast",(req,res)=>{
    res.status(200).json({
        sucess:"true",
        message:"Welcome to Dhrurast's NAS API"
    })
})

export default app;