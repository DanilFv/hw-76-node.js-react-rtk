import express from 'express';
import fileDb from '../fileDb';

const messagesRouter = express.Router();


messagesRouter.get('/', async (req, res) => {
   const messages = await fileDb.getMessages();
   return res.send(messages);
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