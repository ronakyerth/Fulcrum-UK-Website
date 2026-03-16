import { useState, useEffect, useCallback } from 'react';
import { X, Download, RefreshCw, LogOut, Users, Mail, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Submission {
  id: number;
  full_name: string;
  organisation: string;
  email: string;
  contact_number: string;
  interests: string;
  message: string;
  privacy_accepted: number;
  contact_consent: number;
  submitted_at: string;
}

interface AdminDashboardProps {
  isOpen: boolean;
  token: string;
  onClose: () => void;
  onLogout: () => void;
}

export function AdminDashboard({ isOpen, token, onClose, onLogout }: AdminDashboardProps) {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const fetchSubmissions = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/submissions', {
        headers: { 'x-admin-token': token },
      });
      if (res.status === 401) { onLogout(); return; }
      const data = await res.json();
      setSubmissions(data);
    } catch {
      setError('Failed to load submissions.');
    } finally {
      setLoading(false);
    }
  }, [token, onLogout]);

  useEffect(() => {
    if (isOpen && token) fetchSubmissions();
  }, [isOpen, token, fetchSubmissions]);

  const handleDownloadCSV = () => {
    const a = document.createElement('a');
    a.href = `/api/admin/submissions/csv`;
    a.setAttribute('x-token', token);
    fetch('/api/admin/submissions/csv', { headers: { 'x-admin-token': token } })
      .then(res => res.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = `fulcrum-submissions-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        URL.revokeObjectURL(url);
      });
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        headers: { 'x-admin-token': token },
      });
    } catch { }
    localStorage.removeItem('admin_token');
    onLogout();
  };

  const formatDate = (dt: string) => {
    return new Date(dt).toLocaleString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-2 sm:p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-5xl max-h-[92vh] bg-zinc-950 rounded-2xl border border-zinc-800 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 shrink-0">
              <div>
                <h2 className="text-white font-display font-semibold text-xl">Admin Dashboard</h2>
                <p className="text-zinc-500 text-sm">Contact Form Submissions</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={fetchSubmissions}
                  disabled={loading}
                  title="Refresh"
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors disabled:opacity-50"
                >
                  <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
                </button>
                <button
                  onClick={handleDownloadCSV}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium rounded-lg transition-colors"
                >
                  <Download size={16} />
                  <span className="hidden sm:inline">Download CSV</span>
                </button>
                <button
                  onClick={handleLogout}
                  title="Logout"
                  className="p-2 text-zinc-400 hover:text-red-400 hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <LogOut size={18} />
                </button>
                <button
                  onClick={onClose}
                  className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 px-6 py-3 border-b border-zinc-900 bg-zinc-900/40 shrink-0">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <Users size={16} className="text-brand-500" />
                <span><strong className="text-white">{submissions.length}</strong> total submissions</span>
              </div>
              {submissions.length > 0 && (
                <div className="flex items-center gap-2 text-sm text-zinc-400">
                  <Calendar size={16} className="text-brand-500" />
                  <span>Latest: <strong className="text-white">{formatDate(submissions[0]?.submitted_at)}</strong></span>
                </div>
              )}
            </div>

            <div className="overflow-y-auto flex-1 p-4 sm:p-6">
              {error && (
                <div className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 mb-4">
                  {error}
                </div>
              )}

              {loading && submissions.length === 0 && (
                <div className="text-center py-16 text-zinc-500">
                  <RefreshCw size={32} className="animate-spin mx-auto mb-3 text-brand-500" />
                  <p>Loading submissions...</p>
                </div>
              )}

              {!loading && submissions.length === 0 && !error && (
                <div className="text-center py-16 text-zinc-500">
                  <Mail size={40} className="mx-auto mb-4 opacity-30" />
                  <p className="text-lg font-medium text-zinc-400">No submissions yet</p>
                  <p className="text-sm mt-1">Form submissions will appear here.</p>
                </div>
              )}

              <div className="space-y-3">
                {submissions.map((s) => (
                  <div key={s.id} className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden">
                    <button
                      className="w-full flex items-start sm:items-center justify-between gap-4 p-4 text-left hover:bg-zinc-800/50 transition-colors"
                      onClick={() => setExpandedId(expandedId === s.id ? null : s.id)}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 flex-1 min-w-0">
                        <span className="text-xs text-zinc-600 shrink-0">#{s.id}</span>
                        <span className="font-medium text-white truncate">{s.full_name}</span>
                        <span className="text-brand-400 text-sm truncate">{s.email}</span>
                        {s.organisation && <span className="text-zinc-500 text-sm truncate">{s.organisation}</span>}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-zinc-600 text-xs hidden sm:block">{formatDate(s.submitted_at)}</span>
                        {expandedId === s.id ? <ChevronUp size={16} className="text-zinc-400" /> : <ChevronDown size={16} className="text-zinc-400" />}
                      </div>
                    </button>

                    <AnimatePresence>
                      {expandedId === s.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 border-t border-zinc-800 pt-4 grid sm:grid-cols-2 gap-4">
                            <Field label="Full Name" value={s.full_name} />
                            <Field label="Organisation" value={s.organisation || '—'} />
                            <Field label="Email" value={s.email} />
                            <Field label="Contact Number" value={s.contact_number || '—'} />
                            <Field label="Submitted At" value={formatDate(s.submitted_at)} />
                            <Field label="Privacy Accepted" value={s.privacy_accepted ? 'Yes' : 'No'} />
                            <Field label="Contact Consent" value={s.contact_consent ? 'Yes' : 'No'} />
                            {s.interests && (
                              <div className="sm:col-span-2">
                                <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Interests</p>
                                <div className="flex flex-wrap gap-2">
                                  {s.interests.split('; ').map((interest, i) => (
                                    <span key={i} className="px-2 py-1 bg-brand-500/10 border border-brand-500/20 text-brand-400 text-xs rounded-full">
                                      {interest}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                            <div className="sm:col-span-2">
                              <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Message</p>
                              <p className="text-zinc-300 text-sm leading-relaxed bg-zinc-800/50 rounded-lg p-3">{s.message}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-zinc-500 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-zinc-300 text-sm">{value}</p>
    </div>
  );
}
