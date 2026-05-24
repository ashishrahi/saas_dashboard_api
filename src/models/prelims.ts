// make a model for prelims and store pdfs

import mongoose, { Schema, Document } from "mongoose";

const prelimsSchema = new Schema({
    name: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
   
});

export default mongoose.model("Prelims", prelimsSchema);