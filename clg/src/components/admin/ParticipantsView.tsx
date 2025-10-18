import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../ui/table';
import { Search, Download, QrCode, CheckCircle2, Clock } from 'lucide-react';
import { QRModal } from '../modals/QRModal';

interface Participant {
  id: string;
  name: string;
  email: string;
  eventName: string;
  eventId: string;
  eventDate: string;
  registrationId: string;
  paymentStatus: 'paid' | 'pending';
  registeredOn: string;
}

const participants: Participant[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice@college.edu',
    eventName: 'Annual Music Concert 2025',
    eventId: '1',
    eventDate: '2025-11-15',
    registrationId: 'REGABC123XYZ',
    paymentStatus: 'paid',
    registeredOn: '2025-10-01',
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob@college.edu',
    eventName: 'Tech Workshop: AI & ML',
    eventId: '2',
    eventDate: '2025-11-20',
    registrationId: 'REGDEF456UVW',
    paymentStatus: 'paid',
    registeredOn: '2025-10-02',
  },
  {
    id: '3',
    name: 'Carol Williams',
    email: 'carol@college.edu',
    eventName: 'Inter-College Sports Meet',
    eventId: '3',
    eventDate: '2025-11-25',
    registrationId: 'REGGHI789RST',
    paymentStatus: 'pending',
    registeredOn: '2025-10-03',
  },
  {
    id: '4',
    name: 'David Brown',
    email: 'david@college.edu',
    eventName: 'Cultural Fest 2025',
    eventId: '4',
    eventDate: '2025-12-01',
    registrationId: 'REGJKL012OPQ',
    paymentStatus: 'paid',
    registeredOn: '2025-10-04',
  },
  {
    id: '5',
    name: 'Emma Davis',
    email: 'emma@college.edu',
    eventName: 'Entrepreneurship Summit',
    eventId: '5',
    eventDate: '2025-12-10',
    registrationId: 'REGMNO345LMN',
    paymentStatus: 'paid',
    registeredOn: '2025-10-05',
  },
  {
    id: '6',
    name: 'Frank Wilson',
    email: 'frank@college.edu',
    eventName: 'Art Exhibition & Gallery Walk',
    eventId: '6',
    eventDate: '2025-12-15',
    registrationId: 'REGPQR678KLM',
    paymentStatus: 'pending',
    registeredOn: '2025-10-06',
  },
];

export function ParticipantsView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);

  const filteredParticipants = participants.filter((participant) => {
    const query = searchQuery.toLowerCase();
    return (
      participant.name.toLowerCase().includes(query) ||
      participant.email.toLowerCase().includes(query) ||
      participant.eventName.toLowerCase().includes(query) ||
      participant.registrationId.toLowerCase().includes(query)
    );
  });

  return (
    <div className="space-y-6">
      <Card className="border-border/50">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <CardTitle>Registered Participants</CardTitle>
              <CardDescription>View and manage all event registrations</CardDescription>
            </div>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              Export Data
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search */}
          <div className="mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search by name, email, event, or registration ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-primary/10 rounded-lg p-4 border border-primary/20">
              <div className="text-2xl mb-1">{participants.length}</div>
              <div className="text-sm text-muted-foreground">Total Registrations</div>
            </div>
            <div className="bg-green-500/10 rounded-lg p-4 border border-green-500/20">
              <div className="text-2xl mb-1">
                {participants.filter(p => p.paymentStatus === 'paid').length}
              </div>
              <div className="text-sm text-muted-foreground">Paid</div>
            </div>
            <div className="bg-yellow-500/10 rounded-lg p-4 border border-yellow-500/20">
              <div className="text-2xl mb-1">
                {participants.filter(p => p.paymentStatus === 'pending').length}
              </div>
              <div className="text-sm text-muted-foreground">Pending</div>
            </div>
          </div>

          {/* Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead>Participant</TableHead>
                  <TableHead>Event</TableHead>
                  <TableHead>Registration ID</TableHead>
                  <TableHead>Payment</TableHead>
                  <TableHead>Registered On</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredParticipants.map((participant) => (
                  <TableRow key={participant.id}>
                    <TableCell>
                      <div>
                        <div>{participant.name}</div>
                        <div className="text-sm text-muted-foreground">{participant.email}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-xs">
                        <div className="line-clamp-1">{participant.eventName}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(participant.eventDate).toLocaleDateString()}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <code className="text-xs bg-muted px-2 py-1 rounded">
                        {participant.registrationId}
                      </code>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant={participant.paymentStatus === 'paid' ? 'default' : 'outline'}
                        className="flex items-center gap-1 w-fit"
                      >
                        {participant.paymentStatus === 'paid' ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" />
                            Paid
                          </>
                        ) : (
                          <>
                            <Clock className="w-3 h-3" />
                            Pending
                          </>
                        )}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {new Date(participant.registeredOn).toLocaleDateString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedParticipant(participant)}
                        className="flex items-center gap-2"
                      >
                        <QrCode className="w-4 h-4" />
                        QR
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {filteredParticipants.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No participants found matching your search
            </div>
          )}
        </CardContent>
      </Card>

      {/* QR Modal */}
      {selectedParticipant && (
        <QRModal
          open={!!selectedParticipant}
          onClose={() => setSelectedParticipant(null)}
          registrationId={selectedParticipant.registrationId}
          event={{
            id: selectedParticipant.eventId,
            name: selectedParticipant.eventName,
            date: selectedParticipant.eventDate,
            time: '',
            location: '',
            image: '',
            description: '',
            category: '',
            capacity: 0,
            registered: 0,
          }}
        />
      )}
    </div>
  );
}
