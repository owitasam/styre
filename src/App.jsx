import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";
import Hero from "./Hero";
import CollectionDB from "./components/CollectionsDB.jsx";
import AdminDashboard from "./components/AdminDashboard";
import Shop from "./components/pages/Shop.jsx";
import About from "./components/pages/About.jsx";
import Account from "./components/pages/Account.jsx";
import Footer from "./components/Footer";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { CartProvider } from "./context/CartProvider.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <CartProvider>
        <AuthProvider>
          <Navbar />
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <CollectionDB />
                </>
              }
            />
            <Route path="/shop" element={<Shop />} />
            <Route path="/about" element={<About />} />
            <Route path="/account" element={<Account />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route
              path="*"
              element={
                <main className="flex min-h-[65vh] flex-col items-center justify-center bg-bg-primary px-6 text-center text-white">
                  <p className="mb-3 text-xs font-bold uppercase tracking-[0.3em] text-accent">
                    404 — Page not found
                  </p>
                  <h1 className="font-adineu text-4xl uppercase sm:text-5xl">
                    Lost your lane?
                  </h1>
                  <Link to="/" className="mt-6 font-semibold text-accent underline">
                    Back to home
                  </Link>
                </main>
              }
            />
          </Routes>
          <Footer />
          <CartDrawer />
        </AuthProvider>
      </CartProvider>
    </BrowserRouter>
  );
};

export default App;
