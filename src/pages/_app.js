import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../context/AuthContext';
import '../styles/globals.css';

export default function App({ Component, pageProps }) {
  const getLayout = Component.getLayout || ((page) => page);

  return (
    <AuthProvider>
      {getLayout(<Component {...pageProps} />)}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#1e2538',
            color: '#e8eaf0',
            border: '1px solid #2a3450',
            borderRadius: '10px',
            fontSize: '13px',
          },
          success: { iconTheme: { primary: '#22c55e', secondary: '#1e2538' } },
          error: { iconTheme: { primary: '#ef4444', secondary: '#1e2538' } },
        }}
      />
    </AuthProvider>
  );
}
