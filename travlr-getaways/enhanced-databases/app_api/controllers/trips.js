const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

// GET: /api/trips
const tripsList = async (req, res) => {
    try {
        const trips = await Trip.find({});
        return res.status(200).json(trips);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trips.',
            error: error.message
        });
    }
};

// GET: /api/trips/:tripCode
const tripsFindByCode = async (req, res) => {
    try {
        const trip = await Trip
            .findOne({ 'code': req.params.tripCode })
            .exec();

        if (!trip) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(200).json(trip);
    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trip.',
            error: error.message
        });
    }
};

// POST: /api/trips
const tripsAddTrip = async (req, res) => {
    try {
        const {
            code,
            name,
            length,
            start,
            resort,
            perPerson,
            image,
            description
        } = req.body || {};

        // Check that all required fields have values.
        const requiredFields = [
            code,
            name,
            length,
            start,
            resort,
            perPerson,
            image,
            description
        ];

        if (requiredFields.some(value =>
            value === undefined ||
            value === null ||
            String(value).trim() === ''
        )) {
            return res.status(400).json({
                message: 'All trip fields are required.'
            });
        }

        // Make sure the price is a valid positive number.
        const price = Number(perPerson);

        if (!Number.isFinite(price) || price <= 0) {
            return res.status(400).json({
                message: 'Price must be greater than zero.'
            });
        }

        // Make sure the start date is valid.
        const startDate = new Date(start);

        if (Number.isNaN(startDate.getTime())) {
            return res.status(400).json({
                message: 'Please provide a valid start date.'
            });
        }

        const newTrip = new Trip({
            code: String(code).trim(),
            name: String(name).trim(),
            length: String(length).trim(),
            start: startDate,
            resort: String(resort).trim(),
            perPerson: String(price),
            image: String(image).trim(),
            description: String(description).trim()
        });

        const savedTrip = await newTrip.save();

        return res.status(201).json(savedTrip);

    } catch (error) {
        return res.status(400).json({
            message: 'Unable to add trip.',
            error: error.message
        });
    }
};

// PUT: /api/trips/:tripCode
const tripsUpdateTrip = async (req, res) => {
    try {
        const updatedTrip = await Trip
            .findOneAndUpdate(
                { code: req.params.tripCode },
                {
                    code: req.body.code,
                    name: req.body.name,
                    length: req.body.length,
                    start: req.body.start,
                    resort: req.body.resort,
                    perPerson: req.body.perPerson,
                    image: req.body.image,
                    description: req.body.description
                },
                { new: true, runValidators: true }
            )
            .exec();

        if (!updatedTrip) {
            return res.status(404).json({
                message: 'Trip not found.'
            });
        }

        return res.status(200).json(updatedTrip);

    } catch (error) {
        return res.status(400).json({
            message: 'Unable to update trip.',
            error: error.message
        });
    }
};

// GET: /api/trips/statistics
const tripsStatistics = async (req, res) => {
    try {
        const statistics = await Trip.aggregate([
            {
                $facet: {
                    totalTrips: [
                        { $count: 'count' }
                    ],
                    averagePrice: [
                        {
                            $addFields: {
                                numericPrice: {
                                    $convert: {
                                        input: '$perPerson',
                                        to: 'double',
                                        onError: null,
                                        onNull: null
                                    }
                                }
                            }
                        },
                        {
                            $match: {
                                numericPrice: { $ne: null }
                            }
                        },
                        {
                            $group: {
                                _id: null,
                                average: { $avg: '$numericPrice' }
                            }
                        }
                    ],
                    tripsByLength: [
                        {
                            $group: {
                                _id: '$length',
                                count: { $sum: 1 }
                            }
                        },
                        {
                            $sort: { _id: 1 }
                        }
                    ]
                }
            }
        ]);

        return res.status(200).json({
            totalTrips: statistics[0].totalTrips[0]?.count || 0,
            averagePrice: statistics[0].averagePrice[0]?.average || 0,
            tripsByLength: statistics[0].tripsByLength
        });

    } catch (error) {
        return res.status(500).json({
            message: 'Unable to retrieve trip statistics.',
            error: error.message
        });
    }
};

module.exports = {
    tripsList,
    tripsFindByCode,
    tripsAddTrip,
    tripsUpdateTrip,
    tripsStatistics
};
