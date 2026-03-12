const social = [
  { label: 'Instagram', href: '#' },
  { label: 'Twitter', href: '#' },
  { label: 'YouTube', href: '#' },
]

const policies = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms', href: '#' },
  { label: 'Refunds', href: '#' },
]

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-primary-600 text-white shadow-sm">TP</span>
            <p className="font-display text-lg font-bold text-slate-900">Travel Planner</p>
          </div>
          <p className="mt-3 max-w-md text-sm text-slate-600">
            Custom itineraries, premade routes, and expert travel guidance — built for modern travelers.
          </p>
          <div className="mt-6 grid gap-2 text-sm text-slate-700">
            <p><span className="font-semibold">Address:</span> 123 Explorer Street, Wander City</p>
            <p><span className="font-semibold">Phone:</span> +1 (555) 010-2026</p>
            <p><span className="font-semibold">Email:</span> hello@travelplanner.com</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Social links</p>
          <ul className="mt-3 space-y-2 text-sm">
            {social.map((s) => (
              <li key={s.label}>
                <a className="text-slate-600 hover:text-slate-900" href={s.href}>{s.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-slate-900">Policies</p>
          <ul className="mt-3 space-y-2 text-sm">
            {policies.map((p) => (
              <li key={p.label}>
                <a className="text-slate-600 hover:text-slate-900" href={p.href}>{p.label}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-200 py-6">
        <div className="mx-auto max-w-6xl px-4 text-center text-sm text-slate-500 sm:px-6">
          © {new Date().getFullYear()} Travel Planner. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

