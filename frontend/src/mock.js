// Mock data for CoreSY Hub Website
// This file contains temporary mock functionality that will be replaced with real backend integration

/**
 * MOCK: Contact Form Submission
 * 
 * Current Implementation:
 * - Shows success toast notification
 * - Clears form fields
 * - No actual email sending
 * 
 * Backend Integration Needed:
 * - POST /api/contact endpoint
 * - Email service integration (SendGrid, AWS SES, or SMTP)
 * - Store contact messages in MongoDB
 * - Send email to info@coresyhub.com
 * 
 * Location: /app/frontend/src/pages/Contact.js
 * Lines: handleSubmit function (lines 23-34)
 */

export const mockContactSubmission = {
  endpoint: '/api/contact',
  method: 'POST',
  description: 'Contact form submission - currently mocked with toast notification',
  requiredFields: ['name', 'email', 'subject', 'message'],
  emailTo: 'info@coresyhub.com'
};

/**
 * FEATURES THAT ARE FULLY FUNCTIONAL (No Backend Needed):
 * - Language switching (Arabic/English) - stored in localStorage
 * - All page navigation and routing
 * - Responsive design
 * - All UI components and interactions
 * - Service detail pages
 * - Platform apps showcase
 */

export const completedFeatures = [
  'Bilingual support (Arabic/English with RTL/LTR)',
  'Language persistence in localStorage',
  'Complete page routing',
  'Responsive header and footer',
  'Home page with hero section',
  'About Us page with vision, mission, values, FAQ',
  'Services overview and detail pages (7 services)',
  'Platform page with 5 apps showcase',
  'Contact form UI',
  'Careers page',
  'Privacy Policy page',
  'Terms of Use page',
  'Modern design with brand colors',
  'Cairo font for Arabic, Inter font for English'
];
