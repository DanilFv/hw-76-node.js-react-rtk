import express from 'express';
import fileDb from '../fileDb';

const messagesRouter = express.Router();



messagesRouter.get('/', async (req, res) => {
    const queryDate = req.query.datetime as string;
    let messages = await fileDb.getMessages();

    if (queryDate) {
        const date = new Date(queryDate);

        if (isNaN(date.getTime())) {
            return res.status(400).send({ error: "Invalid datetime" });
        }

        const newMessages = messages.filter(m => new Date(m.datetime) > date);
        return res.send(newMessages);
    }

    const last30 = messages.sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime()).slice(-30);
    return res.send(last30);
});

messagesRouter.post('/', async (req, res) => {
    if (!req.body.message || !req.body.author) {
        return res.status(404).send('Please enter a valid message!');
    }

   const newMessage = {
       message: req.body.message,
       author: req.body.author,
   }

   const savedMessage = await fileDb.addMessage(newMessage);
   return res.send(savedMessage);
});


export default messagesRouter;