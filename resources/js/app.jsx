import React from 'react';
import { createRoot } from 'react-dom/client';
import ChatApp from './components/ChatApp';

createRoot(document.getElementById('app')).render(<ChatApp />);
