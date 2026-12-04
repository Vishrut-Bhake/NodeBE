import 'dotenv/config';
import express from 'express';

const app = express();

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/api/data',(req, res)=>{
    res.send('Hello from api/data');
})

app.get('/api/login', (req, res)=>{
    res.send('<h1>Hello from api/login</h1>');
});

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
