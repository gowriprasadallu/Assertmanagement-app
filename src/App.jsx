import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import Dashboard from './pages/Dashboard';
import Notifications from './pages/Notifications';
import UserManagement from './pages/UserManagement';
import ErpIntegration from './pages/ErpIntegration';
import ScanningProcedure from './pages/ScanningProcedure';
import Reporting from './pages/Reporting';
import ProductDetail from './pages/ProductDetail';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Header />
        <div className="app-body">
          <Sidebar />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/users" element={<UserManagement />} />
              <Route path="/erp" element={<ErpIntegration />} />
              <Route path="/scanning" element={<ScanningProcedure />} />
              <Route path="/reporting" element={<Reporting />} />
              <Route path="/product/:id" element={<ProductDetail />} />
            </Routes>
          </main>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
