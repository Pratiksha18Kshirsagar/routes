let express = require('express');   
let app = express();
let port = 3000;

app.get('/orders', (req, res) => {
    res.send('Here is the list of all orders.');
});

app.post('/orders', (req, res) => {
    res.send('New order has been created.');
});

app.get('/users', (req, res) => {
    res.send('Here is the list of all users.');
});

app.post('/users', (req, res) => {
    res.send('New user has been created.');
});



app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});