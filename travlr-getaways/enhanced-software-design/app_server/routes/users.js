var express = require('express');
var router = express.Router();

var ctrlTravlr = require('../controllers/travlr');

/* GET Travlr page. */
router.get('/', ctrlTravlr.travlr);

module.exports = router;
