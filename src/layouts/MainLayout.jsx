import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

/**
 * Main layout wrapper — wraps all pages with Navbar + Footer
 */
const MainLayout = ({ children }) => {
  return (
    <div className="relative min-h-screen bg-primary">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export default MainLayout;
