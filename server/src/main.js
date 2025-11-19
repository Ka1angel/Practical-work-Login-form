import express from 'express';
import cors from 'cors';
import {
  generateUserId,
  generate2FACode,
  user2FACodes,
} from '../generators.js';


const app = express();
app.use(cors());
app.use((req, res, next) => {
  res.setHeader("Content-Security-Policy", "default-src 'self'; img-src 'self' http://localhost:3000;");
  next();
});
app.use(express.json());

const PORT = 3000;

app.listen(PORT);

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const userId = generateUserId(email);
  const code = generate2FACode();
  user2FACodes[userId] = code;


  res.status(200).json({ success: true, userId, code });
});

app.post('/api/login/twofactor', (req, res) => {
  const { userId, code } = req.body;
  if (user2FACodes[userId] !== code) {
    res.status(400).json({ message: 'Неправильный код' });
  } else {
    delete user2FACodes[userId];
    res.status(200).json({ success: true });
  }
});

app.post('/api/login/twofactor/new', (req, res) => {
  const { userId } = req.body;
  const newCode = generate2FACode();
  user2FACodes[userId] = newCode;
  res.status(200).json({ success: true, code: newCode });
});