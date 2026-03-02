import express from 'express';

const app = express();
app.use(express.json());

let users = [];

//GET method
app.get('/users', (req, res) => {
  res.json(users);
});

//POST method
app.post('/users', (req, res) => {
    const newUser = {
        id: users.length + 1,
        ...req.body  
    };
    users.push(newUser);
    res.json(newUser);
});

//PUT method
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);

    const user = users.find(u => u.id === userId);
    if (!user) {
        return res.status(404).json({ message: 'User not found' });
    }

    user.name = req.body.name || user.name;
    user.age = req.body.age || user.age;

    res.json({message: 'User updated successfully', user });
});

//DELETE method
app.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  users = users.filter(user => user.id !== userId);
  res.json({message: 'User deleted successfully' });
});


app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});