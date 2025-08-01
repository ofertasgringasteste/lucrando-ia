import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { initializeTracking } from './utils/tracking'

// Initialize tracking system asynchronously
setTimeout(() => {
  initializeTracking();
}, 100);

createRoot(document.getElementById("root")!).render(<App />);
