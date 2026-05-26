import fs from "fs";
import path from "path";

export const deletePhoto = (
  req,
  res
) => {
  try {
    const { filename } =
      req.params;

    const filePath =
      path.join(
        process.cwd(),
        "storage/photos",
        filename
      );

    if (
      !fs.existsSync(filePath)
    ) {
      return res
        .status(404)
        .json({
          success: false,
          message:
            "File not found",
        });
    }

    fs.unlinkSync(filePath);

    return res.json({
      success: true,
      message:
        "File deleted successfully",
    });
  } catch (err) {
    return res
      .status(500)
      .json({
        success: false,
        message:
          err.message,
      });
  }
};

export const deleteVideo = (
  req,
  res
) => {
  try {
    const { filename } =
      req.params;

    const filePath =
      path.join(
        process.cwd(),
        "storage/videos",
        filename
      );

    if (
      !fs.existsSync(filePath)
    ) {
      return res
        .status(404)
        .json({
          success: false,
          message:
            "File not found",
        });
    }

    fs.unlinkSync(filePath);

    return res.json({
      success: true,
      message:
        "File deleted successfully",
    });
  } catch (err) {
    return res
      .status(500)
      .json({
        success: false,
        message:
          err.message,
      });
  }
};

export const deleteDocs = (
  req,
  res
) => {
  try {
    const { filename } =
      req.params;

    const filePath =
      path.join(
        process.cwd(),
        "storage/docs",
        filename
      );

    if (
      !fs.existsSync(filePath)
    ) {
      return res
        .status(404)
        .json({
          success: false,
          message:
            "File not found",
        });
    }

    fs.unlinkSync(filePath);

    return res.json({
      success: true,
      message:
        "File deleted successfully",
    });
  } catch (err) {
    return res
      .status(500)
      .json({
        success: false,
        message:
          err.message,
      });
  }
};