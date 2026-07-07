'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger,
} from '@/components/ui/dialog';
import { Plus, Pencil, Trash2, Image, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { GalleryAlbum } from '@/lib/supabase';

const categories = ['Annual Day', 'Sports Day', 'Science Fair', 'Cultural Fest', 'Campus', 'Events'];

export default function GalleryAdminPage() {
  const [items, setItems] = useState<GalleryAlbum[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryAlbum | null>(null);
  const [form, setForm] = useState({ name: '', description: '', category: 'Events', cover_url: '', sort_order: 0 });

  const fetchItems = async () => {
    setLoading(true);
    const { data } = await supabase.from('gallery_albums').select('*').order('sort_order', { ascending: true });
    setItems((data as GalleryAlbum[]) || []);
    setLoading(false);
  };

  useEffect(() => { fetchItems(); }, []);

  const openAdd = () => { setEditing(null); setForm({ name: '', description: '', category: 'Events', cover_url: '', sort_order: 0 }); setDialogOpen(true); };
  const openEdit = (item: GalleryAlbum) => { setEditing(item); setForm({ name: item.name, description: item.description || '', category: item.category, cover_url: item.cover_url || '', sort_order: item.sort_order }); setDialogOpen(true); };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { ...form, cover_url: form.cover_url || null };
    if (editing) {
      const { error } = await supabase.from('gallery_albums').update({ ...payload, updated_at: new Date().toISOString() }).eq('id', editing.id);
      if (error) toast.error('Failed to update');
      else toast.success('Album updated');
    } else {
      const { error } = await supabase.from('gallery_albums').insert(payload);
      if (error) toast.error('Failed to create');
      else toast.success('Album created');
    }
    setDialogOpen(false); fetchItems();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this album and all its images?')) return;
    const { error } = await supabase.from('gallery_albums').delete().eq('id', id);
    if (error) toast.error('Failed to delete');
    else { toast.success('Deleted'); fetchItems(); }
  };

  return (
    <AdminShell title="Gallery Management">
      <div className="flex items-center justify-between mb-6">
        <p className="text-muted-foreground">Manage photo albums</p>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={openAdd} className="bg-gradient-blue-gold text-white"><Plus className="w-4 h-4 mr-2" /> Add Album</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>{editing ? 'Edit Album' : 'Add Album'}</DialogTitle></DialogHeader>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="space-y-2"><Label>Album Name</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
              <div className="space-y-2"><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={2} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Category</Label>
                  <Select value={form.category} onValueChange={(v) => setForm({ ...form, category: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-2"><Label>Sort Order</Label><Input type="number" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })} /></div>
              </div>
              <div className="space-y-2"><Label>Cover Image URL</Label><Input value={form.cover_url} onChange={(e) => setForm({ ...form, cover_url: e.target.value })} placeholder="https://..." /></div>
              <DialogFooter><Button type="submit" className="bg-gradient-blue-gold text-white">{editing ? 'Update' : 'Create'}</Button></DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      {loading ? (
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      ) : items.length === 0 ? (
        <Card className="p-12 text-center text-muted-foreground"><Image className="w-12 h-12 mx-auto mb-4 opacity-50" />No albums yet.</Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Card key={item.id} className="overflow-hidden group">
              <div className="aspect-video bg-muted relative">
                {item.cover_url ? (
                  <img src={item.cover_url} alt={item.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center"><Image className="w-12 h-12 text-muted-foreground/30" /></div>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                  <Button size="icon" variant="secondary" onClick={() => openEdit(item)}><Pencil className="w-4 h-4" /></Button>
                  <Button size="icon" variant="destructive" onClick={() => handleDelete(item.id)}><Trash2 className="w-4 h-4" /></Button>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-semibold">{item.name}</h3>
                {item.description && <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{item.description}</p>}
                <Badge variant="outline" className="mt-2">{item.category}</Badge>
              </div>
            </Card>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
