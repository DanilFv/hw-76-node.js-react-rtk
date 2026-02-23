import {Box} from '@mui/material';
import type {IMessage} from '../../../../types';
import ChatCardItem from './ChatCardItem/ChatCardItem.tsx';
import {useEffect, useRef} from 'react';

interface Props {
    items: IMessage[];
}

const ChatCard: React.FC<Props> = ({items}) => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (containerRef.current) {
            containerRef.current.scrollTop = containerRef.current.scrollHeight;
        }
    }, [items]);

    return (
        <Box
            ref={containerRef}
            sx={{
                height: 600,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'stretch',
                gap: 1,
                p: 2,
                overflowY: 'auto',
                border: '1px solid lightgray',
                borderRadius: 4,
                mb: 2
            }}
        >
            {items.map((item) => (
                <ChatCardItem key={item.id} item={item} />
            ))}
        </Box>
    );
};

export default ChatCard;