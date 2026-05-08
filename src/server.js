import dotenv from 'dotenv';

dotenv.config();

const { default: app } = await import('./app.js');

const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running on port ${port}`);
});
