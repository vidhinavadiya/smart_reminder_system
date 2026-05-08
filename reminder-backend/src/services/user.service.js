const { User } = require('../config/models');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class UserService {
    //register
    register = async (data) => {
        const { username, email, password, timezone } = data;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            username,
            email,
            password: hashedPassword,
            timezone
        });
        return user;
    };
    //login
    login = async (email, password) => {
        const user = await User.findOne({
            where: { email }
        });
        if (!user) {
            throw new Error("user not found");
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error("invalid credentials");
        }
        const token = jwt.sign({
            id: user.id, role: user.role
        }, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN
        });
        return { token, user };
    };
};

module.exports = new UserService();