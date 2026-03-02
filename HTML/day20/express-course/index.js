import express from 'express';

const app = express();



import router from './routes/userRoutes.js';

app.use('/users', router);

app.listen(3000, () => {
  console.log(`Server is running on port 3000`);
});

