// importing mongoose to create schema
const mongoose = require("mongoose");
// creating admin settings schema
const adminSettingsSchema = new mongoose.Schema({
    commissionPercent: {
        type: Number,
        min: 0,
        max: 100,
        default: 20,
    },
    autoApproveCourses: {
        type: Boolean,
        default: false,
    },
    maintenanceMode: {
        type: Boolean,
        default: false,
    },
    updatedAt: {
        type: Date,
        default: Date.now,
    },
    updatedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
},
    {
        timestamps: true,
    }
);
// Get existing settings document or create one with defaults
adminSettingsSchema.statics.getSettings = async function () {
    let settings = await this.findOne();
    if (!settings) {
        settings = await this.create({});
    }
    return settings;
};

// exporting the model
module.exports = mongoose.model("AdminSettings", adminSettingsSchema);

