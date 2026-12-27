// importing mongoose to build schema
const mongoose = require('mongoose');
// creating schema
const querySchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
    },
    query: {
        type: String,
        required: true,
        trim: true,
    },
    user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
    status: {
        type: String,
        enum: ['Open', 'Resolved'],
        default: 'Open'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    },
    expiresIn: {
        type: Date,
        default: () => new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    }
});

// exporting model
module.exports = mongoose.model('Query', querySchema);
