import Home from '@/components/printer-setup/Home';

export const metadata = {
  title: 'Printer Setup & Offline Fix Guide | Quick Print Assists',
  description: 'Step-by-step printer setup and troubleshooting guide to configure your device, download drivers, connect to Wi-Fi, and resolve offline issues. Support for HP, Canon, Epson, Brother, and more.',
  keywords: [
    'printer setup',
    'download printer drivers',
    'install printer software',
    'wireless printer setup',
    'connect printer to wifi',
    'fix printer offline',
    'hp smart app setup',
    'canon print setup',
    'epson smart setup',
    'brother utility drivers',
    'printer setup assistant',
    '123 printer setup',
    'quick print assists',
  ],
  authors: [{ name: 'Quick Print Assists' }],
  creator: 'Quick Print Assists',
  publisher: 'Quick Print Assists',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: 'https://www.quickprintassists.com/setup-and-offline-fix-guide',
  },
};

export default function Page() {
  return <Home />;
}
