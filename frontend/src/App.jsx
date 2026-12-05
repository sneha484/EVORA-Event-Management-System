import EventDetails from "./pages/EventDetails";
import AIDecoration from "./pages/AIDecoration";
import Booking from "./pages/Booking";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar/Navbar";

import Home from "./pages/Home";
import EventsPage from "./pages/Events";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";

import Wedding from "./pages/Wedding";
import MarathiWedding from "./pages/MarathiWedding";
import PunjabiWedding from "./pages/PunjabiWedding";
import GujaratiWedding from "./pages/GujaratiWedding";
import SouthIndianWedding from "./pages/SouthIndianWedding";
import MuslimWedding from "./pages/MuslimWedding";
import ChristianWedding from "./pages/ChristianWedding";
import DestinationWedding from "./pages/DestinationWedding";
import CourtMarriage from "./pages/CourtMarriage";

import PackageDetails from "./pages/PackageDetails";
import BookingForm from "./pages/BookingForm";
import Payment from "./pages/Payment";

import Birthday from "./pages/Birthday";
import BirthdayPackages from "./pages/BirthdayPackages";
import BirthdayDetails from "./pages/BirthdayDetails";
import BirthdayBookingForm from "./pages/BirthdayBookingForm";

import CorporateEvents from "./pages/CorporateEvents";
import CorporatePackages from "./pages/CorporatePackages";

import Concert from "./pages/Concert";
import Festival from "./pages/Festival";
import BabyEvents from "./pages/BabyEvents";
import SpecialEvents from "./pages/SpecialEvents";

import ConcertDetails from "./pages/ConcertDetails";
import TicketBooking from "./pages/TicketBooking";

import PaymentSuccess from "./pages/PaymentSuccess";
import AIResult from "./pages/AIResult";

import Loader from "./components/Loader";
import NotFound from "./pages/NotFound";
import Contact from "./pages/Contact";
import FloatingButtons from "./components/FloatingButtons";

import Concerts from "./pages/Concerts";
import ConcertArtistDetails from "./pages/ConcertArtistDetails";
import ArtistTicketBooking from "./pages/ArtistTicketBooking";

import { useEffect, useState } from "react";

import WishlistProvider from "./context/WishlistContext";

import ServiceDetails from "./pages/ServiceDetails";
import VendorDetails from "./pages/VendorDetails";
import VendorBooking from "./pages/VendorBooking";
import VendorPayment from "./pages/VendorPayment";
import VendorBookingSuccess from "./pages/VendorBookingSuccess";

import Chat from "./pages/Chat";
import Notifications from "./pages/Notifications";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <BrowserRouter>
      <WishlistProvider>

        {/* TOP NAVBAR */}
        <Navbar />

        <Routes>

          {/* ================= HOME ================= */}

          <Route path="/" element={<Home />} />

          <Route
            path="/events"
            element={<EventsPage />}
          />

          <Route
            path="/wishlist"
            element={<Wishlist />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          {/* ================= LOGIN ================= */}

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/signup"
            element={<Signup />}
          />

          {/* ================= OTHER ================= */}

          <Route
            path="/booking"
            element={<Booking />}
          />

          <Route
            path="/ai-decoration"
            element={<AIDecoration />}
          />

          <Route
            path="/ai-result"
            element={<AIResult />}
          />

          {/* ================= WEDDING ================= */}

          <Route
            path="/wedding"
            element={<Wedding />}
          />

          <Route
            path="/marathi-wedding"
            element={<MarathiWedding />}
          />

          <Route
            path="/punjabi-wedding"
            element={<PunjabiWedding />}
          />

          <Route
            path="/gujarati-wedding"
            element={<GujaratiWedding />}
          />

          <Route
            path="/south-indian-wedding"
            element={<SouthIndianWedding />}
          />

          <Route
            path="/muslim-wedding"
            element={<MuslimWedding />}
          />

          <Route
            path="/christian-wedding"
            element={<ChristianWedding />}
          />

          <Route
            path="/destination-wedding"
            element={<DestinationWedding />}
          />

          <Route
            path="/court-marriage"
            element={<CourtMarriage />}
          />

          {/* ================= WEDDING DETAILS ================= */}

          <Route
            path="/package-details/:category/:id"
            element={<PackageDetails />}
          />

          <Route
            path="/booking-form/:category/:id"
            element={<BookingForm />}
          />

          {/* ================= BIRTHDAY ================= */}

          <Route
            path="/birthday"
            element={<Birthday />}
          />

          <Route
            path="/birthday-packages/:id"
            element={<BirthdayPackages />}
          />

          <Route
            path="/birthday-details/:id"
            element={<BirthdayDetails />}
          />

          <Route
            path="/birthday-booking/:id"
            element={<BirthdayBookingForm />}
          />

          {/* ================= CORPORATE ================= */}

          <Route
            path="/corporate"
            element={<CorporateEvents />}
          />

          <Route
            path="/corporate-packages/:id"
            element={<CorporatePackages />}
          />

          {/* ================= EVENT CONCERT ================= */}

          <Route
            path="/event-concert"
            element={<Concert />}
          />

          <Route
            path="/concert-details/:id"
            element={<ConcertDetails />}
          />

          <Route
            path="/ticket-booking/:id"
            element={<TicketBooking />}
          />

          {/* ================= PREMIUM CONCERT ================= */}

          <Route
            path="/concerts"
            element={<Concerts />}
          />

          <Route
            path="/artist-details/:id"
            element={<ConcertArtistDetails />}
          />

          <Route
            path="/artist-ticket-booking/:id"
            element={<ArtistTicketBooking />}
          />

          {/* ================= OTHER EVENTS ================= */}

          <Route
            path="/festival"
            element={<Festival />}
          />

          <Route
            path="/baby-events"
            element={<BabyEvents />}
          />

          <Route
            path="/special-events"
            element={<SpecialEvents />}
          />

          {/* ================= EVENT DETAILS ================= */}

          <Route
            path="/event/:id"
            element={<EventDetails />}
          />

          {/* ================= PAYMENT ================= */}

          <Route
            path="/payment"
            element={<Payment />}
          />

          <Route
            path="/payment-success"
            element={<PaymentSuccess />}
          />

          {/* ================= CONTACT ================= */}

          <Route
            path="/contact"
            element={<Contact />}
          />

          {/* ================= VENDOR ================= */}

          <Route
            path="/vendor-details/:id"
            element={<VendorDetails />}
          />

          <Route
            path="/service-details/:service"
            element={<ServiceDetails />}
          />

          <Route
            path="/vendor-booking/:id"
            element={<VendorBooking />}
          />

          <Route
            path="/vendor-payment/:id"
            element={<VendorPayment />}
          />

          <Route
            path="/vendor-booking-success"
            element={<VendorBookingSuccess />}
          />

          {/* ================= CHAT ================= */}

          <Route
            path="/chat"
            element={<Chat />}
          />

          {/* ================= NOTIFICATIONS ================= */}

          <Route
            path="/notifications"
            element={<Notifications />}
          />

          {/* ================= 404 ================= */}

          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

        {/* FLOATING BUTTONS */}
        <FloatingButtons />

      </WishlistProvider>
    </BrowserRouter>
  );
}

export default App;