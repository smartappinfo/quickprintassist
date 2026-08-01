import SettingsManagement from '@/components/printer-setup/SettingsManagement';

export const metadata = {
  title: 'Printer Setup Settings | Quick Print Assists',
  description: 'Manage printer setup settings and related guide preferences for the Quick Print Assists setup experience.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPrinterSettingsPage() {
  return (
    <div className="p-6">
      <SettingsManagement />
    </div>
  );
}
