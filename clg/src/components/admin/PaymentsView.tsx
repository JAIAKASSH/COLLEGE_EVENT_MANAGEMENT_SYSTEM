import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Search, Download, DollarSign, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

interface Payment {
  id: string;
  transactionId: string;
  userName: string;
  eventName: string;
  amount: number;
  status: 'completed' | 'pending' | 'failed';
  paymentMethod: string;
  date: string;
}

const payments: Payment[] = [
  {
    id: '1',
    transactionId: 'TXN001ABC',
    userName: 'Alice Johnson',
    eventName: 'Annual Music Concert 2025',
    amount: 25,
    status: 'completed',
    paymentMethod: 'Credit Card',
    date: '2025-10-01',
  },
  {
    id: '2',
    transactionId: 'TXN002DEF',
    userName: 'Bob Smith',
    eventName: 'Tech Workshop: AI & ML',
    amount: 25,
    status: 'completed',
    paymentMethod: 'Debit Card',
    date: '2025-10-02',
  },
  {
    id: '3',
    transactionId: 'TXN003GHI',
    userName: 'Carol Williams',
    eventName: 'Inter-College Sports Meet',
    amount: 25,
    status: 'pending',
    paymentMethod: 'Credit Card',
    date: '2025-10-03',
  },
  {
    id: '4',
    transactionId: 'TXN004JKL',
    userName: 'David Brown',
    eventName: 'Cultural Fest 2025',
    amount: 25,
    status: 'completed',
    paymentMethod: 'Debit Card',
    date: '2025-10-04',
  },
  {
    id: '5',
    transactionId: 'TXN005MNO',
    userName: 'Emma Davis',
    eventName: 'Entrepreneurship Summit',
    amount: 25,
    status: 'completed',
    paymentMethod: 'Credit Card',
    date: '2025-10-05',
  },
  {
    id: '6',
    transactionId: 'TXN006PQR',
    userName: 'Frank Wilson',
    eventName: 'Art Exhibition & Gallery Walk',
    amount: 25,
    status: 'failed',
    paymentMethod: 'Credit Card',
    date: '2025-10-06',
  },
];

export function PaymentsView() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPayments = payments.filter((payment) => {
    const query = searchQuery.toLowerCase();
    return (
      payment.userName.toLowerCase().includes(query) ||
      payment.eventName.toLowerCase().includes(query) ||
      payment.transactionId.toLowerCase().includes(query)
    );
  });

  const totalRevenue = payments
    .filter(p => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0);

  const getStatusIcon = (status: Payment['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-3 h-3" />;
      case 'pending':
        return <Clock className="w-3 h-3" />;
      case 'failed':
        return <AlertCircle className="w-3 h-3" />;
    }
  };

  const getStatusVariant = (status: Payment['status']) => {
    switch (status) {
      case 'completed':
        return 'default';
      case 'pending':
        return 'outline';
      case 'failed':
        return 'destructive';
    }
  };

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Payment Management</CardTitle>
              <CardDescription>Track and manage all payment transactions</CardDescription>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-lg p-4 border border-green-500/20">
              <div className="flex items-center gap-2 text-green-500 mb-2">
                <DollarSign className="w-5 h-5" />
                <span className="text-sm">Total Revenue</span>
              </div>
              <div className="text-2xl">${totalRevenue.toLocaleString()}</div>
            </div>
            <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-500/5 rounded-lg p-4 border border-yellow-500/20">
              <div className="flex items-center gap-2 text-yellow-500 mb-2">
                <Clock className="w-5 h-5" />
                <span className="text-sm">Pending</span>
              </div>
              <div className="text-2xl">${pendingAmount.toLocaleString()}</div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-4 border border-primary/20">
              <div className="flex items-center gap-2 text-primary mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span className="text-sm">Completed</span>
              </div>
              <div className="text-2xl">
                {payments.filter(p => p.status === 'completed').length}
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search by user, event, or transaction ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Transaction ID</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Event</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {payment.transactionId}
                      </code>
                    </TableCell>
                    <TableCell>{payment.userName}</TableCell>
                    <TableCell>
                      <div className="max-w-xs line-clamp-1">
                        {payment.eventName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-mono">${payment.amount.toFixed(2)}</span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-muted-foreground">
                        {payment.paymentMethod}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={getStatusVariant(payment.status)}
                        className="flex items-center gap-1 w-fit capitalize"
                      >
                        {getStatusIcon(payment.status)}
                        {payment.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(payment.date).toLocaleDateString()}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredPayments.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No payments found matching your search
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
