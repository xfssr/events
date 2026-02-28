import { describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Homepage RTL and content', () => {
  it('renders in RTL and shows Hebrew hero content', () => {
    render(<App />)

    expect(document.documentElement).toHaveAttribute('dir', 'rtl')
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('קייטרינג לאירועים')
  })

  it('keeps navigation links mapped to existing section ids', () => {
    render(<App />)
    const nav = document.getElementById('main-navigation') as HTMLElement

    expect(nav).toBeInTheDocument()

    const links = [
      { label: 'אודות', id: 'about' },
      { label: 'למה לבחור בנו', id: 'why' },
      { label: 'סוגי אירועים', id: 'events' },
      { label: 'שאלות נפוצות', id: 'faq' },
      { label: 'יצירת קשר', id: 'contact' },
    ]

    links.forEach((item) => {
      const link = within(nav).getByRole('link', { name: item.label })
      expect(link).toHaveAttribute('href', `#${item.id}`)
      expect(document.getElementById(item.id)).toBeInTheDocument()
    })
  })
})

describe('Lead generation behaviors', () => {
  it('validates required fields on contact form submit', async () => {
    const user = userEvent.setup()
    render(<App />)

    const form = document.getElementById('contact-form') as HTMLFormElement
    await user.click(within(form).getByRole('button', { name: 'שליחה' }))

    expect(screen.getByText('יש להזין שם מלא.')).toBeInTheDocument()
    expect(screen.getByText('יש להזין טלפון או כתובת מייל.')).toBeInTheDocument()
    expect(screen.getByText('יש לבחור תאריך אירוע.')).toBeInTheDocument()
    expect(screen.getByText('יש לבחור סוג אירוע.')).toBeInTheDocument()
    expect(screen.getByText('יש להזין מספר אורחים (לפחות 20).')).toBeInTheDocument()
  })

  it('exposes WhatsApp and mailto CTA links in the proper format', () => {
    render(<App />)

    const whatsappLink = screen.getAllByRole('link', { name: 'דברו איתנו בוואטסאפ' })[0]
    const mailtoLink = screen.getByRole('link', { name: 'בקשת הצעת מחיר' })

    expect(whatsappLink).toHaveAttribute('href', expect.stringMatching(/^https:\/\/wa\.me\/\d+$/))
    expect(mailtoLink).toHaveAttribute('href', expect.stringMatching(/^mailto:/))
  })

  it('toggles FAQ accordion state with proper ARIA attributes', async () => {
    const user = userEvent.setup()
    render(<App />)

    const trigger = screen.getAllByRole('button', { name: 'לאילו אזורים אתם מגיעים?' })[0]
    const panelId = trigger.getAttribute('aria-controls')
    const panel = document.getElementById(panelId ?? '') as HTMLElement

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('hidden')

    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(panel).not.toHaveAttribute('hidden')

    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(panel).toHaveAttribute('hidden')
  })
})
