import { Card, CardContent, CardHeader, CardTitle } from "@konvotech/sutlac/components/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@konvotech/sutlac/components/table";

const invoices = [
  { invoice: "INV001", status: "Paid", amount: "$250.00" },
  { invoice: "INV002", status: "Pending", amount: "$150.00" },
  { invoice: "INV003", status: "Unpaid", amount: "$350.00" },
];

function InvoiceRows() {
  return (
    <TableBody>
      {invoices.map((row) => (
        <TableRow key={row.invoice}>
          <TableCell className="font-medium">{row.invoice}</TableCell>
          <TableCell>{row.status}</TableCell>
          <TableCell className="text-right">{row.amount}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
}

export function TableDemo() {
  return (
    <div className="grid gap-6">
      <Table>
        <TableCaption>Recent invoices (framed, the default)</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Invoice</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Amount</TableHead>
          </TableRow>
        </TableHeader>
        <InvoiceRows />
      </Table>

      <Card>
        <CardHeader>
          <CardTitle>In a card: frame=&#123;false&#125;</CardTitle>
        </CardHeader>
        <CardContent>
          <Table frame={false}>
            <TableHeader>
              <TableRow>
                <TableHead>Invoice</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Amount</TableHead>
              </TableRow>
            </TableHeader>
            <InvoiceRows />
          </Table>
        </CardContent>
      </Card>

      <div className="rounded-lg border">
        <Table frame={false}>
          <TableHeader variant="caps">
            <TableRow>
              <TableHead>Invoice</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <InvoiceRows />
        </Table>
      </div>
    </div>
  );
}
