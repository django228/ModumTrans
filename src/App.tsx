import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './presentation/layouts/MainLayout';
import { HomePage } from './presentation/pages/Home/HomePage';
import { ParkPage } from './presentation/pages/Park/ParkPage';
import { AboutPage } from './presentation/pages/About/AboutPage';
import { HistoryPage } from './presentation/pages/History/HistoryPage';
import { ServicesPage } from './presentation/pages/Services/ServicesPage';
import { NewsPage } from './presentation/pages/News/NewsPage';
import { MediaPage } from './presentation/pages/Media/MediaPage';
import { SocialResponsibilityPage } from './presentation/pages/SocialResponsibility/SocialResponsibilityPage';
import { CareerPage } from './presentation/pages/Career/CareerPage';
import { ContactsPage } from './presentation/pages/Contacts/ContactsPage';
import { OrderPage } from './presentation/pages/Order/OrderPage';
import { ModumDigitalPage } from './presentation/pages/ModumDigital/ModumDigitalPage';
import { PolicyPage } from './presentation/pages/Policy/PolicyPage';

import './presentation/styles/global.scss';

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || undefined}>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/park" element={<ParkPage />} />
          <Route path="/company/about" element={<AboutPage />} />
          <Route path="/company/history" element={<HistoryPage />} />
          <Route path="/company/news" element={<NewsPage />} />
          <Route path="/company/massmedia" element={<MediaPage />} />
          <Route path="/company/social-responsibility" element={<SocialResponsibilityPage />} />
          <Route path="/company/modum-digital" element={<ModumDigitalPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/career/vacancy" element={<CareerPage />} />
          <Route path="/contacts/office" element={<ContactsPage />} />
          <Route path="/order" element={<OrderPage />} />
          <Route path="/policy" element={<PolicyPage />} />
          <Route path="/assessment" element={<PolicyPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
