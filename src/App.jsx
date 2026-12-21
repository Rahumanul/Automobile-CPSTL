import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { FeedbackProvider } from './context/FeedbackContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import CustomerFeedbackPage from './pages/CustomerFeedbackPage';
import InternalFeedbackPage from './pages/InternalFeedbackPage';
import ExternalFeedbackPage from './pages/ExternalFeedbackPage';
import FeedbackHistoryPage from './pages/FeedbackHistoryPage';
import DashboardPage from './pages/DashboardPage';
import ReportsPage from './pages/ReportsPage';
import AboutUsPage from './pages/AboutUsPage';
import ContactUsPage from './pages/ContactUsPage';

export default function App() {
  return (
    <LanguageProvider>
      <FeedbackProvider>
        <BrowserRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/feedback" element={<CustomerFeedbackPage />} />
              <Route path="/feedback/internal" element={<InternalFeedbackPage />} />
              <Route path="/feedback/external" element={<ExternalFeedbackPage />} />
              <Route path="/history" element={<FeedbackHistoryPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/contact" element={<ContactUsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </BrowserRouter>
      </FeedbackProvider>
    </LanguageProvider>
  );
}
