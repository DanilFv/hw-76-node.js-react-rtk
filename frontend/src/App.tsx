import './App.css';
import AppToolBar from './components/UI/AppToolBar/AppToolBar.tsx';
import {Container, Typography} from '@mui/material';
import {Route, Routes} from 'react-router-dom';
import ChatMessagesPage from './features/ChatMessages/ChatMessagesPage.tsx';

const App = () => {

  return (
    <>
        <AppToolBar />

        <main>
            <Container>
                <Routes>
                    <Route path="/" element={(<ChatMessagesPage />)} />

                    <Route path="*" element={(<Typography variant='h5' component='h5' sx={{ textAlign: 'center', fontWeight: 'bold' }}>Not Found Page.</Typography>)} />
                </Routes>
            </Container>
        </main>
    </>
  )
};

export default App
