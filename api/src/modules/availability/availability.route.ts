import express from 'express';

export const availabilityRouter = express.Router();

availabilityRouter.get('/', (req, res) => {
  res.send('Server is Available and coming by rail road');
});

availabilityRouter.get("/events", (req, res) => {
    res.send({message: 'tomal tolam'})
})

// mount the router on an app
