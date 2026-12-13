/* GET Travlr page */

// var fs = require('fs');

// var trips = JSON.parse(fs.readFileSync('./data/trips.json', 'utf8'));

const tripsEndpoint = 'http://localhost:3000/api/trips';

const options = {
    method: 'GET',
    headers: {
        'Accept': 'application/json'
    }
};

const travlr = async (req, res) => {

    fetch(tripsEndpoint, options)
        .then(res => res.json())
        .then(json => {
            if (!Array.isArray(json)) {
                throw new Error('API response is not an array');
            }

            if (json.length === 0) {
                throw new Error('No trips found');
            }

            res.render('travel', {title: 'Travlr Getaways', trips: json});
        })
        .catch(err => res.status(500).send(err.message));

};

module.exports = {
    travlr
};