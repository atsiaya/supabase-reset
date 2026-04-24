'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'
import { CSSProperties } from 'react'

export default function ResetPasswordPage() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')

  const [loading, setLoading] = useState(true)
  const [ready, setReady] = useState(false)

  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)

  // 🔐 HANDLE SUPABASE RESET FLOW
  useEffect(() => {
    const run = async () => {
      try {
        const code = searchParams.get('code')

        // ❌ NO TOKEN → UNAUTHORIZED
        if (!code) {
          setError('UNAUTHORIZED: No reset token found')
          setLoading(false)
          return
        }

        // 🔥 EXCHANGE CODE FOR SESSION
        const { error: exchangeError } =
          await supabase.auth.exchangeCodeForSession(code)

        if (exchangeError) {
          setError('Reset link expired or already used')
          setLoading(false)
          return
        }

        // ✅ VERIFY SESSION
        const { data } = await supabase.auth.getSession()

        if (!data.session) {
          setError('Authentication failed. Please request a new link.')
          setLoading(false)
          return
        }

        setReady(true)
        setLoading(false)
      } catch {
        setError('Unexpected error occurred')
        setLoading(false)
      }
    }

    run()
  }, [searchParams])

  // 🔑 UPDATE PASSWORD
  const updatePassword = async () => {
    setError(null)

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    const { error } = await supabase.auth.updateUser({
      password,
    })

    if (error) {
      setError(error.message)
      return
    }

    setSuccess('Password updated successfully!')

    setTimeout(() => {
      router.push('/')
    }, 1200)
  }

  // ⏳ LOADING STATE
  if (loading) {
    return (
      <div style={loadingStyle}>
        Verifying reset link...
      </div>
    )
  }

  // ❌ ERROR MODAL (RESPONSIVE)
  if (error) {
    return (
      <div style={overlay}>
        <div style={modal}>
          <h2 style={{ color: '#d32f2f' }}>Access Error</h2>
          <p style={{ marginTop: 10 }}>{error}</p>

          <button style={btn} onClick={() => router.replace('/')}>
            Go Home
          </button>
        </div>
      </div>
    )
  }

  if (!ready) return null

  // ✅ FORM UI
  return (
    <div style={container}>
      <div style={card}>
        <h2 style={{ marginBottom: 20 }}>Reset Password</h2>

        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={input}
        />

        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          style={input}
        />

        <button onClick={updatePassword} style={btn}>
          Update Password
        </button>

        {success && <p style={successText}>{success}</p>}
      </div>
    </div>
  )
}

//
// 🎨 STYLES (FIXED TYPESCRIPT SAFE)
//

const container: CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#f5f7fa',
  padding: 20,
}

const card: CSSProperties = {
  width: '100%',
  maxWidth: 420,
  background: '#fff',
  padding: 24,
  borderRadius: 12,
  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
}

const input: CSSProperties = {
  width: '100%',
  padding: 12,
  marginBottom: 12,
  borderRadius: 8,
  border: '1px solid #ddd',
  outline: 'none',
}

const btn: CSSProperties = {
  width: '100%',
  padding: 12,
  background: '#3F8398',
  color: '#fff',
  border: 'none',
  borderRadius: 8,
  cursor: 'pointer',
}

const overlay: CSSProperties = {
  position: 'fixed',
  inset: 0,
  background: 'rgba(0,0,0,0.6)',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
}

const modal: CSSProperties = {
  background: '#fff',
  padding: 24,
  borderRadius: 12,
  width: '100%',
  maxWidth: 360,
  textAlign: 'center',
}

const loadingStyle: CSSProperties = {
  textAlign: 'center',
  marginTop: 100,
  fontSize: 16,
  color: '#555',
}

const successText: CSSProperties = {
  marginTop: 12,
  color: 'green',
  textAlign: 'center',
}