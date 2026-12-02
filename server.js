const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
  res.send("Bot Cholche!");
});

app.get('/webhook', (req, res) => {
  if (req.query['hub.verify_token'] === "Nimai721144") {
    res.send(req.query['hub.challenge']);
  } else {
    res.sendStatus(403);
  }
});

app.post('/webhook', (req, res) => {
  console.log("Message elo");
  res.sendStatus(200);
});

app.listen(3000, () => console.log("Running"));
