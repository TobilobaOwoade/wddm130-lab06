const express = require('express');
const path = require('path');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: false }));
const {check, validationResult} = require('express-validator'); // ES6 standard for destructuring an object

app.get('/', (req, res) => {
  res.render('form');
});

// To handle the form info
app.post('/process', [
check('name', 'Must have a name').notEmpty(),
check('email', 'Must have email').isEmail()
check('lunch', 'Should Select atleast one').notEmpty(),
check('tickets', 'Should Select atleast one Ticket').notEmpty(),
check('campus', 'Should Select atleast one Campus').notEmpty(),
check('postcode', 'Invalid Postal Code').matches(/^[a-zA-Z]\d[a-zA-Z][ -]?\d[a-zA-Z]\d$/),
check('phone', 'Invalid Phone Number').matches(/^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/),
body('lunch').custom(async value, { req }) => {
  if(value === "yes" && req.body.tickets < 2){
    throw new Error('If lunch selected, need at least 2 tickets');Should Select atleast one');
  }



]
  ,(req, res) => {

const errors = validationResult(req);
if (!errors.isEmpty()) {
  //when there are errors in the form
  res.render('form', {errorInfo: errors.array()});
}else {


  //when no errors in form
  console.log('Form submitted');
  var name = req.body.name;
  var email = req.body.email;
  var phone = req.body.phone;
  var postcode = req.body.postcode;
  var needLunch = req.body.lunch;
  var numberOfTickets = req.body.tickets;
  var campus = req.body.campus;

  console.log(`${needLunch} -- ${numberOfTickets} -- ${campus} -- ${name} -- ${email} -- ${phone} -- ${postcode}`);

  res.redirect('/');
}

});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});