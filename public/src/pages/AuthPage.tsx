import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, ChevronLeft } from 'lucide-react'

type AuthStep = 'signin' | 'signup'

const inputStyle = {
  backgroundColor: '#2a2a3e',
  borderRadius: '0.75rem',
  padding: '0.875rem 1rem',
  width: '100%',
  color: 'white',
  fontSize: '0.875rem',
  outline: 'none',
  border: 'none',
}

export default function AuthPage() {
  const navigate = useNavigate()
  const [step, setStep] = useState<AuthStep>('signin')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div style={{ backgroundColor: '#1a1a2e', minHeight: '100vh' }} className="w-full flex flex-col px-6 pt-12 pb-10">

        {/* Back button */}
        <button
            onClick={() => navigate('/')}
                style={{ backgroundColor: '#2a2a3e', borderRadius: '0.75rem' }}
                className="w-10 h-10 flex items-center justify-center mb-0"
            >
            <ChevronLeft size={20} className="text-white" />
        </button>

      {/* Title - large, left aligned */}
      <h1
        style={{ fontSize: '3.5rem', lineHeight: '1.1', alignSelf: 'flex-start', textAlign: 'left', fontWeight: '300', marginTop: '0.125rem', marginBottom: '1.5rem' }}
        className="text-white whitespace-pre-line"
      >
        {step === 'signin' ? 'Welcome\nBack' : 'Create\nAccount'}
      </h1>

      {/* Form label */}
      <p style={{ fontSize: '2rem' }} className="text-white/40 text-center mb-2">
        {step === 'signin' ? 'Sign In' : 'Sign Up'}
      </p>

      {/* Name field - signup only */}
      {step === 'signup' && (
        <div className="mb-3">
          <p className="text-white/50 text-xs mb-1">Name</p>
          <input type="text" placeholder="John Doe" style={inputStyle} />
        </div>
      )}

      {/* Email field */}
      <div className="mb-3">
        <p className="text-white/50 text-xs mb-1">Email</p>
        <input type="email" placeholder="johndoe@example.com" style={inputStyle} />
      </div>

      {/* Password field */}
      <div className="mb-2">
        <p className="text-white/50 text-xs mb-1">Password</p>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            style={{ ...inputStyle, paddingRight: '3rem' }}
          />
          <button
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2"
          >
            {showPassword
              ? <EyeOff size={16} className="text-white/30" />
              : <Eye size={16} className="text-white/30" />
            }
          </button>
        </div>
      </div>

      {/* Forgot password */}
      {step === 'signin' && (
        <p className="text-blue-400 text-xs text-right mt-1 mb-6">
          Forgot Password?
        </p>
      )}

      {/* Submit button */}
      <button
        onClick={() => navigate('/map')}
        style={{ backgroundColor: '#3b82f6', borderRadius: '0.875rem', padding: '1rem' }}
        className="w-full text-white font-bold text-base tracking-wide hover:opacity-90 active:scale-95 transition-all"
      >
        {step === 'signin' ? 'Sign in' : 'Continue'}
      </button>

      {/* Toggle */}
      <p className="text-white/30 text-xs text-center mt-4">
        {step === 'signin' ? (
          <>Don't have an account?{' '}
            <button onClick={() => setStep('signup')} className="text-blue-400">Sign up</button>
          </>
        ) : (
          <>Already have an account?{' '}
            <button onClick={() => setStep('signin')} className="text-blue-400">Sign in</button>
          </>
        )}
      </p>

    </div>
  )
}