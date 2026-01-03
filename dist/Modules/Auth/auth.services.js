"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user_model_1 = require("../../DB/models/user.model");
const error_response_1 = require("../../Utils/response/error.response");
const user_repository_1 = require("../../DB/repository/user.repository");
const hash_1 = require("../../Utils/security/hash");
const generateOtp_1 = require("../../Utils/generateOtp");
const email_events_1 = require("../../Utils/events/email.events");
const token_1 = require("../../Utils/security/token");
class AuthenticationService {
    _userModel = new user_repository_1.UserRepository(user_model_1.userModel);
    constructor() { }
    signup = async (req, res) => {
        const { username, email, password } = req.body;
        const checkUser = await this._userModel.findOne({
            filter: { email },
            select: "email"
        });
        if (checkUser)
            throw new error_response_1.ConflictdException("user already exist");
        const otp = (0, generateOtp_1.generateOtp)();
        const user = await this._userModel.createUser({
            data: [
                {
                    username,
                    email,
                    password: await (0, hash_1.generateHash)(password),
                    confirmEmailOTP: await (0, hash_1.generateHash)(otp)
                }
            ],
            options: { validateBeforeSave: true }
        });
        await email_events_1.emailEvent.emit('confirmEmail', {
            to: email,
            username,
            otp
        });
        return res.status(201).json({ message: 'user created successfully', user });
    };
    login = async (req, res) => {
        const { email, password } = req.body;
        const user = await this._userModel.findOne({
            filter: { email }
        });
        if (!user)
            throw new error_response_1.NotFoundException("user Not Found");
        if (!user.confirmedAt)
            throw new error_response_1.BadRequestException("verify your account");
        if (!await (0, hash_1.compareHash)(password, user.password))
            throw new error_response_1.BadRequestException("invalid password");
        const credentials = await (0, token_1.createLoginCredentials)(user);
        res.status(200).json({
            message: 'user logged in successfully',
            credentials
        });
    };
    confirmEmail = async (req, res) => {
        const { email, otp } = req.body;
        const user = await this._userModel.findOne({
            filter: {
                email,
                confirmEmailOTP: { $exists: true },
                confirmedAt: { $exists: false }
            },
        });
        if (!user)
            throw new error_response_1.NotFoundException("user Not Found");
        if (!(0, hash_1.compareHash)(otp, user?.confirmEmailOTP)) {
            throw new error_response_1.BadRequestException("Invalid OTP");
        }
        await this._userModel.updateOne({
            filter: { email },
            update: { confirmAt: new Date(), $unset: { confirmEmailOTP: true } }
        });
        return res.status(200).json({ message: "user confiremed successfully" });
    };
}
exports.default = new AuthenticationService();
