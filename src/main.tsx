import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './style.css';

class AppErrorBoundary extends React.Component<React.PropsWithChildren, { error: string }> {
  state = { error: '' };
  static getDerivedStateFromError(error: Error) {
    return { error: error?.message || 'Unknown application error' };
  }
  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Personal Money Manager render error:', error, info.componentStack);
  }
  render() {
    if (this.state.error) {
      return <main style={{minHeight:'100vh',display:'grid',placeItems:'center',padding:24,background:'#f4f7f5',fontFamily:'system-ui'}}>
        <section style={{maxWidth:480,width:'100%',background:'#fff',padding:24,borderRadius:16,border:'1px solid #e4ebe6'}}>
          <h2 style={{color:'#a5362c'}}>App encountered an error</h2>
          <p style={{color:'#53685c'}}>Please share this error message with support:</p>
          <pre style={{whiteSpace:'pre-wrap',overflowWrap:'anywhere',background:'#fff0ef',padding:12,borderRadius:8}}>{this.state.error}</pre>
          <button onClick={() => window.location.reload()} style={{padding:'12px 18px',background:'#176247',color:'#fff',border:0,borderRadius:8}}>Reload app</button>
        </section>
      </main>;
    }
    return this.props.children;
  }
}

window.addEventListener('error', event => console.error('Global app error:', event.error || event.message));
window.addEventListener('unhandledrejection', event => console.error('Unhandled app rejection:', event.reason));

createRoot(document.getElementById('root')!).render(
  <React.StrictMode><AppErrorBoundary><App /></AppErrorBoundary></React.StrictMode>
);
