import {createAsyncThunk} from '@reduxjs/toolkit';
import axiosAPI from '../../../axiosAPI.ts';
import type {IMessage, IMessageMutation} from '../../../types';
import {toast} from 'react-toastify';

export const fetchMessages = createAsyncThunk<IMessage[], string | undefined>(
    '/messages/fetchMessages',
    async (lastDate) => {
        const url = lastDate ? `/messages?datetime=${lastDate}` : '/messages';
        const response = await axiosAPI.get<IMessage[]>(url);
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