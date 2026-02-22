import {useAppDispatch, useAppSelector} from '../../app/hooks.ts';
import {
    selectAddLoading,
    selectFetchLoading,
    selectMessages
} from './store/chatMessagesSelectors.ts';
import {useEffect} from 'react';
import {fetchMessages, fetchSendMessage} from './store/messagesThunks.ts';
import Form from './components/Form/Form.tsx';
import type {IMessageMutation} from '../../types';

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
        dispatch(fetchMessages());
    }

    return (
        <>
            <Form onSubmit={onSendMessages} submitLoading={addLoading} />
        </>
    );
};

export default ChatMessagesPage;