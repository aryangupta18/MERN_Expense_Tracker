const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
    {
        user: {
            type: Mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        type: {
            type: String,
            required: true,
            enum: ["income", "expense"]
        },
        category: {
            type: String,
            required: true,
            default: "Uncategorized"
        },
        amount: {
            type: Number,
            required: true
        }
    },
    {
        timestamps: true,
    }
);

module.exports.default = mongoose.model("Transaction", transactionSchema)