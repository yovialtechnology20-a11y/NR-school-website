'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { Mail, Trash2, Download, Loader2, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import type { Enquiry } from '@/lib/supabase';

const statusOptions = ['new', 'contacted', 'resolved'];
const typeOptions = ['all', 'admission', 'general', 'academic', 'transport', 'other'];

export default function EnquiriesAdminPage() {
  const [items, setItems] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
    setItems((data as Enquiry[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const updateStatus = async (id: string, status: string) => {
    const { error } = await supabase.from('enquiries').update({ status }).eq('id', id);
    if (error) toast.error('Failed to update status');
    else { toast.success('Status updated'); fetchItems(); }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this enquiry?')) return;
    const { error } = await supabase.from('enquiries').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchItems(); }
  };

  const exportCSV = () => {
    const headers = ['Name', 'Email', 'Phone', 'Type', 'Status', 'Message', 'Date'];
    const rows = filtered.map((e) => [
      e.name, e.email || '', e.phone || '', e.type, e.status, (e.message || '').replace(/,/g, ';'),
      new Date(e.created_at).toLocaleString(),
    ]);
    const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enquiries-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('CSV exported');
  };

  const filtered = items.filter((e) => {
    if (filterStatus !== 'all' && e.status !== filterStatus) return false;
    if (filterType !== 'all' && e.type !== filterType) return false;
    if (search && !e.name.toLowerCase().includes(search.toLowerCase()) && !e.email?.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AdminShell title="Enquiries Management">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <p className="text-muted-foreground">View and manage admission enquiries</p>
        <Button onClick={exportCSV} variant="outline"><Download className="w-4 h-4 mr-2" /> Export CSV</Button>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10 w-48" />
        </div>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>{typeOptions.map((t) => <SelectItem key={t} value={t}>{t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}</SelectItem>)}</SelectContent>
        </Select>
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40"><SelectValue placeholder="Status" /></SelectTrigger>
          <SelectContent>{['all', ...statusOptions].map((s) => <SelectItem key={s} value={s}>{s === 'all' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}</SelectItem>)}</SelectContent>
        </Select>
      </div>

      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : filtered.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground"><Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />No enquiries found.</Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((enq) => (
            <Card key={enq.id} className="p-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white font-bold shrink-0">{enq.name.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-semibold">{enq.name}</h3>
                    <Badge variant="outline" className="capitalize">{enq.type}</Badge>
                    <Badge variant={enq.status === 'new' ? 'default' : enq.status === 'resolved' ? 'secondary' : 'destructive'} className="capitalize">{enq.status}</Badge>
                  </div>
                  <div className="text-sm text-muted-foreground mt-1 flex flex-wrap gap-3">
                    {enq.email && <a href={`mailto:${enq.email}`} className="hover:text-primary">{enq.email}</a>}
                    {enq.phone && <span>{enq.phone}</span>}
                    <span>{new Date(enq.created_at).toLocaleDateString()}</span>
                  </div>
                  {enq.message && <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{enq.message}</p>}
                </div>
                <div className="flex flex-col gap-2 shrink-0">
                  <Select value={enq.status} onValueChange={(v) => updateStatus(enq.id, v)}>
                    <SelectTrigger className="w-32 h-8 text-xs"><SelectValue /></SelectTrigger>
                    <SelectContent>{statusOptions.map((s) => <SelectItem key={s} value={s} className="capitalize">{s}</SelectItem>)}</SelectContent>
                  </Select>
                  <Button size="icon" variant="ghost" onClick={() => handleDelete(enq.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
