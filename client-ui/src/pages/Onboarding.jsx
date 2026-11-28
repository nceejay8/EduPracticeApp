import React, { useEffect, useState } from 'react';
import { Icon } from '@iconify/react';
import { Link, useNavigate } from 'react-router-dom';
import Avatar from '../components/Avatar';
import { useAuth } from '../contexts/AuthContext';
import { useUser } from '../contexts/UserContext';

function createAvatarSeed() {
  return `adventurer-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export default function Onboarding() {
  const auth = useAuth();
  const { user, isLoading: profileLoading } = useUser();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [examLevel, setExamLevel] = useState('');
  const [avatarSeed, setAvatarSeed] = useState(() => user.avatar || `adventurer-${auth.user?.id || 'student'}`);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (profileLoading) return;
    setName(user.fullName === 'User' ? '' : user.fullName);
    setSchoolName(user.schoolName || '');
    setExamLevel(user.examLevel || '');
    setAvatarSeed(user.avatar || `adventurer-${auth.user?.id || 'student'}`);
  }, [auth.user?.id, profileLoading, user]);

  const finishOnboarding = async (skip = false) => {
    setError('');

    if (!skip && !name.trim()) {
      setError('Please enter your name to continue.');
      return;
    }

    setLoading(true);
    try {
      let profile = {};
      if (!skip) {
        const [firstName, ...lastNameParts] = name.trim().split(/\s+/);
        profile = {
          first_name: firstName,
          last_name: lastNameParts.join(' '),
          school_name: schoolName.trim(),
          exam_level: examLevel,
          avatar_url: avatarSeed,
        };
      }

      const result = await auth.completeOnboarding(profile);
      if (!result.success) {
        throw new Error(result.error || 'We could not finish setting up your account.');
      }

      navigate('/dashboard', { replace: true });
    } catch (err) {
      setError(err?.message || 'We could not finish setting up your account. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (auth.isLoading || profileLoading) {
    return (
      <div className="min-h-screen bg-[#0B1120] flex items-center justify-center px-4">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-10 w-10 border-b-2 border-amber-400 mb-4" />
          <p className="text-gray-400">Preparing your profile…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1120] flex items-center justify-center px-4 py-8 sm:px-6">
      <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-[#111827] p-6 sm:p-8">
        <Link to="/" className="mb-7 flex items-center justify-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white">
            <Icon icon="lucide:graduation-cap" width="24" className="text-gray-900" />
          </div>
          <span className="text-xl font-bold text-white">EduPractice</span>
        </Link>

        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-amber-400">One last step</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-white">Make your profile yours</h1>
          <p className="mt-2 text-sm text-slate-400">
            Add your name and choose an avatar. School and study level are optional.
          </p>
        </div>

        {error && (
          <div role="alert" className="mb-5 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            <Icon icon="solar:danger-bold" width="18" className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form
          onSubmit={(event) => {
            event.preventDefault();
            finishOnboarding();
          }}
          className="space-y-5"
        >
          <div className="flex flex-col items-center rounded-xl border border-white/5 bg-white/[0.02] px-4 py-5">
            <Avatar name={name.trim() || 'Your avatar'} seed={avatarSeed} size={112} />
            <button
              type="button"
              onClick={() => setAvatarSeed(createAvatarSeed())}
              disabled={loading}
              className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-amber-400 disabled:opacity-50"
            >
              <Icon icon="solar:refresh-linear" width="16" />
              Try another avatar
            </button>
          </div>

          <div>
            <label htmlFor="onboarding-name" className="mb-2 block text-sm font-medium text-slate-300">
              Your name
            </label>
            <input
              id="onboarding-name"
              type="text"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="How should we address you?"
              required
              disabled={loading}
              className="min-h-11 w-full rounded-lg border border-gray-700 bg-[#1a1f2e] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="onboarding-school" className="mb-2 block text-sm font-medium text-slate-300">
                School <span className="text-slate-500">(optional)</span>
              </label>
              <input
                id="onboarding-school"
                type="text"
                autoComplete="organization"
                value={schoolName}
                onChange={(event) => setSchoolName(event.target.value)}
                placeholder="Your school"
                disabled={loading}
                className="min-h-11 w-full rounded-lg border border-gray-700 bg-[#1a1f2e] px-4 py-3 text-sm text-white placeholder-gray-500 focus:border-amber-400 focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="onboarding-level" className="mb-2 block text-sm font-medium text-slate-300">
                Study level <span className="text-slate-500">(optional)</span>
              </label>
              <select
                id="onboarding-level"
                value={examLevel}
                onChange={(event) => setExamLevel(event.target.value)}
                disabled={loading}
                className="min-h-11 w-full rounded-lg border border-gray-700 bg-[#1a1f2e] px-4 py-3 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                <option value="">Choose your level</option>
                <option value="A-Level">A-Level</option>
                <option value="UACE">UACE</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-5 py-3 text-sm font-bold text-gray-900 transition-colors hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Saving your profile…' : 'Continue to EduPractice'}
          </button>
        </form>

        <button
          type="button"
          onClick={() => finishOnboarding(true)}
          disabled={loading}
          className="mt-4 min-h-11 w-full text-sm font-medium text-slate-400 transition-colors hover:text-white disabled:opacity-50"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
