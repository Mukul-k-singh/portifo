import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { HelmetProvider } from 'react-helmet-async';
import store from './redux/store';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

function App() {
  return (
    <HelmetProvider>
      <Provider store={store}>
        <Router>
          <MainLayout>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </MainLayout>
        </Router>
      </Provider>
    </HelmetProvider>
  );
}

export default App;
