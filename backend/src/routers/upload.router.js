import express from "express";
import {
  uploadPhoto,
  uploadVideo,
  uploadDocs,
  uploadFile,
} from "../controllers/upload.controller.js";

const router = express.Router();

router.post(
  "/uploadPhoto",
  uploadPhoto.single("file"),
  uploadFile
);

router.post(
  "/uploadVideo",
  uploadVideo.single("file"),
  uploadFile
);

router.post(
  "/uploadDocs",
  uploadDocs.single("file"),
  uploadFile
);

export default router;