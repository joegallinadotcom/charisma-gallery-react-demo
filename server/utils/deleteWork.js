const fs = require("fs/promises");
const path = require("path");
const { Gallery } = require("../models");

async function deleteWork(_, { id }) {
  try {
    const work = await Gallery.findOne({ id });
    if (!work) {
      return {
        success: false,
        message: "Work not found.",
        outcome: [],
      };
    }

    const outcome = [];

    if (work.primary_img) {
      const decodedPrimaryImg = decodeURIComponent(work.primary_img);
      const primaryPath = path.join(
        __dirname,
        "..",
        "..",
        "gallery",
        decodedPrimaryImg
      );

      try {
        await fs.unlink(primaryPath);
        outcome.push({ file: work.primary_img, status: "Deleted" });
      } catch (err) {
        outcome.push({
          file: work.primary_img,
          status: "error",
          error: err.message,
        });
      }
    }

    if (Array.isArray(work.detail_imgs)) {
      for (const img of work.detail_imgs) {
        const decodedDetailImg = decodeURIComponent(img);
        const detailPath = path.join(
          __dirname,
          "..",
          "..",
          "gallery",
          decodedDetailImg
        );
        console.log("🧹 Attempting to delete detail image:", detailPath);

        try {
          await fs.unlink(detailPath);
          outcome.push({ file: img, status: "Deleted" });
        } catch (err) {
          outcome.push({ file: img, status: "error", error: err.message });
        }
      }
    }

    const deleted = await Gallery.findOneAndDelete({ id });

    return {
      success: true,
      message: "Work and associated files deleted.",
      outcome,
    };
  } catch (err) {
    return {
      success: false,
      message: `Deletion failed: ${err.message}`,
      outcome,
    };
  }
}

module.exports = deleteWork;
