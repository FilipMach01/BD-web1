import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Nastenka } from './pages/Nastenka';
import { Kontakty } from './pages/Kontakty';
import { ZakladniInfo } from './pages/ZakladniInfo';
import { Admin } from './pages/Admin';
import { AuthProvider } from './context/AuthContext';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/nastenka" element={<Nastenka />} />
            <Route path="/kontakty" element={<Kontakty />} />
            <Route path="/zakladni-info" element={<ZakladniInfo />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </Router>
    </AuthProvider>
  );
}
