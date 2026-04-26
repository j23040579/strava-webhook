const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.get('/webhook', (req, res) => {
  const VERIFY_TOKEN = "STRAVA";

  let mode = req.query['hub.mode'];
  let token = req.query['hub.verify_token'];
  let challenge = req.query['hub.challenge'];

  if (mode && token) {
    if (mode === 'subscribe' && token === VERIFY_TOKEN) {
      console.log("WEBHOOK_VERIFIED");
      return res.json({ "hub.challenge": challenge });
    } else {
      return res.sendStatus(403);
    }
  }

  res.send("Webhook active");
});

app.post('/webhook', (req, res) => {
  console.log("EVENT RECEIVED:", req.body);
  res.status(200).send("EVENT_RECEIVED");
});

app.listen(process.env.PORT || 3000, () => {
  console.log("Server running");
});