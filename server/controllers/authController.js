const authService = require("../services/authService");

const registerUser = async (req, res) => {
    try {

        const response = await authService.register(req.body);

        res.status(201).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }
};

const loginUser = async (req, res) => {

    try {

        const response = await authService.login(req.body);

        res.status(200).json(response);

    } catch (error) {

        res.status(400).json({
            success: false,
            message: error.message
        });

    }

};

const getProfile = async (req, res) => {

    res.status(200).json({
        success: true,
        user: req.user
    });

};

module.exports = {
    registerUser,
    loginUser,
    getProfile
};