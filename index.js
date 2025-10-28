const express = require('express');



const app = express();
const PORT = 8000;
const pathAPI = `http://localhost:${PORT}`



app.get('/', (req,res) => {
    res.send('welcome my node.js ')
});
app.get('/about', (req,res) => {
    res.send('hi, im RAI RESTU PAMA ')
});
app.get('/products', (req,res) => {
    res.send('this is Shoes Product')
});
app.get('/hello', (req,res) => {
    res.send('Hello from Express JS')
});

app.listen(PORT, () =>{
    console.log(`servers runing at ${pathAPI}`);
})