import '@ant-design/v5-patch-for-react-19';
import { createRoot } from 'react-dom/client'
import './index.css'

import {AppContextProvider} from "./context/contextApi.jsx";
import App from "./App.jsx";
import {App as AntApp} from "antd";

createRoot(document.getElementById('root')).render(
    <AppContextProvider>
            <App />
    </AppContextProvider>
)
