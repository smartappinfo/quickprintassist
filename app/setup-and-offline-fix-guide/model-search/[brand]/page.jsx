import DynamicModelSearch from '@/components/printer-setup/DynamicModelSearch';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  return {
    title: `Printer Model Search | ${resolvedParams.brand} | Quick Print Assists`,
    description: `Find setup help, driver downloads, and troubleshooting resources for ${resolvedParams.brand} printers.`,
  };
}

export default function Page() {
  return <DynamicModelSearch />;
}
