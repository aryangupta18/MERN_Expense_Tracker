const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
    {
        user: {
            type: Mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        name: {
            type: String,
            required: true,
            default: "Uncategorized"
        },
        type: {
            type: String,
            required: true,
            enum: ["income", "expense"]
        }
    },
    {
        timestamps: true,
    }
);

module.exports.default = mongoose.model("Category", categorySchema)