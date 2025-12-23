"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AuthenticationService {
    constructor() { }
    signup = async (req, res) => {
        const { username, email, password } = req.body;
        console.log({ username, email, password });
        return res.status(201).json({ message: 'Hello from signup' });
    };
    login = (req, res) => {
        const { email, password } = req.body;
        console.log({ email, password });
        res.status(200).json({ message: 'Hello from login' });
    };
}
exports.default = new AuthenticationService();
