import type {IMessage} from '../../../types';
import {createSlice} from '@reduxjs/toolkit';
import {fetchMessages, fetchSendMessage} from './messagesThunks.ts';

interface ChatMessagesState {
    items: IMessage[];
    fetchLoading: boolean;
    addLoading: boolean;
}

const initialState: ChatMessagesState = {
    items: [],
    fetchLoading: false,
    addLoading: false,
}

export const chatMessagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchMessages.pending, (state) => {
            state.fetchLoading = true;
        });
         builder.addCase(fetchMessages.fulfilled, (state, action) => {
             state.fetchLoading = false;
             const messages = action.payload;

             if (messages.length === 0) return;

             if (state.items.length === 0) {
                 state.items = messages;
             } else {
                 state.items = [...state.items, ...messages];
             }
        });
         builder.addCase(fetchMessages.rejected, (state) => {
            state.fetchLoading = false;
        });

          builder.addCase(fetchSendMessage.pending, (state) => {
            state.addLoading = true;
        });
         builder.addCase(fetchSendMessage.fulfilled, (state) => {
            state.addLoading = false;
        });
         builder.addCase(fetchSendMessage.rejected, (state) => {
            state.addLoading = false;
        });
    }
});


export const messagesReducer = chatMessagesSlice.reducer;