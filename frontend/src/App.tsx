
import { ChatWidget } from './components/ChatWidget';
import './index.css';

function App() {
  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      height: '100vh',
      textAlign: 'center',
      padding: '20px'
    }}>
      <h1 style={{ fontSize: '3rem', marginBottom: '16px', color: '#111' }}>SpurStore</h1>
      <p style={{ fontSize: '1.2rem', color: '#666', maxWidth: '600px' }}>
        Welcome to our demo store. If you have any questions about shipping, returns, or our support hours, just click the chat bubble in the bottom right!
      </p>
      
      <ChatWidget />
    </div>
  );
}

export default App;
