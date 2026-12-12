import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { StoreProvider } from './store/StoreProvider.tsx';
import './styles/global.css';
import { NavProvider } from './navigation/navProvider.tsx';
import { ToastProvider } from './components/toast/ToastProvider.tsx';

createRoot(document.getElementById('root')!).render(
  <StoreProvider>
    <NavProvider>
      <ToastProvider>
        <App />
      </ToastProvider>
    </NavProvider>
  </StoreProvider>,
);
