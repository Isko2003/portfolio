import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { me } from '../data/personal'
import Section from './Section'
const schema = z.object({ name: z.string().trim().min(2, 'Enter your name.'), email: z.string().email('Enter a valid email address.'), message: z.string().trim().min(10, 'Write at least 10 characters.'), 'bot-field': z.string() })
type Data = z.infer<typeof schema>
export default function Contact() {
  const [status, setStatus] = useState<'idle'|'sent'|'error'>('idle')
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<Data>({ resolver: zodResolver(schema), defaultValues: { 'bot-field': '' } })
  const send = async (d: Data) => {
    setStatus('idle')
    try {
      if (import.meta.env.DEV) throw new Error('Netlify Forms needs a deployed site')
      const r = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ 'form-name': 'contact', ...d }).toString() })
      if (!r.ok) throw new Error()
      reset(); setStatus('sent')
    } catch { setStatus('error') }
  }
  return <Section id="contact" title="Let’s Build Something Meaningful."><div className="grid gap-12 md:grid-cols-2">
    <address className="flex flex-col gap-4 text-lg not-italic"><a href={`mailto:${me.email}`} className="break-all text-acid">{me.email}</a><a href={`tel:${me.phone.replace(/ /g, '')}`}>{me.phone}</a><a href={me.linkedin}>LinkedIn</a><a href={me.github}>GitHub</a></address>
    <form noValidate onSubmit={handleSubmit(send)} className="space-y-5">
      <input type="text" hidden {...register('bot-field')}/>
      {(['name','email','message'] as const).map(f => { const C = f === 'message' ? 'textarea' : 'input'; return <label key={f} className="block capitalize">{f}
        <C {...register(f)} type={f === 'email' ? 'email' : undefined} rows={5} aria-invalid={!!errors[f]} className="mt-2 block w-full rounded-lg border border-line bg-panel p-3"/>
        {errors[f] && <span role="alert" className="text-sm normal-case text-red-400">{errors[f].message}</span>}</label> })}
      <button disabled={isSubmitting} className="btn bg-acid text-bg">{isSubmitting ? 'Sending…' : 'Send message'}</button>
      <p role="status">{status === 'sent' ? 'Message sent. Thank you.' : status === 'error' ? `Message not sent. Please email ${me.email}.` : ''}</p>
    </form></div></Section>
}
