import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './components/LanguageContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { OfficePage } from './components/OfficePage';
import { AdminPanel } from './components/AdminPanel';
import { Toaster } from './components/ui/sonner';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-background flex flex-col font-sans">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/office/mayor" element={<OfficePage officeKey="mayor" />} />
              <Route path="/office/finance" element={<OfficePage officeKey="finance" />} />
              <Route path="/office/land" element={<OfficePage officeKey="land" />} />
              <Route path="/office/trade" element={<OfficePage officeKey="trade" />} />
              <Route path="/office/health" element={<OfficePage officeKey="health" />} />
              <Route path="/admin" element={<AdminPanel />} />
            </Routes>
          </main>
          <Footer />
          <Toaster position="top-center" />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;
