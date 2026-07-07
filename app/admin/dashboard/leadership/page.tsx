'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, UserCog, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { Leader } from '@/lib/supabase';

export default function LeadershipAdminPage() {
  const [items, setItems] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<Leader | null>(null);
  const [form, setForm] = useState({ name: '', role: '', message: '', photo_url: '', bio: '', sort_order: 0 });

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase.from('leadership').select('*').order('sort_order', { ascending: true });
    setItems((data as Leader[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const openAdd = () => { setEditing(null); setForm({ name: '', role: '', message: '', photo_url: '', bio: '', sort_order: 0 }); setDialogOpen(true); };
  const openEdit = (item: Leader) => { setEditing(item); setForm({ name: item.name, role: item.role, message: item.message || '', photo_url: item.photo_url || '', bio: item.bio || '', sort_order: item.sort_order }); setDialogOpen(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, message: form.message || null, photo_url: form.photo_url || null, bio: form.bio || null };
    if (editing) {
      const { error } = await supabase.from('leadership').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', editing.id);
      if (error) toast.error('Failed to update');
      else toast.success('Leadership updated');
    } else {
      const { error } = await supabase.from('leadership').insert(payload);
      if (error) toast.error('Failed to create');
      else toast.success('Leadership added');
    }
    setDialogOpen(false); fetchItems();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this leadership profile?')) return;
    const { error } = await supabase.from('leadership').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchItems(); }
  };

  return (
    <AdminShell title="Leadership Management">
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">Manage founder and leadership profiles</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="bg-gradient-blue-gold text-white"><Plus className="w-4 h-4 mr-2" /> Add Leader</Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader><DialogTitle>{editing ? 'Edit Leader' : 'Add Leader'}</DialogTitle></DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
                <div className="space-y-2"><Label>Role</Label><Input value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} required /></div>
              </div>
              <div className="space-y-2"><Label>Message</Label><Textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={4} /></div>
              <div className="space-y-2"><Label>Bio</Label><Textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} rows={3} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Photo URL</Label><Input value={form.photo_url} onChange={(e) => setForm({ ...form, photo_url: e.target.value })} placeholder="https://..." /></div>
                <div className="space-y-2"><Label>Sort Order</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
              </div>
              <DialogFooter><Button type="submit" className="bg-gradient-blue-gold text-white">{editing ? 'Update' : 'Create'}</Button></DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : items.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground"><UserCog className="w-12 h-12 mx-auto mb-4 opacity-50" />No leadership profiles yet.</Card>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item.id} className="p-4 flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-gradient-blue-gold flex items-center justify-center text-white font-bold shrink-0">{item.name.charAt(0)}</div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-sm text-primary font-medium">{item.role}</p>
                {item.message && <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{item.message}</p>}
              </div>
              <div className="flex gap-2 shrink-0">
                <Button size="icon" variant="ghost" onClick={() => openEdit(item)}><Pencil className="w-4 h-4" /></Button>
                <Button size="icon" variant="ghost" onClick={() => handleDelete(item.id)} className="text-red-500"><Trash2 className="w-4 h-4" /></Button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
