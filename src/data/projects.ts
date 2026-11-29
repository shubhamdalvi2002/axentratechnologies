import loginImg from '../assets/images/projects/fcs/login.webp';
import adminDashboardImg from '../assets/images/projects/fcs/adminlogindashboard.webp';
import adminNewSaleImg from '../assets/images/projects/fcs/adminloginnewsale.webp';
import adminSalesRecordsImg from '../assets/images/projects/fcs/adminloginssalesrecords.webp';
import adminPendingBillsImg from '../assets/images/projects/fcs/adminloginpendingbills.webp';
import adminReportsImg from '../assets/images/projects/fcs/adminloginreports.webp';
import adminProductsRatesImg from '../assets/images/projects/fcs/adminloginproductsandrates.webp';
import adminShopsDetailsImg from '../assets/images/projects/fcs/adminloginshopsdetails.webp';
import shopDashboardImg from '../assets/images/projects/fcs/shoplogindashboard.webp';
import shopNewSaleImg from '../assets/images/projects/fcs/shoploginewsale.webp';
import shopPendingBillsImg from '../assets/images/projects/fcs/shoploginpendingbills.webp';
import shopSalesRecordImg from '../assets/images/projects/fcs/shoploginsalesrecord.webp';

import finLightHomeImg from '../assets/images/projects/finnauracapital/homewithlighttheme.webp';
import finDarkHomeImg from '../assets/images/projects/finnauracapital/homewithdarktheme.webp';
import finServicesImg from '../assets/images/projects/finnauracapital/servicespage.webp';
import finContactImg from '../assets/images/projects/finnauracapital/contactpage.webp';

export type ScreenshotGroup = string;

export interface ProjectScreenshot {
  id: string;
  src: string;
  title: string;
  caption: string;
  group: ScreenshotGroup;
  alt: string;
  width: number;
  height: number;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  modules: string[];
  screenshots: ProjectScreenshot[];
  coverImage: string;
  liveUrl?: string;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'fcs-pos-management',
    slug: 'family-chicken-shop',
    title: 'Family Chicken Shop (FCS)',
    client: 'Family Chicken Shop',
    category: 'Business Management & POS Web App',
    summary:
      'A multi-shop counter billing, sales tracking, credit management, and reporting web application built with separate Admin and Shop Counter portals.',
    modules: [
      'Role-Based Login',
      'Multi-Shop Overview',
      'Customer & Hotel Billing',
      'Pending Bills & Credit Ledger',
      'Shared Products & Rates Catalog',
      'PDF & CSV Export Reports',
    ],
    coverImage: adminDashboardImg,
    screenshots: [
      {
        id: 'fcs-admin-dashboard',
        src: adminDashboardImg,
        title: 'Admin Overview Dashboard',
        caption:
          'Combined multi-shop overview displaying daily collection, weight sold in KG, bill count, monthly total, and cash/UPI/pending payment summaries.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Admin Overview Dashboard showing combined shop collections, KG sold, bills today, and payment summaries',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-new-sale',
        src: adminNewSaleImg,
        title: 'Admin New Sale & Billing',
        caption:
          'Billing interface supporting shop selection, Customer and Hotel buyer types, mobile number lookup, automatic amount-to-weight calculation, and payment modes.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Admin New Sale form with buyer selection, weight and amount calculation, and Cash/UPI/Pending options',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-sales-records',
        src: adminSalesRecordsImg,
        title: 'Admin Sales Records',
        caption:
          'Filterable transaction ledger by date presets, custom date range, bill type, shop, payment mode, product, hotel, and search query.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Admin Sales Records page with multi-criteria filters and filtered collection totals',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-pending-bills',
        src: adminPendingBillsImg,
        title: 'Admin Pending Bills',
        caption:
          'Credit tracking view across shops showing outstanding balances, partial advance payments, and settlement actions.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Admin Pending Bills view displaying shop filter and outstanding credit ledger',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-reports',
        src: adminReportsImg,
        title: 'Reports & PDF / CSV Export',
        caption:
          'Reporting console to filter bills by period, shop, buyer type, and payment mode, with Print / Save PDF, Download CSV, and monthly cleanup controls.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Admin Reports view with PDF print, CSV download, and date range selectors',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-products-rates',
        src: adminProductsRatesImg,
        title: 'Products & Rates Catalog',
        caption:
          'Centralized product catalog where items and per-KG rates are managed once and shared across every shop counter.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Products and Rates management screen with add, search, edit, and deactivate controls',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-admin-shops',
        src: adminShopsDetailsImg,
        title: 'Multi-Shop Management',
        caption:
          'Branch directory to create shops with address, city, phone, GSTIN, and counter login credentials, plus per-shop collection views and PDF exports.',
        group: 'Admin Portal',
        alt: 'Family Chicken Shop Multi-Shop Management screen showing shop creation form and active shop branches',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-shop-dashboard',
        src: shopDashboardImg,
        title: 'Shop Counter Dashboard',
        caption:
          'Branch-scoped counter overview highlighting today’s collection, KG sold, bills, monthly revenue, payment breakdown, and quick actions.',
        group: 'Shop Counter Portal',
        alt: 'Family Chicken Shop Counter Dashboard scoped to an individual branch with quick actions',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-shop-new-sale',
        src: shopNewSaleImg,
        title: 'Shop Counter New Sale',
        caption:
          'Streamlined branch POS screen for counter staff to record customer and hotel purchases with live KG and rupee calculation.',
        group: 'Shop Counter Portal',
        alt: 'Family Chicken Shop Counter New Sale screen for recording customer or hotel purchases',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-shop-sales-record',
        src: shopSalesRecordImg,
        title: 'Shop Sales Records',
        caption:
          'Branch-level sales history with date presets, customer/hotel bill filters, payment status filters, and summary totals.',
        group: 'Shop Counter Portal',
        alt: 'Family Chicken Shop Counter Sales Records page with date and payment filters',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-shop-pending-bills',
        src: shopPendingBillsImg,
        title: 'Shop Pending Bills',
        caption:
          'Branch credit counter view to track unpaid balances, apply advance payments, and mark settled bills as paid.',
        group: 'Shop Counter Portal',
        alt: 'Family Chicken Shop Counter Pending Bills table for tracking outstanding dues',
        width: 1680,
        height: 815,
      },
      {
        id: 'fcs-login',
        src: loginImg,
        title: 'Unified Sign-In Screen',
        caption:
          'Single authentication screen routing admin and individual shop counter users into their respective workspaces.',
        group: 'Authentication',
        alt: 'Family Chicken Shop unified login screen with username and password form',
        width: 1680,
        height: 815,
      },
    ],
  },
  {
    id: 'finnaura-capital-platform',
    slug: 'finnaura-capital',
    title: 'Finnaura Capital',
    client: 'Finnaura Capital',
    category: 'Financial Advisory & Wealth Platform',
    summary:
      'A financial advisory and planning web platform featuring dual light and dark themes, interactive wealth calculators, market ticker strips, and direct client inquiry flows.',
    modules: [
      'Light & Dark Theme Switching',
      'Market & Fund Ticker Strip',
      'Interactive SIP, SWP, STP & EMI Calculators',
      'Insurance & Advisory Navigation',
      'Partner & Client Login Access',
      'Direct Multi-Channel Contact Desk',
    ],
    coverImage: finLightHomeImg,
    liveUrl: 'https://finnauracapital.vercel.app/',
    screenshots: [
      {
        id: 'finnaura-home-light',
        src: finLightHomeImg,
        title: 'Home Page — Light Theme',
        caption:
          'Primary light-themed hero introducing Finnaura Capital with market ticker, Partner and Client login links, insurance navigation, and wealth advisory CTAs.',
        group: 'Home & Themes',
        alt: 'Finnaura Capital home page in light theme showing hero section, daily market update ticker, and navigation header',
        width: 1680,
        height: 822,
      },
      {
        id: 'finnaura-home-dark',
        src: finDarkHomeImg,
        title: 'Home Page — Dark Theme',
        caption:
          'Matching dark-mode experience toggled directly from the navigation bar, preserving gold brand accents, ticker visibility, and action buttons.',
        group: 'Home & Themes',
        alt: 'Finnaura Capital home page in dark theme with gold accents and daily update ticker',
        width: 1680,
        height: 822,
      },
      {
        id: 'finnaura-calculators',
        src: finServicesImg,
        title: 'Financial Calculators Suite',
        caption:
          'Interactive planning tools covering SIP, SWP, STP, Retirement, Loan EMI, and Goal estimation with sliders, breakdown cards, and market benchmark pills.',
        group: 'Calculators & Tools',
        alt: 'Finnaura Capital financial calculators screen displaying interactive SIP calculator sliders and return summary',
        width: 1680,
        height: 822,
      },
      {
        id: 'finnaura-contact',
        src: finContactImg,
        title: 'Contact & Client Advisory Desk',
        caption:
          'Dedicated contact page combining direct phone, WhatsApp, email, account onboarding shortcuts, social links, and a structured enquiry form.',
        group: 'Contact & Onboarding',
        alt: 'Finnaura Capital contact page with direct support channels and client enquiry form',
        width: 1680,
        height: 822,
      },
    ],
  },
];
