"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userModel = exports.userSchema = exports.RoleEnum = exports.GenderEnum = void 0;
const mongoose_1 = require("mongoose");
const hash_1 = require("../../Utils/security/hash");
const email_events_1 = require("../../Utils/events/email.events");
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "MALE";
    GenderEnum["FEMALE"] = "FEMALE";
})(GenderEnum || (exports.GenderEnum = GenderEnum = {}));
var RoleEnum;
(function (RoleEnum) {
    RoleEnum["USER"] = "USER";
    RoleEnum["ADMIN"] = "ADMIN";
})(RoleEnum || (exports.RoleEnum = RoleEnum = {}));
exports.userSchema = new mongoose_1.Schema({
    firstName: { type: String, required: true, minlength: 2, maxlength: 25, trim: true },
    lastName: { type: String, required: true, minlength: 2, maxlength: 25, trim: true },
    slug: { type: String, required: true, minlength: 2, maxlength: 51, lowercase: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    confirmEmailOTP: String,
    confirmedAt: Date,
    changeCredentialsTime: Date,
    password: { type: String, required: true },
    resetPasswordOTP: String,
    phone: String,
    address: String,
    gender: {
        type: String,
        enum: Object.values(GenderEnum),
        default: GenderEnum.MALE,
    },
    role: {
        type: String,
        enum: Object.values(RoleEnum),
        default: RoleEnum.USER,
    },
}, { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } });
exports.userSchema.virtual("username")
    .set(function (value) {
    const parts = value.trim().split(/\s+/);
    const firstName = parts[0];
    const lastName = parts.slice(1).join(" ") || "User";
    this.set({
        firstName,
        lastName,
        slug: value.toLowerCase().replace(/\s+/g, "-"),
    });
})
    .get(function () {
    return `${this.firstName} ${this.lastName}`;
});
exports.userSchema.pre('save', async function () {
    const that = this;
    that.wasNew = that.isNew;
    if (that.isModified("password")) {
        that.password = await (0, hash_1.generateHash)(that.password);
    }
    if (that.isModified("confirmEmailOTP") && that.confirmEmailOTP) {
        that.confirmEmailOTP = await (0, hash_1.generateHash)(that.confirmEmailOTP);
        that.confirmEmailPlainOTP = that.confirmEmailOTP;
    }
});
exports.userSchema.post("save", async function (doc) {
    const that = doc;
    if (that.wasNew && that.confirmEmailPlainOTP) {
        email_events_1.emailEvent.emit('confirmEmail', {
            to: that.email,
            username: `${that.firstName} ${that.lastName}`,
            otp: that.confirmEmailPlainOTP,
        });
    }
});
exports.userModel = mongoose_1.models.User || (0, mongoose_1.model)("User", exports.userSchema);
