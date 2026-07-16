const dashboardService = require("../services/dashboardService");

// Student Dashboard
const studentDashboard = async (req, res) => {

    try {

        const response =
            await dashboardService.studentDashboard(
                req.user._id
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Instructor Dashboard
const instructorDashboard = async (req, res) => {

    try {

        const response =
            await dashboardService.instructorDashboard(
                req.user._id
            );

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// Admin Dashboard
const adminDashboard = async (req, res) => {

    try {

        const response =
            await dashboardService.adminDashboard();

        res.status(200).json(response);

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

module.exports = {
    studentDashboard,
    instructorDashboard,
    adminDashboard
};