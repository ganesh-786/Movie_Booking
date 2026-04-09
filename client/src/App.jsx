import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout.jsx';
import { BookingProvider } from './state/BookingContext.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { MovieDetailsPage } from './pages/MovieDetailsPage.jsx';
import { BookingPage } from './pages/BookingPage.jsx';
import { CheckoutPage } from './pages/CheckoutPage.jsx';
import { ConfirmationPage } from './pages/ConfirmationPage.jsx';
import { MyTicketsPage } from './pages/MyTicketsPage.jsx';
import { ProfilePage } from './pages/ProfilePage.jsx';
import { SummaryPage } from './pages/SummaryPage.jsx';

export default function App() {
  return (
    <BookingProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:id" element={<MovieDetailsPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<ConfirmationPage />} />
          <Route path="/tickets" element={<MyTicketsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/summary" element={<SummaryPage />} />
        </Routes>
      </Layout>
    </BookingProvider>
  );
}
