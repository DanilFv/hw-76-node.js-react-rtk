import {useAppDispatch, useAppSelector} from '../../app/hooks.ts';
import {
    selectAddLoading,
    selectFetchLoading,
    selectMessages
} from './store/chatMessagesSelectors.ts';
import {fetchMessages, fetchSendMessage} from './store/messagesThunks.ts';
import Form from './components/Form/Form.tsx';
import type {IMessageMutation} from '../../types';
import ChatCard from './components/ChatCard/ChatCard.tsx';
import {Box, Typography} from '@mui/material';
import Spinner from '../../components/UI/Spinner/Spinner.tsx';
import {useEffect} from 'react';

const ChatMessagesPage = () => {
    const dispatch = useAppDispatch();
    const messages = useAppSelector(selectMessages);
    const isLoading = useAppSelector(selectFetchLoading);
    const addLoading = useAppSelector(selectAddLoading);

    useEffect(() => {
        dispatch(fetchMessages());
    }, [dispatch]);


    const onSendMessages = async (data: IMessageMutation) => {
        await dispatch(fetchSendMessage(data));

        if (messages.length > 0) {
            const lastDate = messages[messages.length - 1].datetime;
            dispatch(fetchMessages(lastDate));
        } else {
            dispatch(fetchMessages());
        }
    };

    let chat = (
        <Box>
            <Typography variant="h3" component='h3' sx={{ fontWeight: 'bold', textAlign: 'center', mb: 2 }}>Chat</Typography>
            <ChatCard items={messages} />
            <Form onSubmit={onSendMessages} submitLoading={addLoading} />
        </Box>
    );

    if (isLoading) {
        chat = (<Spinner />);
    }

    return (
        <>
            {chat}
        </>
    );
};

export default ChatMessagesPage;
