import { useLanguage } from '@/i18n/Language';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { Plus, FileText, Trash2, Edit, LogOut, Sparkles, Pencil, Check, X, Eye, EyeOff, Settings, Users, Mail, RotateCcw, Archive } from 'lucide-react';


interface Form {
  id: string;
  title: string;
  description: string | null;
  is_published: boolean;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

interface SharedForm extends Form {
  role: 'editor' | 'viewer';
  status: string;
}

interface PendingInvite {
  id: string;
  form_id: string;
  form_title: string;
  role: 'editor' | 'viewer';
  invited_by_email?: string;
}

const Dashboard = () => {
  const { t, language } = useLanguage();
  const { user, profile, signOut, updateDisplayName, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const [forms, setForms] = useState<Form[]>([]);
  const [trashedForms, setTrashedForms] = useState<Form[]>([]);
  const [showTrash, setShowTrash] = useState(false);
  const [sharedForms, setSharedForms] = useState<SharedForm[]>([]);
  const [pendingInvites, setPendingInvites] = useState<PendingInvite[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [newDisplayName, setNewDisplayName] = useState('');
  const [isExiting, setIsExiting] = useState(false);

  const handleNavigateToSettings = () => {
    setIsExiting(true);
    setTimeout(() => navigate('/settings'), 300);
  };

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (user) {
      fetchForms();
      fetchSharedForms();
      fetchPendingInvites();
    }
  }, [user]);

  useEffect(() => {
    if (profile?.display_name) {
      setNewDisplayName(profile.display_name);
    }
  }, [profile]);

  const fetchForms = async () => {
    const { data, error } = await supabase
      .from('forms')
      .select('*')
      .eq('user_id', user?.id)
      .order('updated_at', { ascending: false });

    if (error) {
      toast.error(t("Failed to load forms"));
    } else {
      setForms((data || []).filter((f) => !f.deleted_at));
      setTrashedForms((data || []).filter((f) => f.deleted_at));
    }
    setLoading(false);
  };

  const fetchSharedForms = async () => {
    // First get collaborator entries for current user
    const { data: collabs, error: collabError } = await supabase
      .from('form_collaborators')
      .select('form_id, role, status')
      .or(`user_id.eq.${user?.id},email.eq.${user?.email}`)
      .eq('status', 'accepted');

    if (collabError || !collabs || collabs.length === 0) {
      return;
    }

    const formIds = collabs.map(c => c.form_id);
    
    const { data: sharedData, error: formsError } = await supabase
      .from('forms')
      .select('*')
      .in('id', formIds)
      .neq('user_id', user?.id); // Exclude own forms

    if (!formsError && sharedData) {
      const sharedWithRoles = sharedData.map(form => {
        const collab = collabs.find(c => c.form_id === form.id);
        return {
          ...form,
          role: (collab?.role || 'viewer') as 'editor' | 'viewer',
          status: collab?.status || 'pending',
        };
      });
      setSharedForms(sharedWithRoles);
    }
  };

  const fetchPendingInvites = async () => {
    const { data: pendingCollabs, error } = await supabase
      .from('form_collaborators')
      .select('id, form_id, role, status')
      .eq('email', user?.email)
      .eq('status', 'pending');

    if (error || !pendingCollabs || pendingCollabs.length === 0) {
      setPendingInvites([]);
      return;
    }

    const formIds = pendingCollabs.map(c => c.form_id);
    const { data: formsData } = await supabase
      .from('forms')
      .select('id, title')
      .in('id', formIds);

    const invites = pendingCollabs.map(collab => {
      const form = formsData?.find(f => f.id === collab.form_id);
      return {
        id: collab.id,
        form_id: collab.form_id,
        form_title: form?.title || 'Unknown Form',
        role: collab.role as 'editor' | 'viewer',
      };
    });
    setPendingInvites(invites);
  };

  const acceptInvite = async (formId: string) => {
    const { error } = await supabase
      .from('form_collaborators')
      .update({ status: 'accepted', user_id: user?.id })
      .eq('form_id', formId)
      .eq('email', user?.email);

    if (error) {
      toast.error(t("Failed to accept invite"));
    } else {
      toast.success(t("Invite accepted!"));
      fetchSharedForms();
      fetchPendingInvites();
    }
  };

  const declineInvite = async (inviteId: string) => {
    const { error } = await supabase
      .from('form_collaborators')
      .delete()
      .eq('id', inviteId);

    if (error) {
      toast.error(t("Failed to decline invite"));
    } else {
      toast.success(t("Invite declined"));
      fetchPendingInvites();
    }
  };

  const createForm = async () => {
    const { data, error } = await supabase
      .from('forms')
      .insert({ user_id: user?.id, title: 'Untitled Form' })
      .select()
      .single();

    if (error) {
      toast.error(t("Failed to create form"));
      return;
    }

    toast.success(t("Form created!"));
    navigate(`/builder/${data.id}`);
  };

  const deleteForm = async (id: string) => {
    const { error } = await supabase.from('forms').update({ deleted_at: new Date().toISOString(), is_published: false }).eq('id', id);
    if (error) {
      toast.error(t('Failed to delete form'));
    } else {
      toast.success(t('Form moved to trash'));
      fetchForms();
    }
  };

  const restoreForm = async (id: string) => {
    const { error } = await supabase.from('forms').update({ deleted_at: null }).eq('id', id);
    if (error) toast.error(t('Failed to restore form'));
    else { toast.success(t('Form restored')); fetchForms(); }
  };

  const deleteForever = async (id: string) => {
    if (!window.confirm(t('Delete this form forever? This cannot be undone.'))) return;
    const { error } = await supabase.from('forms').delete().eq('id', id);
    if (error) toast.error(t('Failed to delete form'));
    else { toast.success(t('Form deleted')); setTrashedForms((list) => list.filter((f) => f.id !== id)); }
  };

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleSaveDisplayName = async () => {
    if (!newDisplayName.trim()) {
      toast.error(t("Name cannot be empty"));
      return;
    }
    
    const { error } = await updateDisplayName(newDisplayName.trim());
    if (error) {
      toast.error(t("Failed to update name"));
    } else {
      toast.success(t("Name updated!"));
      setEditingName(false);
    }
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-foreground font-inter">{t("Loading...")}</div>
      </div>
    );
  }

  const displayName = profile?.display_name || user?.email;

  return (
    <div className={`min-h-screen bg-background transition-all duration-300 ${isExiting ? 'opacity-0 translate-x-[-20px]' : 'opacity-100 translate-x-0'}`}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <header className="glass-strong sticky top-0 z-50 border-b border-border/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-2 group"
          >
            <Sparkles className="w-7 h-7 text-primary transition-all duration-300 group-hover:scale-110" />
            <span className="text-xl font-orbitron font-bold gradient-text">CrazyForums</span>
          </button>
          <div className="flex items-center gap-4">
            {editingName ? (
              <div className="flex items-center gap-2">
                <Input
                  value={newDisplayName}
                  onChange={(e) => setNewDisplayName(e.target.value)}
                  className="w-40 h-8 text-sm bg-background/50 border-border/50"
                  autoFocus
                />
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleSaveDisplayName}>
                  <Check className="w-4 h-4 text-green-500" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setEditingName(false)}>
                  <X className="w-4 h-4 text-destructive" />
                </Button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground font-inter">{displayName}</span>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setEditingName(true)}>
                  <Pencil className="w-3 h-3 text-muted-foreground" />
                </Button>
              </div>
            )}
            <Button variant="ghost" size="sm" onClick={handleNavigateToSettings}>
              <Settings className="w-4 h-4 mr-2" />{t("Settings")}</Button>
            <Button variant="ghost" size="sm" onClick={handleSignOut}>
              <LogOut className="w-4 h-4 mr-2" />{t("Sign Out")}</Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 relative z-10">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-orbitron font-bold text-foreground">{t("My Forms")}</h1>
          <div className="flex gap-2">
          <Button variant={showTrash ? 'secondary' : 'outline'} onClick={() => setShowTrash(!showTrash)}>
            <Archive className="w-5 h-5 me-2" />{t('Trash')} ({trashedForms.length})
          </Button>
          <Button variant="glow" onClick={() => createForm()}>
            <Plus className="w-5 h-5 mr-2" />{t("Create Form")}</Button>
          </div>
        </div>


        {showTrash && (
          <section className="glass glow-border rounded-2xl p-6 mb-10 animate-fade-in" aria-label={t('Trash')}>
            <h2 className="text-xl font-orbitron font-bold text-foreground mb-1">{t('Trash')}</h2>
            <p className="text-sm text-muted-foreground mb-4">{t('Deleted forms stay here until you restore them or delete them forever.')}</p>
            {trashedForms.length === 0 ? (
              <p className="text-muted-foreground text-sm">{t('Trash is empty')}</p>
            ) : (
              <div className="space-y-3">
                {trashedForms.map((form) => (
                  <div key={form.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/50 bg-background/40 p-4">
                    <div>
                      <p className="font-semibold text-foreground">{form.title}</p>
                      <p className="text-xs text-muted-foreground">{t('Deleted on')} {new Date(form.deleted_at!).toLocaleString(language === 'he' ? 'he-IL' : 'en-US')}</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="glow" onClick={() => restoreForm(form.id)}><RotateCcw className="w-4 h-4 me-1" />{t('Restore')}</Button>
                      <Button size="sm" variant="destructive" onClick={() => deleteForever(form.id)}><Trash2 className="w-4 h-4 me-1" />{t('Delete forever')}</Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
        {forms.length === 0 ? (
          <div className="glass glow-border rounded-2xl p-12 text-center">
            <FileText className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
            <h2 className="text-xl font-orbitron font-semibold text-foreground mb-2">{t("No forms yet")}</h2>
            <p className="text-muted-foreground font-inter mb-6">{t("Create your first form to get started")}</p>
            <Button variant="glow" onClick={() => createForm()}>
              <Plus className="w-5 h-5 mr-2" />{t("Create Your First Form")}</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {forms.map((form) => (
              <div
                key={form.id}
                className="glass glow-border rounded-xl p-6 hover:bg-card/80 transition-all duration-300 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <FileText className="w-10 h-10 text-primary" />
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => navigate(`/builder/${form.id}`)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => deleteForm(form.id)}
                    >
                      <Trash2 className="w-4 h-4 text-destructive" />
                    </Button>
                  </div>
                </div>
                <h3 className="text-lg font-orbitron font-semibold text-foreground mb-2">
                  {form.title}
                </h3>
                <p className="text-sm text-muted-foreground font-inter mb-3">
                  {form.description || t("No description")}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    {form.is_published ? (
                      <span className="flex items-center gap-1 text-xs text-green-500">
                        <Eye className="w-3 h-3" />{t("Open")}</span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-muted-foreground">
                        <EyeOff className="w-3 h-3" />{t("Closed")}</span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground font-inter">
                    {new Date(form.updated_at).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pending Invites Section */}
        {pendingInvites.length > 0 && (
          <>
            <div className="flex items-center gap-3 mt-12 mb-6">
              <Mail className="w-6 h-6 text-amber-500" />
              <h2 className="text-2xl font-orbitron font-bold text-foreground">{t("Pending Invites")}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingInvites.map((invite) => (
                <div
                  key={invite.id}
                  className="glass glow-border rounded-xl p-6 border-l-4 border-l-amber-500/50"
                >
                  <div className="flex items-start justify-between mb-4">
                    <FileText className="w-10 h-10 text-amber-500/70" />
                  </div>
                  <h3 className="text-lg font-orbitron font-semibold text-foreground mb-2">
                    {invite.form_title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-inter mb-4">{t("You've been invited as")}{invite.role === "editor" ? t("an Editor") : t("a Viewer")}
                  </p>
                  <div className="flex gap-2">
                    <Button 
                      variant="glow" 
                      size="sm" 
                      className="flex-1"
                      onClick={() => acceptInvite(invite.form_id)}
                    >
                      <Check className="w-4 h-4 mr-1" />{t("Accept")}</Button>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => declineInvite(invite.id)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Shared Forms Section */}
        {sharedForms.length > 0 && (
          <>
            <div className="flex items-center gap-3 mt-12 mb-6">
              <Users className="w-6 h-6 text-primary" />
              <h2 className="text-2xl font-orbitron font-bold text-foreground">{t("Shared With Me")}</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sharedForms.map((form) => (
                <div
                  key={form.id}
                  className="glass glow-border rounded-xl p-6 hover:bg-card/80 transition-all duration-300 group border-l-4 border-l-primary/50"
                >
                  <div className="flex items-start justify-between mb-4">
                    <FileText className="w-10 h-10 text-primary/70" />
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => navigate(`/builder/${form.id}?role=${form.role}`)}
                        title={form.role === 'editor' ? 'Edit form' : 'View form'}
                      >
                        {form.role === "editor" ? (
                          <Edit className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                  <h3 className="text-lg font-orbitron font-semibold text-foreground mb-2">
                    {form.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-inter mb-3">
                    {form.description || t("No description")}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      form.role === 'editor' 
                        ? 'bg-primary/20 text-primary' 
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {form.role === "editor" ? t("Editor") : t("Viewer")}
                    </span>
                    <p className="text-xs text-muted-foreground font-inter">
                      {new Date(form.updated_at).toLocaleDateString(language === 'he' ? 'he-IL' : 'en-US')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
