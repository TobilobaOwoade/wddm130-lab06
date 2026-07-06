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