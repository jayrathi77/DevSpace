import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Lock, Mail, User } from 'lucide-react'
import { AuthLayout } from '@/components/auth/AuthLayout'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { register } from '@/services/authApi'

interface RegisterForm {
  name: string
  email: string
  password: string
  confirmPassword: string
}

const EMPTY: RegisterForm = { name: '', email: '', password: '', confirmPassword: '' }

function validate(form: RegisterForm): Partial<Record<keyof RegisterForm, string>> {
  const errors: Partial<Record<keyof RegisterForm, string>> = {}
  if (!form.name.trim()) errors.name = 'Full name is required'
  else if (form.name.trim().length < 2) errors.name = 'Name must be at least 2 characters'
  if (!form.email.trim()) errors.email = 'Email is required'
  else if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'Enter a valid email address'
  if (!form.password) errors.password = 'Password is required'
  else if (form.password.length < 8) errors.password = 'Password must be at least 8 characters'
  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (form.confirmPassword !== form.password) errors.confirmPassword = 'Passwords do not match'
  return errors
}

export function Register() {
  const [form, setForm] = useState<RegisterForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterForm, string>>>({})
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const setField = <K extends keyof RegisterForm>(key: K, value: RegisterForm[K]) => {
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
    // POST /api/auth/register and stores the returned JWT.
    await register({ name: form.name, email: form.email, password: form.password })
    setLoading(false)
    navigate('/app')
  }

  return (
    <AuthLayout
      title="Create your workspace"
      description="Start building with your team's knowledge in minutes."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <Input
          label="Full name"
          name="name"
          autoComplete="name"
          placeholder="Jane Doe"
          startIcon={<User className="size-4" />}
          value={form.name}
          onChange={(event) => setField('name', event.target.value)}
          error={errors.name}
        />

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

        <div className="grid gap-5 sm:grid-cols-2">
          <Input
            label="Password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            startIcon={<Lock className="size-4" />}
            hint="At least 8 characters"
            value={form.password}
            onChange={(event) => setField('password', event.target.value)}
            error={errors.password}
          />

          <Input
            label="Confirm password"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            startIcon={<Lock className="size-4" />}
            value={form.confirmPassword}
            onChange={(event) => setField('confirmPassword', event.target.value)}
            error={errors.confirmPassword}
          />
        </div>

        <Button type="submit" size="lg" className="w-full" loading={loading}>
          Create Account
        </Button>

        <p className="text-xs leading-relaxed text-muted">
          By creating an account you agree to the DevSpace Terms of Service and Privacy Policy.
        </p>
      </form>

      <p className="mt-8 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-medium text-primary hover:text-primary-hover">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
