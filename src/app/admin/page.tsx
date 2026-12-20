'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Users,
  CheckCircle,
  MessageCircle,
  History,
  Lock,
  ArrowRight,
  RefreshCw,
  Search,
  BookMarked,
  Sparkles,
} from 'lucide-react';
import { useAccessibility } from '@/components/ui/AccessibilityProvider';

export default function AdminDashboardPage() {
  const { highContrast } = useAccessibility();
  const [analytics, setAnalytics] = useState<any | null>(null);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchFilter, setSearchFilter] = useState('');
  const [unauthorized, setUnauthorized] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    setUnauthorized(false);
    try {
      const [analyticsRes, auditRes] = await Promise.all([
        fetch('/api/admin/analytics'),
        fetch('/api/admin/audit-logs?limit=40'),
      ]);

      if (analyticsRes.status === 401 || analyticsRes.status === 403) {
        setUnauthorized(true);
        setLoading(false);
        return;
      }

      const analyticsData = await analyticsRes.json();
      const auditData = await auditRes.json();

      if (analyticsData.success) {
        setAnalytics(analyticsData.analytics);
      }
      if (auditData.success) {
        setAuditLogs(auditData.logs || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (unauthorized) {
    return (
      <div className="max-w-md mx-auto my-12 p-8 rounded-[32px] border-2 border-ink-900 bg-blush-100 text-center space-y-6 shadow-tactile-lg">
        <div className="w-16 h-16 rounded-2xl bg-coral-500 text-white mx-auto flex items-center justify-center border-2 border-ink-900">
          <Lock className="w-8 h-8" />
        </div>
        <h2 className="text-3xl font-black">Admin Access Required</h2>
        <p className="opacity-75 font-bold text-base">
          You must be signed in with an Administrator account (e.g. Aarti Didi) to view platform telemetry and audit logs.
        </p>
        <Link
          href="/login?role=admin"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cobalt-500 text-white font-black text-lg border-2 border-ink-900 shadow-tactile"
        >
          <span>Sign In as Admin</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="w-12 h-12 border-4 border-cobalt-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-base font-black">Loading BoloEnglish AI telemetry &amp; audit stream...</p>
      </div>
    );
  }

  const filteredLogs = auditLogs.filter((log) => {
    if (!searchFilter) return true;
    const term = searchFilter.toLowerCase();
    return (
      log.action.toLowerCase().includes(term) ||
      (log.user?.email && log.user.email.toLowerCase().includes(term)) ||
      log.resource.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8 py-2 max-w-6xl mx-auto">
      <div className="p-6 sm:p-8 rounded-[32px] bg-ink-900 text-white border-2 border-ink-900 shadow-tactile-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="px-3.5 py-1 rounded-full text-xs uppercase font-black tracking-wider bg-sunshine-400 text-ink-900">
            BoloEnglish AI &bull; Mentor &amp; Admin Center
          </span>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mt-2">
            Platform Telemetry &amp; Audit Stream
          </h1>
          <p className="text-base text-white/80 font-semibold">
            Real-time monitoring of learner conversation sessions, clarity scores, and security logs.
          </p>
        </div>

        <button
          type="button"
          onClick={fetchData}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sunshine-400 text-ink-900 text-sm font-black hover:bg-sunshine-300 transition-colors shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Refresh Data</span>
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="p-6 rounded-[28px] border-2 bg-sunshine-100 border-sunshine-400 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-black opacity-65">Learners</span>
            <Users className="w-5 h-5 text-coral-600" />
          </div>
          <div className="text-3xl font-black">{analytics?.totalLearners || 1}</div>
          <p className="text-xs opacity-70 font-bold mt-1">Active family learner accounts</p>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-tealbrand-50 border-tealbrand-200 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-black opacity-65">Speech Clarity Score</span>
            <CheckCircle className="w-5 h-5 text-tealbrand-600" />
          </div>
          <div className="text-3xl font-black">{analytics?.platformAccuracy || 92}%</div>
          <p className="text-xs opacity-70 font-bold mt-1">Average user response clarity</p>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-lavender-100 border-lavender-300 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-black opacity-65">Speaking Sessions</span>
            <MessageCircle className="w-5 h-5 text-cobalt-600" />
          </div>
          <div className="text-3xl font-black">{analytics?.totalSessions || 5}</div>
          <p className="text-xs opacity-70 font-bold mt-1">Across 5 Indian scenarios</p>
        </div>

        <div className="p-6 rounded-[28px] border-2 bg-blush-100 border-coral-300 shadow-card">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs uppercase font-black opacity-65">Saved Vocabulary</span>
            <BookMarked className="w-5 h-5 text-coral-500" />
          </div>
          <div className="text-3xl font-black">{analytics?.totalVocabulary || 12}</div>
          <p className="text-xs opacity-70 font-bold mt-1">Bookmarked words in शब्दकोश</p>
        </div>
      </div>

      {analytics?.topScenarios && analytics.topScenarios.length > 0 && (
        <section
          className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 ${
            highContrast ? 'bg-slate-900 border-emerald-400 text-white' : 'bg-white border-ink-900/15 shadow-card'
          }`}
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-black">Scenario Engagement Breakdown</h2>
              <p className="text-sm opacity-70 font-bold">
                Frequency of learner practice sessions across everyday Indian scenarios.
              </p>
            </div>
            <Sparkles className="w-6 h-6 text-sunshine-500" />
          </div>

          <div className="space-y-4">
            {analytics.topScenarios.map((sc: any, idx: number) => {
              const maxCount = Math.max(1, ...analytics.topScenarios.map((s: any) => s.sessionCount));
              const percentage = Math.round((sc.sessionCount / maxCount) * 100);
              const barColors = ['bg-tealbrand-500', 'bg-cobalt-500', 'bg-coral-500', 'bg-sunshine-400', 'bg-emerald-500'];

              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm font-black">
                    <span>
                      {sc.title} &bull; <span className="text-tealbrand-700">{sc.titleHindi}</span>
                    </span>
                    <span className="font-mono text-xs opacity-75">{sc.sessionCount} sessions</span>
                  </div>
                  <div className="w-full h-3.5 rounded-full bg-cream-200 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${barColors[idx % barColors.length]}`}
                      style={{ width: `${Math.max(15, percentage)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      <section
        className={`p-6 sm:p-8 rounded-[32px] border-2 space-y-6 ${
          highContrast ? 'bg-slate-900 border-emerald-400 text-white' : 'bg-white border-ink-900/15 shadow-card'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-cobalt-500" />
              <h2 className="text-2xl font-black">Audit Log Stream</h2>
            </div>
            <p className="text-sm opacity-70 font-bold">
              Immutable logging of authentication events, chat messages, and admin activities.
            </p>
          </div>

          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-50" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search audit trail..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full border-2 font-bold text-sm bg-cream-50 border-ink-900/15"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm" aria-label="Audit Log Table">
            <thead>
              <tr className="border-b-2 border-cream-200 font-black uppercase text-xs opacity-65">
                <th className="py-3 px-4">Action</th>
                <th className="py-3 px-4">User</th>
                <th className="py-3 px-4">Resource</th>
                <th className="py-3 px-4">IP Address</th>
                <th className="py-3 px-4">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200 font-semibold">
              {filteredLogs.map((log) => {
                const isAlert =
                  log.action.includes('FAILED') || log.action.includes('SECURITY');

                return (
                  <tr key={log.id} className="hover:bg-cream-50">
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-mono font-black ${
                          isAlert
                            ? 'bg-blush-100 text-coral-600'
                            : 'bg-tealbrand-50 text-tealbrand-700'
                        }`}
                      >
                        {log.action}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs">{log.user?.email || 'Anonymous'}</td>
                    <td className="py-3.5 px-4 uppercase text-xs tracking-wider opacity-75">{log.resource}</td>
                    <td className="py-3.5 px-4 font-mono text-xs opacity-75">{log.ipAddress || '127.0.0.1'}</td>
                    <td className="py-3.5 px-4 text-xs opacity-60">
                      {new Date(log.timestamp).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                      })}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
