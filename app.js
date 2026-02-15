const express = require('express'); 
const mongoose = require('mongoose');
const app = express();
const methodOverride = require('method-override');
const Task = require('./models/tasks');
const router = require('./routes/tasks');

app.use(methodOverride('_method', {methods: ['POST', 'GET']}));
app.set("view engine", "ejs");
app.use(express.urlencoded({extended: true}));

mongoose.connect('mongodb://127.0.0.1:27017/ToDo', {useNewUrlParser: true, useUnifiedTopology: true});

app.use('/',router);

app.set("port", process.env.PORT || 3000);
const server = app.listen(app.get("port"), () => {
    console.log(`Server running at http://localhost:
    ${app.get("port")}`);
});
