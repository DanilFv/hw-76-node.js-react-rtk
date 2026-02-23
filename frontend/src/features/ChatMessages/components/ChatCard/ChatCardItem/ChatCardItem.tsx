import {Box, Typography} from '@mui/material';
import type {IMessage} from '../../../../../types';
import dayjs from 'dayjs';
import * as React from 'react';

interface Props {
    item: IMessage;
}


const ChatCardItem: React.FC<Props> = ({ item }) => {
    return (
        <Box
            sx={{
                maxWidth: '20%',
                p: 1.5,
                borderRadius: 3,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.5,
                backgroundColor: '#1976d2',
                color: 'white'
            }}
        >
            <Typography variant="body2">{item.author}</Typography>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
                {dayjs(item.datetime).fromNow()}
            </Typography>
            <Typography variant="body1" component="p" sx={{ color: 'white', fontWeight: 'medium', fontSize: '18px' }}>{item.message}</Typography>
        </Box>
    );
};

export default ChatCardItem;