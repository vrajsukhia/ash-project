import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';
import ChatbotWidget from './components/ChatbotWidget.jsx';
import NotificationCenter from './components/NotificationCenter.jsx';
import Home from './pages/Home.jsx';
import Apply from './pages/Apply.jsx';
import Track from './pages/Track.jsx';
import Support from './pages/Support.jsx';
import Dashboard from './pages/Dashboard.jsx';
import About from './pages/About.jsx';
import HelpCenter from './pages/HelpCenter.jsx';
import Privacy from './pages/Privacy.jsx';
import Terms from './pages/Terms.jsx';
import Refund from './pages/Refund.jsx';
import Feedback from './pages/Feedback.jsx';
import NotFound from './pages/NotFound.jsx';
import Login from './pages/Login.jsx';

function App() {
  return (
    <div className="relative flex min-h-screen flex-col bg-mesh-light bg-blue-25">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-blue-50/30" aria-hidden />
      <Navbar />
      <NotificationCenter />
      <main className="relative mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-10 sm:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apply" element={<Apply />} />
          <Route path="/track" element={<Track />} />
          <Route path="/support" element={<Support />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/about" element={<About />} />
          <Route path="/help" element={<HelpCenter />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/refund" element={<Refund />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ChatbotWidget />
    </div>
  );
}

export default App;
