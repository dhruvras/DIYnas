import express from "express";
import {
  getPhoto,
  getVideo,
  getDocs,
} from "../controllers/storage.controller.js";

const router = express.Router();

router.get("/docs", getDocs);
router.get("/photo", getPhoto);
router.get("/video", getVideo);

export default router;