'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { supabase } from '@/lib/supabaseClient'

export default function ConfirmClient() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [status, setStatus] =
    useState<'loading' | 'success' | 'error'>('loading')

  const [message, setMessage] = useState('')

  useEffect(() => {
    const run = async () => {
      const code = searchParams.get('code')

      // ❌ no token
      if (!code) {
        setStatus('error')
        setMessage('Unauthorized: missing confirmation token')
        return
      }

      // 🔥 exchange PKCE code
      const { error } =
        await supabase.auth.exchangeCodeForSession(code)

      if (error) {
        setStatus('error')
        setMessage('Link expired or already used')
        return
      }

      setStatus('success')
      setMessage('Email successfully verified 🎉')

      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    }

    run()
  }, [searchParams, router])

  return (
    <div style={container}>
      {status === 'loading' && <Box>Verifying email...</Box>}

      {status === 'success' && (
        <Box style={{ borderColor: 'green' }}>
          <h2>✅ Success</h2>
          <p>{message}</p>
        </Box>
      )}

      {status === 'error' && (
        <Box style={{ borderColor: 'red' }}>
          <h2>❌ Error</h2>
          <p>{message}</p>

          <button onClick={() => router.push('/')}>
            Go Home
          </button>
        </Box>
      )}
    </div>
  )
}

/* styles */
const container: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  background: '#f6f6f6',
}

const Box = (props: any) => (
  <div
    style={{
      width: 420,
      background: '#fff',
      padding: 24,
      borderRadius: 12,
      textAlign: 'center',
      border: '2px solid #e5e7eb',
      ...props.style,
    }}
  >
    {props.children}
  </div>
)