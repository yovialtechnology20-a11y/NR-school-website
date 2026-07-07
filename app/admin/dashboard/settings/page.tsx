'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { AdminShell } from '@/components/admin-shell';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Settings, Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { SiteSetting } from '@/lib/supabase';

const settingFields = [
  { key: 'hero_title', label: 'Hero Title', type: 'text' },
  { key: 'hero_subtitle', label: 'Hero Subtitle', type: 'textarea' },
  { key: 'welcome_message', label: 'Welcome Message', type: 'textarea' },
  { key: 'school_name', label: 'School Name', type: 'text' },
  { key: 'school_address', label: 'School Address', type: 'textarea' },
  { key: 'school_phone', label: 'School Phone', type: 'text' },
  { key: 'school_email', label: 'School Email', type: 'text' },
  { key: 'office_hours', label: 'Office Hours', type: 'text' },
  { key: 'whatsapp_number', label: 'WhatsApp Number', type: 'text' },
  { key: 'map_embed', label: 'Google Maps Embed URL', type: 'textarea' },
  { key: 'facebook_url', label: 'Facebook URL', type: 'text' },
  { key: 'twitter_url', label: 'Twitter URL', type: 'text' },
  { key: 'instagram_url', label: 'Instagram URL', type: 'text' },
  { key: 'youtube_url', label: 'YouTube URL', type: 'text' },
  { key: 'meta_title', label: 'Meta Title (SEO)', type: 'text' },
  { key: 'meta_description', label: 'Meta Description (SEO)', type: 'textarea' },
];

export default function SettingsAdminPage() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('site_settings').select('*');
      const map: Record<string, string> = {};
      (data as SiteSetting[] | null)?.forEach((s) => {
        if (s.value) map[s.key] = s.value;
      });
      setValues(map);
      setLoading(false);
    })();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    let errors = 0;
    for (const field of settingFields) {
      const { error } = await supabase
        .from('site_settings')
        .upsert({ key: field.key, value: values[field.key] || '', updated_at: new Date().toISOString() }, { onConflict: 'key' });
      if (error) errors++;
    }
    setSaving(false);
    if (errors > 0) toast.error(`Failed to save ${errors} settings`);
    else toast.success('Settings saved successfully');
  };

  if (loading) {
    return (
      <AdminShell title="Site Settings">
        <div className="flex justify-center py-12"><Loader2 className="w-8 h-8 animate-spin text-primary" /></div>
      </AdminShell>
    );
  }

  return (
    <AdminShell title="Site Settings">
      <p className="text-muted-foreground mb-6">Manage website content, contact info, and SEO settings</p>
      <form onSubmit={handleSave} className="space-y-6 max-w-3xl">
        <Card className="p-6">
          <h3 className="font-serif text-lg font-bold mb-4">Homepage Content</h3>
          <div className="space-y-4">
            {settingFields.slice(0, 3).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label>{field.label}</Label>
                {field.type === 'textarea' ? (
                  <Textarea value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} rows={3} />
                ) : (
                  <Input value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} />
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-serif text-lg font-bold mb-4">Contact Information</h3>
          <div className="space-y-4">
            {settingFields.slice(3, 9).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label>{field.label}</Label>
                {field.type === 'textarea' ? (
                  <Textarea value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} rows={2} />
                ) : (
                  <Input value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} />
                )}
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-serif text-lg font-bold mb-4">Social Media</h3>
          <div className="grid grid-cols-2 gap-4">
            {settingFields.slice(10, 14).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label>{field.label}</Label>
                <Input value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} />
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-serif text-lg font-bold mb-4">SEO Settings</h3>
          <div className="space-y-4">
            {settingFields.slice(14).map((field) => (
              <div key={field.key} className="space-y-2">
                <Label>{field.label}</Label>
                {field.type === 'textarea' ? (
                  <Textarea value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} rows={3} />
                ) : (
                  <Input value={values[field.key] || ''} onChange={(e) => setValues({ ...values, [field.key]: e.target.value })} />
                )}
              </div>
            ))}
          </div>
        </Card>

        <Button type="submit" className="bg-gradient-blue-gold text-white" disabled={saving}>
          {saving ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Saving...</> : <><Save className="w-4 h-4 mr-2" /> Save All Settings</>}
        </Button>
      </form>
    </AdminShell>
  );
}
