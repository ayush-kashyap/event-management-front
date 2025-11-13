
import './App.css'
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import {RoutesHome} from "./RoutesHome.jsx";
import {AppBase} from "./components/base/AppBase.jsx";
import {App as AntApp, ConfigProvider} from "antd";

function App() {

    const data = {
        borderRadius: 8,
        colorPrimary: '#4169e1',
        colorSecondary: 'rgba(65,105,225,0.93)',
        Button: {
            colorPrimary: '#4169e1',
        },
    };
    var _a, _b;

  return (
      <ConfigProvider
          theme={{
              token: {
                  colorPrimary: data.colorPrimary,
                  borderRadius: data.borderRadius,
              },
              components: {
                  Button: {
                      colorPrimary: (_a = data.Button) === null || _a === void 0 ? void 0 : _a.colorPrimary,
                      algorithm: (_b = data.Button) === null || _b === void 0 ? void 0 : _b.algorithm,
                  },
              },
          }}
      >
          <AntApp>
              <Router>
              <RoutesHome/>
          </Router>
          </AntApp>

      </ConfigProvider>
  )
}

export default App
