import type {IMessage} from '../../../types';
import {createSlice} from '@reduxjs/toolkit';

interface ChatMessagesState {
    items: IMessage[];
    fetchLoading: boolean;
}

const initialState: ChatMessagesState = {
    items: [],
    fetchLoading: false,
}

export const chatMessagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {}
});


export const messagesReducer = chatMessagesSlice.reducer;