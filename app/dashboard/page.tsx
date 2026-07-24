import { Card } from '@/app/ui/dashboard/cards';
import LatestInvoices from '@/app/ui/dashboard/latest-invoices';
import RevenueChart from '@/app/ui/dashboard/revenue-chart';
import { lusitana } from '@/app/ui/fonts';
import { customers, invoices, revenue } from '@/app/lib/placeholder-data';
import { formatCurrency } from '@/app/lib/utils';

export default function Page() {
  const numberOfInvoices = invoices.length;
  const numberOfCustomers = customers.length;
  const totalPaidInvoices = formatCurrency(
    invoices
      .filter((invoice) => invoice.status === 'paid')
      .reduce((sum, invoice) => sum + invoice.amount, 0),
  );
  const totalPendingInvoices = formatCurrency(
    invoices
      .filter((invoice) => invoice.status === 'pending')
      .reduce((sum, invoice) => sum + invoice.amount, 0),
  );

  const latestInvoices = [...invoices]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 5)
    .map((invoice) => {
      const customer = customers.find(
        (customer) => customer.id === invoice.customer_id,
      );

      return {
        id: `${invoice.customer_id}-${invoice.date}-${invoice.amount}`,
        name: customer?.name ?? 'Unknown customer',
        email: customer?.email ?? '',
        image_url: customer?.image_url ?? '/customers/lee-robinson.png',
        amount: formatCurrency(invoice.amount),
      };
    });

  return (
    <main>
      <h1 className={`${lusitana.className} mb-4 text-xl md:text-2xl`}>
        Dashboard
      </h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card title="Collected" value={totalPaidInvoices} type="collected" />
        <Card title="Pending" value={totalPendingInvoices} type="pending" />
        <Card title="Total Invoices" value={numberOfInvoices} type="invoices" />
        <Card
          title="Total Customers"
          value={numberOfCustomers}
          type="customers"
        />
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-4 lg:grid-cols-8">
        <RevenueChart revenue={revenue} />
        <LatestInvoices latestInvoices={latestInvoices} />
      </div>
    </main>
  );
}
