import express from 'express';
import path from 'path';
import multer from 'multer';



const storePhoto = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'storage/photos/')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(
        file.originalname
      );
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  })

const storeVideo = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'storage/videos/')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(
        file.originalname
      );
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  })

const storedocs = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, 'storage/docs/')
    },
    filename: function (req, file, cb) {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(
        file.originalname
      );
      cb(null, file.fieldname + '-' + uniqueSuffix + ext);
    }
  })




export const uploadPhoto = multer({ storage: storePhoto });
export const uploadVideo = multer({ storage: storeVideo });
export const uploadDocs = multer({ storage: storedocs });

export const uploadFile = (req,res)=>{
    if(req.file){
        res.status(200).json({
            sucess:"true",
            message:"File uploaded successfully",
            file:req.file 
        })
    }else{
        res.status(400).json({
            sucess:"false",
            message:"File upload failed"
        })
    }
}

