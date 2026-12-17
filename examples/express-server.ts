import express from 'express';
import WelcomeEmail from '../emails/welcome-email';
import { sendEmail } from '../lib/email';

const app = express();
app.use(express.json());

app.post('/signup', async (req, res) => {
  const { id, email, name } = req.body; // after creating the user
  await sendEmail({ to: email, subject: 'Welcome', react: WelcomeEmail({ name, dashboardUrl: '/' }), idempotencyKey: `welcome-user/${id}` });
  res.sendStatus(201);
});
