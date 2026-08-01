import ClientLayout from '@/components/printer-setup/ClientLayout';

export const metadata = {
  title: {
    default: 'Printer Setup & Offline Fix Guide | Quick Print Assists',
    template: '%s | Quick Print Assists',
  },
};

export default function PrinterSetupLayout({ children }) {
  return <ClientLayout>{children}</ClientLayout>;
}
