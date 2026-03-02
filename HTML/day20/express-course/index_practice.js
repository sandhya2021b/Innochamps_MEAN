import express from 'express';

const app = express();

app.use(express.json());

const PORT = process.env.PORT || 3000;

app.post("/login", (req, res) => {
  res.json(req.body)
});

app.get('/', (req, res) => {
    res.json(req.body);
});

app.get('/about', (req, res) => {
    res.send({page: "about"}); 
});

app.get('/users/:id', (req, res) => {
    res.send({id: req.params.id});
});

app.get("/search", (req, res) => {
  res.json(req.query);
});

app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
