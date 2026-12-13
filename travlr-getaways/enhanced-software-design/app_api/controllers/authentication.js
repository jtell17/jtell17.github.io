const mongoose = require('mongoose');
const User = require('../models/user');
const passport = require('passport');

// Register a new user.
const register = async (req, res) => {
    if (!req.body.name || !req.body.email || !req.body.password) {
        return res.status(400).json({
            message: 'All fields required'
        });
    }

    try {
        const user = new User();

        user.name = req.body.name;
        user.email = req.body.email;
        user.setPassword(req.body.password);

        await user.save();

        const token = user.generateJWT();

        return res.status(200).json({ token });
    } catch (err) {
        if (err.code === 11000) {
            return res.status(409).json({
                message: 'An account with this email already exists'
            });
        }

        console.error('Registration error:', err);

        return res.status(500).json({
            message: 'Unable to register user'
        });
    }
};


const login = (req, res) => {
    // Validate message to ensure that email and password are present.
    if (!req.body.email || !req.body.password) {
        return res
            .status(400)
            .json({ message: 'All fields required' });
    }

    // Delegate authentication to the Passport module.
    passport.authenticate('local', (err, user, info) => {
        if (err) {
            return res
                .status(404)
                .json(err);
        }

        if (user) {
            // Authentication succeeded - generate JWT.
            const token = user.generateJWT();

            return res
                .status(200)
                .json({ token });
        } else {
            // Authentication failed.
            return res
                .status(401)
                .json(info);
        }
    })(req, res);
};

module.exports = { register, login };
