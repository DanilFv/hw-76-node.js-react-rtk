import {createAsyncThunk} from '@reduxjs/toolkit';
import axiosAPI from '../../../axiosAPI.ts';
import type {IMessage, IMessageMutation} from '../../../types';
import {toast} from 'react-toastify';

export const fetchMessages = createAsyncThunk<IMessage[], void>(
    '/messages/fetchMessages',
    async () => {
        const response = await axiosAPI.get<IMessage[]>('/messages');
        return response.data || [];
    }
);

export const fetchSendMessage = createAsyncThunk<void, IMessageMutation>(
    '/messages/addMessage',
    async (data) => {
        await axiosAPI.post('/messages', data);
        toast.success('Сообщение успешно отправлено!');
    }
);