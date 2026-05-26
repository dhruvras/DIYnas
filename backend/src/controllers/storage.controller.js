
import path from 'path';
import fs from "fs";


export const getPhoto = (req, res) =>{
     const folder = "storage/photos";

  try {
    const files =
      fs.readdirSync(folder);

    const response = files.map(
      (file) => ({
        name: file,

        url:
          `${req.protocol}://` +
          `${req.get("host")}` +
          `/storage/photos/${file}`,
      })
    );

    res.json(response);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

export const getVideo = (req, res) =>{
  const folder = "storage/videos";

  try {
    const files =
      fs.readdirSync(folder);

    const response = files.map(
      (file) => ({
        name: file,

        url:
          `${req.protocol}://` +
          `${req.get("host")}` +
          `/storage/videos/${file}`,
      })
    );

    res.json(response);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

export const getDocs = (req, res) =>{
  const folder = "storage/docs";

  try {
    const files =
      fs.readdirSync(folder);

    const response = files.map(
      (file) => ({
        name: file,

        url:
          `${req.protocol}://` +
          `${req.get("host")}` +
          `/storage/docs/${file}`,
      })
    );

    res.json(response);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}