'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense, useState } from 'react'
import { login, signup } from './actions'

function LoginForm() {
    const searchParams = useSearchParams()
    const [mode, setMode] = useState<'login' | 'signup'>(
        searchParams.get('mode') === 'signup' ? 'signup' : 'login'
    )
    const [loading, setLoading] = useState(false)

    const errorMsg = searchParams.get('error')
    const successMsg = searchParams.get('success')

    return (
        <div className="flex min-h-screen flex-col items-center justify-center px-4 py-8"
            style={{ background: 'var(--background)' }}
        >
            {/* Glow */}
            <div className="pointer-events-none fixed top-0 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full opacity-15"
                style={{ background: 'radial-gradient(ellipse, var(--accent), transparent 70%)' }}
            />

            <div className="relative w-full max-w-sm rounded-2xl p-8 shadow-2xl"
                style={{
                    background: 'var(--card)',
                    border: '1px solid var(--border)',
                }}
            >
                {/* Logo */}
                <div className="text-center mb-6">
                    <Link href="/" className="inline-block no-underline">
                        <h1 className="text-2xl font-bold"
                            style={{
                                background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                            }}
                        >
                            VoxPopuli
                        </h1>
                    </Link>
                    <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
                        {mode === 'login' ? 'Welcome back' : 'Create your account'}
                    </p>
                </div>

                {/* Tab Switcher */}
                <div className="flex rounded-lg mb-6 p-1" style={{ background: 'var(--background)' }}>
                    <button
                        type="button"
                        onClick={() => setMode('login')}
                        className="flex-1 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer"
                        style={{
                            background: mode === 'login' ? 'var(--card-hover)' : 'transparent',
                            color: mode === 'login' ? 'var(--foreground)' : 'var(--muted)',
                            border: 'none',
                        }}
                    >
                        Sign In
                    </button>
                    <button
                        type="button"
                        onClick={() => setMode('signup')}
                        className="flex-1 py-2 rounded-md text-sm font-medium transition-all duration-200 cursor-pointer"
                        style={{
                            background: mode === 'signup' ? 'var(--card-hover)' : 'transparent',
                            color: mode === 'signup' ? 'var(--foreground)' : 'var(--muted)',
                            border: 'none',
                        }}
                    >
                        Sign Up
                    </button>
                </div>

                {/* Error Message */}
                {errorMsg && (
                    <div className="mb-4 rounded-lg px-3 py-2.5 text-sm"
                        style={{
                            background: 'rgba(239, 68, 68, 0.1)',
                            border: '1px solid rgba(239, 68, 68, 0.3)',
                            color: '#f87171',
                        }}
                    >
                        {errorMsg}
                    </div>
                )}

                {/* Success Message */}
                {successMsg && (
                    <div className="mb-4 rounded-lg px-3 py-2.5 text-sm"
                        style={{
                            background: 'rgba(34, 197, 94, 0.1)',
                            border: '1px solid rgba(34, 197, 94, 0.3)',
                            color: '#4ade80',
                        }}
                    >
                        {successMsg}
                    </div>
                )}

                {/* Form */}
                <form className="space-y-4"
                    onSubmit={() => setLoading(true)}
                >
                    <div>
                        <label htmlFor="email" className="block text-xs font-medium mb-1.5"
                            style={{ color: 'var(--muted)' }}
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            className="block w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all duration-200"
                            style={{
                                background: 'var(--background)',
                                border: '1px solid var(--border)',
                                color: 'var(--foreground)',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                        />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-xs font-medium mb-1.5"
                            style={{ color: 'var(--muted)' }}
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            required
                            minLength={6}
                            placeholder="Min 6 characters"
                            className="block w-full rounded-lg px-3.5 py-2.5 text-sm outline-none transition-all duration-200"
                            style={{
                                background: 'var(--background)',
                                border: '1px solid var(--border)',
                                color: 'var(--foreground)',
                            }}
                            onFocus={(e) => e.target.style.borderColor = 'var(--accent)'}
                            onBlur={(e) => e.target.style.borderColor = 'var(--border)'}
                        />
                    </div>

                    <button
                        formAction={mode === 'login' ? login : signup}
                        disabled={loading}
                        className="w-full rounded-lg py-2.5 text-sm font-semibold text-white transition-all duration-200 cursor-pointer mt-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        style={{
                            background: 'linear-gradient(135deg, var(--accent), var(--secondary))',
                        }}
                    >
                        {loading
                            ? 'Loading...'
                            : mode === 'login'
                                ? 'Sign In'
                                : 'Create Account'
                        }
                    </button>
                </form>

                <p className="mt-5 text-center text-xs" style={{ color: 'var(--muted)' }}>
                    {mode === 'login' ? (
                        <>Don&apos;t have an account?{' '}
                            <button onClick={() => setMode('signup')} className="underline cursor-pointer"
                                style={{ color: 'var(--accent)', background: 'none', border: 'none' }}>
                                Sign up
                            </button>
                        </>
                    ) : (
                        <>Already have an account?{' '}
                            <button onClick={() => setMode('login')} className="underline cursor-pointer"
                                style={{ color: 'var(--accent)', background: 'none', border: 'none' }}>
                                Sign in
                            </button>
                        </>
                    )}
                </p>
            </div>
        </div>
    )
}

export default function LoginPage() {
    return (
        <Suspense fallback={
            <div className="flex min-h-screen items-center justify-center" style={{ background: 'var(--background)', color: 'var(--muted)' }}>
                Loading...
            </div>
        }>
            <LoginForm />
        </Suspense>
    )
}
