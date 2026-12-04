import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT;

const userList = [{
    "id": 1,
    "name": "Leanne Graham",
    "username": "Bret",
    "email": "Sincere@april.biz",
    "address": {
      "street": "Kulas Light",
      "suite": "Apt. 556",
      "city": "Gwenborough",
      "zipcode": "92998-3874",
      "geo": {
        "lat": "-37.3159",
        "lng": "81.1496"
      }
    },
    "phone": "1-770-736-8031 x56442",
    "website": "hildegard.org",
    "company": {
      "name": "Romaguera-Crona",
      "catchPhrase": "Multi-layered client-server neural-net",
      "bs": "harness real-time e-markets"
    }
  }]

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/users',(req, res)=>{
  res.json(userList);
})
app.get('/api/data',(req, res)=>{
    res.send('Hello from api/data');
})

app.get('/api/login', (req, res)=>{
    res.send('<h1>Hello from api/login</h1>');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
