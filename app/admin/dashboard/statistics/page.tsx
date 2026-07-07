'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, BarChart3, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Statistic } from '@/lib/supabase';

export default function StatisticsAdminPage() {
  const [items, setItems] = useState<Statistic[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Statistic | null>(null);
  const [form, setForm] = useState({ label: '', value: 0, icon: '', sort_order: 0 });

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase.from('statistics').select('*').order('sort_order', { ascending: true });
    setItems((data as Statistic[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const openAdd = () => { setEditing(null); setForm({ label: '', value: 0, icon: '', sort_order: 0 }); setDialogOpen(true); };
  const openEdit = (item: Statistic) => { setEditing(item); setForm({ label: item.label, value: item.value, icon: item.icon || '', sort_order: item.sort_order }); setDialogOpen(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, icon: form.icon || null };
    if (editing) {
      const { error } = await supabase.from('statistics').update(payload).eq('id', editing.id);
      if (error) toast.error('Failed to update');
      else toast.success('Statistic updated');
    } else {
      const { error } = await supabase.from('statistics').insert(payload);
      if (error) toast.error('Failed to create');
      else toast.success('Statistic added');
    }
    setDialogOpen(false); fetchItems();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this statistic?')) return;
    const { error } = await supabase.from('statistics').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchItems(); }
  };

  return (
    <AdminShell title="Statistics Management">
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">Manage homepage statistics counters</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="bg-gradient-blue-gold text-white"><Plus className="w-4 h-4 mr-2" /> Add Statistic</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit Statistic' : 'Add Statistic'}</DialogTitle></DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2"><Label>Label</Label><Input value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} placeholder="Students" required /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Value</Label><Input type="number" value={form.value} onChange={(e) => setForm({ ...form, value: parseInt(e.target.value) || 0 })} required /></div>
                <div className="space-y-2"><Label>Sort Order</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
              </div>
              <div className="space-y-2"><Label>Icon Name</Label><Input value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} placeholder="GraduationCap, Users, Trophy, etc." /></div>
              <DialogFooter><Button type="submit" className="bg-gradient-blue-gold text-white">{editing ? 'Update' : 'Create'}</Button></DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : items.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground"><BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />No statistics yet.</Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="p-5 relative group">
              <div className="text-3xl font-bold font-serif text-primary">{item.value}+</div>
              <div className="text-sm text-muted-foreground mt-1">{item.label}</div>
              {item.icon && <div className="text-xs text-muted-foreground/60 mt-1">{item.icon}</div>}
              <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button size="icon" variant="ghost" onClick={() => openEdit(item)}><Pencil className="w-3 h-3" /></Button>
                <Button size="icon" variant="ghost" onClick={() => handleDelete(item.id)} className="text-red-500"><Trash2 className="w-3 h-3" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
