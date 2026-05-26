import express from 'express';
import { deletePhoto , deleteVideo, deleteDocs} from '../controllers/delete.controller.js';
const router = express.Router();

router.delete(
  "/deletePhoto/:filename",
  deletePhoto
);
router.delete(
  "/deleteVideo/:filename",
  deleteVideo
);
router.delete(
  "/deleteDocs/:filename",
  deleteDocs
);  


export default router;