import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
    { 
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  tags: [{ type: String, trim: true }],
  categories: [{ type: String, trim: true }],
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  imageUrl: { type: String, default: "" },
  attachments: [{ type: String, default: [] }],
}, { timestamps: true });


export default mongoose.model("Post", postSchema);
