const express = require('express');
const path = require('path');
const app = express();
const fileupload = require('express-fileupload');
app.use(fileupload());

app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: false }));
const { check, body, validationResult } = require('express-validator');

app.get('/', (req, res) => {
    res.render('form');
});

//To handle the form info
app.post('/process', [
    check('name', 'Must have a name').notEmpty(),
    check('email', 'Must have email').isEmail(),
    check('lunch', 'Should Select (Lunch Yes/No)').notEmpty(),
    check('tickets', 'Should Select atleast one Ticket').notEmpty(),
    check('campus', 'Should Select a campus').notEmpty(),
    check('postcode', 'Invalid Postal Code').matches(/^[a-zA-Z]\d[a-zA-Z]\s\d[a-zA-Z]\d$/),
    check('phone', 'Invalid Phone No').matches(/^\d{3}([\s-])\d{3}([\s-])\d{4}$/),
    body('lunch').custom(async (val, { req }) => {
        if (val == "yes" && parseInt(req.body.tickets, 10) < 2) {
            throw new Error('If lunch selected, need atleast 2 tickets');
        }
    })
],
(req, res) => {

    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        //when there are errors in form
        res.render('form', { errorInfo: errors.array() });
    } else {
        //when no errors in form
        var name = req.body.name;
        var email = req.body.email;
        var postal = req.body.postcode;
        var phNo = req.body.phone;
        var needLunch = req.body.lunch;
        var numTickets = parseInt(req.body.tickets, 10);
        var campus = req.body.campus;

        //file handling to accept and store the incoming image
        var imName = req.files.myImage.name;
        var image = req.files.myImage;
        var destination = 'public/images/' + imName;
        image.mv (destination, (err) => {
          console.log(err)
        });
        var lunchCost = needLunch == "yes" ? 60 : 0;
        var ticketCost = numTickets * 100;
        var sub = lunchCost + ticketCost;

        var recpt = {
            'name': name,
            'lunchCost': lunchCost,
            'ticketCost': ticketCost,
            'subTotal': sub,
            'taxes': 0.13 * sub,
            'total': 1.13 * sub,
        }

        // console.log(`${needLunch} -- ${numTickets} -- ${campus}`);

        res.render('form', { receipt: recpt });
    }
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});