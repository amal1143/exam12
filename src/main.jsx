import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import Store from './state mangement/Store.jsx'

createRoot(document.getElementById('root')).render(
 <Store>
    <App />
 </Store>
)