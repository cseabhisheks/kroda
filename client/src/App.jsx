import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { SiteProvider } from './context/SiteContext';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import {
  AboutOverviewPage,
  MissionPage,
  ValuesPage,
  WhyChooseUsPage,
  ApproachPage,
  LeadershipPage,
  NetworkPage,
} from './pages/AboutPages';
import {
  AllServicesPage,
  ServiceDivisionPage,
  SubServiceDetailPage,
} from './pages/ServicesPages';
import IndustriesPage from './pages/IndustriesPage';
import { TechnologyPage, VerificationPlatformPage } from './pages/TechnologyPages';
import ClientsPage from './pages/ClientsPage';
import CareersPage from './pages/CareersPage';
import { ContactUsPage, RequestQuotePage } from './pages/ContactAndQuotePages';
import { ReportFraudPage, GrievancesPage, LegalPage } from './pages/TrustAndLegalPages';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminManagePage from './pages/AdminManagePage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <SiteProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/manage" element={<AdminManagePage />} />
            <Route path="/manage" element={<AdminManagePage />} />
          {/* 01 - Home */}
          <Route path="/" element={<HomePage />} />

          {/* 02 - About Us */}
          <Route path="/about" element={<AboutOverviewPage />} />

          {/* 03 - Our Mission */}
          <Route path="/our-mission" element={<MissionPage />} />
          <Route path="/about/mission-vision-values" element={<MissionPage />} />

          {/* 04 - Our Values */}
          <Route path="/our-values" element={<ValuesPage />} />

          {/* 05 - Our Services */}
          <Route path="/our-services" element={<AllServicesPage />} />
          <Route path="/businesses" element={<AllServicesPage />} />

          {/* 06 - Industries We Serve */}
          <Route path="/industries" element={<IndustriesPage />} />

          {/* 07 - Why Choose Us */}
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/about/why-kroda" element={<WhyChooseUsPage />} />

          {/* 08 - Our Approach */}
          <Route path="/our-approach" element={<ApproachPage />} />

          {/* 09 - Our Clients */}
          <Route path="/clients" element={<ClientsPage />} />

          {/* 10 - Careers */}
          <Route path="/careers" element={<CareersPage />} />

          {/* 11 - Contact Us */}
          <Route path="/contact" element={<ContactUsPage />} />

          {/* 12 - Request a Quote */}
          <Route path="/request-a-quote" element={<RequestQuotePage />} />

          {/* 13 - Services Dropdown (13.1 - 13.8 & all sub-services) */}
          <Route path="/services/:divisionSlug" element={<ServiceDivisionPage />} />
          <Route path="/services/:divisionSlug/:subServiceSlug" element={<SubServiceDetailPage />} />

          {/* Additional Figma Routes */}
          <Route path="/about/leadership" element={<LeadershipPage />} />
          <Route path="/about/network" element={<NetworkPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/technology/verification-platform" element={<VerificationPlatformPage />} />
          <Route path="/report-fraud" element={<ReportFraudPage />} />
          <Route path="/grievances" element={<GrievancesPage />} />

          <Route
            path="/privacy"
            element={
              <LegalPage
                title="Privacy Policy"
                summary="How Kroda Infotech Services Pvt. Ltd. collects, processes, and protects personal and KYC data."
                points={[
                  { heading: 'Data Collection & Purpose', body: 'Personal and verification data is processed strictly under client authorization and applicable Indian law.' },
                  { heading: 'Retention & Disposal', body: 'Records are retained only for contracted durations and disposed of via certified shredding or secure deletion.' },
                ]}
              />
            }
          />
          <Route
            path="/terms"
            element={
              <LegalPage
                title="Terms of Use"
                summary="Terms governing use of the Kroda Infotech website and enquiry portals."
                points={[
                  { heading: 'Scope of Information', body: 'Service descriptions are indicative; commercial deliverables are governed by executed Master Service Agreements (MSAs).' },
                  { heading: 'Corporate Identity', body: 'Kroda Infotech Services Pvt. Ltd. (CIN: U63114HR2024PTC125782), Gurgaon, Haryana.' },
                ]}
              />
            }
          />
          <Route
            path="/data-security"
            element={
              <LegalPage
                title="Data Security"
                summary="Technical and physical safeguards across our verification apps, contact centres, and Bhiwandi records facility."
                points={[
                  { heading: 'Application Controls', body: 'Our Android verification app enforces GPS stamping, gallery lock, and fake-GPS detection with encrypted transit.' },
                  { heading: 'Physical Security', body: 'Facilities operate with biometric access control, CCTV coverage, and VESDA early-warning smoke detection.' },
                ]}
              />
            }
          />
          <Route
            path="/accessibility"
            element={
              <LegalPage
                title="Accessibility"
                summary="Our commitment to accessible digital experiences."
                points={[
                  { heading: 'Standards', body: 'We design our interfaces with clear contrast, keyboard-accessible menus, and semantic HTML structure.' },
                  { heading: 'Feedback', body: 'If you encounter an accessibility barrier, please reach out via our Contact Us or Grievances page.' },
                ]}
              />
            }
          />

          {/* Fallback */}
          <Route path="*" element={<HomePage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </SiteProvider>
  );
}
