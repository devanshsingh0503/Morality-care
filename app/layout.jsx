import './globals.css';
import document from './home-document.json';
import SiteNavbar from './components/SiteNavbar';
import ScrollToTop from './components/ScrollToTop';

export const metadata = {
  title: 'Morality Home Care',
  description:
    'Morality Home Care provides compassionate support through mental health services, youth programs, and family-focused care in Perth and beyond.',
};

function attrsToProps(attrs) {
  if (!attrs) return {};
  return Object.fromEntries(
    Object.entries(attrs).map(([key, value]) => [
      key === 'class' ? 'className' : key,
      value,
    ])
  );
}

export default function RootLayout({ children }) {
  return (
    <html {...attrsToProps(document.htmlAttrs)} suppressHydrationWarning>
      <head dangerouslySetInnerHTML={{ __html: document.head }} suppressHydrationWarning />
      <body {...attrsToProps(document.bodyAttrs)} suppressHydrationWarning>
        <SiteNavbar />
        {children}
        <ScrollToTop />
      </body>
    </html>
  );
}
