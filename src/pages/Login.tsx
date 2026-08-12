import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail } from 'lucide-react'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { login } from '@/services/authApi'

interface LoginForm {
  email: string
  password: string
  remember: boolean
}

const EMPTY: LoginForm = { email: '', password: '', remember: false }

function validate(form: LoginForm): Partial<Record<keyof LoginForm, string>> {
  const errors: Partial<Record<keyof LoginForm, string>> = {}
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address'
  if (!form.password) errors.password = 'Password is required'
  return errors
}

export function Login() {
  const [form, setForm] = useState<LoginForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof LoginForm, string>>>({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const setField = <K extends keyof LoginForm>(key: K, value: LoginForm[K]) => {
    setForm((current) => ({ ...current, [key]: value }))
    setErrors((current) => ({ ...current, [key]: undefined }))
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setLoading(true)
    // Calls the auth service stub. In the backend phase this hits
    // POST /api/auth/login and stores the returned JWT.
    await login({ email: form.email, password: form.password })
    setLoading(false)
    navigate('/app')
  }

  return (
    <AuthLayout
      title="Welcome back"
      description="Sign in to your DevSpace workspace to continue."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@company.com"
          startIcon={<Mail className="size-4" />}
          value={form.email}
          onChange={(event) => setField('email', event.target.value)}
          error={errors.email}
        />

        <Input
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          startIcon={<Lock className="size-4" />}
          value={form.password}
          onChange={(event) => setField('password', event.target.value)}
          error={errors.password}
        />

        <div className="flex items-center justify-between">
          <label className="flex cursor-pointer items-center gap-2 text-sm text-muted">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) => setField('remember', event.target.checked)}
              className="size-4 rounded border-border-strong accent-primary"
            />
            Remember me
          </label>
          <Link to="/login" className="text-sm font-medium text-primary hover:text-primary-hover">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Sign In
        </Button>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Don&apos;t have an account?{' '}
        <Link to="/register" className="font-medium text-primary hover:text-primary-hover">
          Create account
        </Link>
      </p>
    </AuthLayout>
  )
}
