"use client";

import React from 'react';
import { usePathname, useSearchParams, useRouter } from 'next/navigation';

// Removed: Header, Footer, ScrollToTop are already rendered by layout.jsx
import UnderConstruction from '../components/common/UnderConstruction';
import HomeMain from '../components/home/HomeMain';
import AllInOne from '../components/productsCategories/all_InOne/AllInOne';
import HomePrinterSection from '../components/productsCategories/HomePrinterSection';
import OfficePrinterSection from '../components/productsCategories/OfficePrinterSection';
import LargeFormat from '../components/productsCategories/largeFormat/LargeFormat';
import InkjetPrinters from '../components/productsCategories/inkjetPrinters/InkjetPrinters';
import LaserPrinters from '../components/productsCategories/laserPrinters/LaserPrinters';
import LedPrinters from '../components/productsCategories/ledPrinters/LedPrinters';
import InkToner from '../components/productsCategories/inkToner/InkToner';
import CustomerMain from '../components/customerService/CustomerMain';
import Cart from '../components/Cart';
import Checkout from '../components/Checkout';
import OrderDetails from '../components/order/OrderDetails';
import ProfilePage from '../components/profile/ProfilePage';
import OrderHistory from '../components/profile/OrderHistory';
import BlogsMain from '../components/blogs/BlogsMain';
import ChoosingPrinterGuide from '../components/blogs/posts/ChoosingPrinterGuide';
import PrinterMaintenanceGuide from '../components/blogs/posts/PrinterMaintenanceGuide';
import SavePrintingCostsGuide from '../components/blogs/posts/SavePrintingCostsGuide';
import PrintingMistakesGuide from '../components/blogs/posts/PrintingMistakesGuide';
import SmallBusinessPrintingGuide from '../components/blogs/posts/SmallBusinessPrintingGuide';
import FAQMain from '../components/faq/FAQMain';
import ProductDetails from '../components/productsCategories/ProductDetails';
import Search from '../components/Search';
import AdminLogin from '../components/admin/Auth/AdminLogin';
import AdminDashboard from '../components/admin/Pages/AdminDashboard';
import AdminCategories from '../components/admin/Pages/AdminCategories';
import AdminProducts from '../components/admin/Pages/AdminProducts';
import AdminCustomers from '../components/admin/Pages/AdminCustomers';
import AdminOrders from '../components/admin/Pages/AdminOrders';
import AdminChat from '../components/admin/Pages/AdminChat';
import AdminAnalytics from '../components/admin/Pages/AdminAnalytics';
import AdminSettings from '../components/admin/Pages/AdminSettings';
import AdminLayout from '../components/admin/Layout/AdminLayout';

// Policy and Info Pages
import AboutMain from '../components/about/AboutMain';
import PrivacyPolicy from '../components/privacyPolicy/PrivacyPolicy';
import TermsAndConditions from '../components/TermsAndConditions';
import RefundReturnPolicy from '../components/privacyPolicy/RefundReturnPolicy';
import ReturnExchangePolicy from '../components/privacyPolicy/ReturnExchangePolicy';
import ShippingPolicy from '../components/privacyPolicy/ShippingPolicy';
import CookiePolicy from '../components/privacyPolicy/CookiePolicy';
import AccessibilityStatement from '../components/privacyPolicy/AccessibilityStatement';
import Disclaimer from '../components/privacyPolicy/Disclaimer';
import ConsumerRights from '../components/privacyPolicy/ConsumerRights';
import DoNotSellOrShare from '../components/privacyPolicy/DoNotSellOrShare';
import TrackOrder from '../components/order/TrackOrder';
import ReturnsAndExchanges from '../components/order/ReturnsAndExchanges';
import PrinterBuyingGuide from '../components/guides/PrinterBuyingGuide';
import GuidesResources from '../components/guides/GuidesResources';

export default function ClientRouter() {
  const pathname = usePathname() || '/';
  const searchParams = useSearchParams();
  const router = useRouter();

  // Normalize pathname to handle trailing slashes
  const normalizedPath = pathname.endsWith('/') && pathname !== '/' ? pathname.slice(0, -1) : pathname;

  // Simple pattern matching for dynamic routes
  if (normalizedPath === '' || normalizedPath === '/') return renderWithShell(<HomeMain />);
  if (normalizedPath === '/product-category/all-in-one-printers') return renderWithShell(<AllInOne />);
  if (normalizedPath === '/product-category/home-printer') return renderWithShell(<HomePrinterSection />);
  if (normalizedPath === '/product-category/office-printer') return renderWithShell(<OfficePrinterSection />);
  if (normalizedPath === '/product-category/large-format-printers') return renderWithShell(<LargeFormat />);
  if (normalizedPath === '/product-category/inkjet-printers') return renderWithShell(<InkjetPrinters />);
  if (normalizedPath === '/product-category/laser-printers') return renderWithShell(<LaserPrinters />);
  if (normalizedPath === '/product-category/led-printers') return renderWithShell(<LedPrinters />);
  if (normalizedPath === '/product-category/ink-toner') return renderWithShell(<InkToner />);
  if (normalizedPath === '/customer-service') return renderWithShell(<CustomerMain />);
  if (normalizedPath === '/cart') return renderWithShell(<Cart />);
  if (normalizedPath === '/checkout') return renderWithShell(<Checkout />);
  if (normalizedPath.startsWith('/order/')) {
    const id = normalizedPath.split('/')[2];
    return renderWithShell(<OrderDetails id={id} />);
  }
  if (normalizedPath === '/profile') return renderWithShell(<ProfilePage />);
  if (normalizedPath === '/profile/order-history' || normalizedPath === '/order-history') return renderWithShell(<OrderHistory />);

  if (normalizedPath === '/blogs') return renderWithShell(<BlogsMain />);
  
  if (normalizedPath.startsWith('/blogs/')) {
    const slug = normalizedPath.split('/')[2];
    const blogMap = {
      'choosing-right-printer-home-office': <ChoosingPrinterGuide />,
      'printer-maintenance-guide': <PrinterMaintenanceGuide />,
      'save-printing-costs-guide': <SavePrintingCostsGuide />,
      'top-7-printing-mistakes': <PrintingMistakesGuide />,
      'small-business-printing-essential-tools': <SmallBusinessPrintingGuide />,
    };
    if (blogMap[slug]) return renderWithShell(blogMap[slug]);
    return renderWithShell(<UnderConstruction />);
  }
  
  if (normalizedPath === '/faq') return renderWithShell(<FAQMain />);

  if (normalizedPath.startsWith('/product/')) {
    const slug = normalizedPath.split('/')[2];
    return renderWithShell(<ProductDetails productSlug={slug} />);
  }

  if (normalizedPath === '/search') {
    const query = searchParams?.get('query') || '';
    return renderWithShell(<Search initialQuery={query} />);
  }

  // Admin routes (simple handling)
  if (normalizedPath === '/admin/login') return <AdminLogin />;
  if (normalizedPath === '/admin' || normalizedPath === '/admin/dashboard') return <AdminLayout><AdminDashboard /></AdminLayout>;
  if (normalizedPath === '/admin/categories') return <AdminLayout><AdminCategories /></AdminLayout>;
  if (normalizedPath === '/admin/products') return <AdminLayout><AdminProducts /></AdminLayout>;
  if (normalizedPath === '/admin/customers') return <AdminLayout><AdminCustomers /></AdminLayout>;
  if (normalizedPath === '/admin/orders') return <AdminLayout><AdminOrders /></AdminLayout>;
  if (normalizedPath === '/admin/chat') return <AdminLayout><AdminChat /></AdminLayout>;
  if (normalizedPath === '/admin/analytics') return <AdminLayout><AdminAnalytics /></AdminLayout>;
  if (normalizedPath === '/admin/settings') return <AdminLayout><AdminSettings /></AdminLayout>;

  // Static pages mapped to actual components
  const staticMap = {
    '/about': AboutMain,
    '/privacy-policy': PrivacyPolicy,
    '/terms-and-conditions': TermsAndConditions,
    '/refund-return-policy': RefundReturnPolicy,
    '/return-exchange-policy': ReturnExchangePolicy,
    '/shipping-policy': ShippingPolicy,
    '/cookie-policy': CookiePolicy,
    '/accessibility-statement': AccessibilityStatement,
    '/disclaimer': Disclaimer,
    '/consumer-rights': ConsumerRights,
    '/do-not-sell-or-share-my-personal-information': DoNotSellOrShare,
    '/track-order': TrackOrder,
    '/returns-exchanges': ReturnsAndExchanges,
    '/help-center': FAQMain,
    '/printer-buying-guide': PrinterBuyingGuide,
    '/guides-resources': GuidesResources,
  };

  if (staticMap[normalizedPath]) return renderWithShell(React.createElement(staticMap[normalizedPath]));

  return renderWithShell(<UnderConstruction />);

  function renderWithShell(node) {
    // layout.jsx already provides Header, ScrollToTop, Footer - just return the page content
    return node;
  }
}
