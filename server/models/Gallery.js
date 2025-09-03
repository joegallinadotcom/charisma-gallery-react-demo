const { Schema, model } = require("mongoose");

const counterSchema = new Schema({
  _id: { type: String, required: true },
  seq: { type: Number, default: 0 },
});
const Counter = model("Counter", counterSchema);

const gallerySchema = new Schema(
  {
    id: { type: Number, unique: true },
    display: { type: Boolean, required: true },
    display_order: { type: Number, required: true },
    year: { type: String, required: true },
    title: { type: String, required: true },
    medium: { type: String, required: true },
    dimensions: { type: String, required: true },
    statement: { type: String, required: true },
    primary_img: { type: String, required: true },
    detail_imgs: { type: [String], required: false },
  },
  {
    timestamps: { createdAt: "posted", updatedAt: "updated" },
  }
);

gallerySchema.pre("save", async function (next) {
  if (this.isNew) {
    try {
      const counter = await Counter.findByIdAndUpdate(
        { _id: "galleryid" },
        { $inc: { seq: 1 } },
        { upsert: true, new: true }
      );

      if (!counter) {
        throw new Error("Counter document not found or created");
      }

      this.id = counter.seq;
      next();
    } catch (err) {
      console.error("Error in pre-save hook:", err);
      next(err);
    }
  } else {
    next();
  }
});

const Gallery = model("Gallery", gallerySchema);

module.exports = Gallery;
