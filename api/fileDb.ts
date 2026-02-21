import {IMessage, MessageWithoutId} from './types';
import {promises as fs} from 'fs';

const file = './db.json';


let data: IMessage[] = [];

const fileDb = {
    async init() {
        try {
            const fileContents = await fs.readFile(file, 'utf8');// прочитали фаил
            data = JSON.parse(fileContents);
        } catch (e) {
           data = [];
        }
    },
    async getMessages() {
        return data;
    },
    async addMessage(item: MessageWithoutId) {
        const id = crypto.randomUUID();
        const datetime = new Date().toISOString();
        const newMessage = {
            id,
            datetime: datetime,
            ...item,
        }
        data.push(newMessage);
        await this.save();
        return newMessage;
    },

    async save() {
        return fs.writeFile(file, JSON.stringify(data));
    }
};


export default fileDb