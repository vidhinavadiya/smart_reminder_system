const UserService = require('../services/user.service');
const { User } = require('../config/models');

class UserController {
    //register
    register = async(req, res) => {
        try {
            const user = await UserService.register(
                req.body
            );
            res.status(201).json({
                success: true,
                message: 'user registered successfully',
                data: user
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error.message
            });
        };
    };
    //login
    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const data = await UserService.login(
                email, password
            );
            res.status(200).json({
                success: true,
                message: 'login successful',
                token: data.token,
                user: data.user
            });
        } catch (error) {
            res.status(401).json({
                success: false,
                message: error.message
            });
        };
    };
    //save token
    saveToken = async (req, res) => {
        try {
            const { fcmToken } = req.body;
            const user = await User.findByPk(req.user.id);
            user.fcmToken = fcmToken;
            await user.save();
            res.status(200).json({ 
                success: true,
                message: "Token saved" 
            });
        } catch (error) {
            res.status(500).json({ 
                success: false,
                message: error.message 
            });
        };
    };
};

module.exports = new UserController();