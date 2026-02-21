export interface IMessageMutation {
    message: string;
    author: string;
}

export interface IMessage extends IMessageMutation {
    id: string;
    datetime: string;
}