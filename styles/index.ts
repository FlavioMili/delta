import '@slidev/client/styles/layouts-base.css'
import './theme.css'

// Cal Sans ships a single weight (400), so it can't go in Slidev's `fonts`
// config: that builds one multi-weight Google Fonts request, which would fail.
if (typeof document !== 'undefined' && !document.getElementById('ft-cal-sans')) {
  const link = document.createElement('link')
  link.id = 'ft-cal-sans'
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Cal+Sans&display=swap'
  document.head.appendChild(link)
}

// The Δ of the end-slide signature: just that one glyph from Inter (a few hundred bytes)
if (typeof document !== 'undefined' && !document.getElementById('ft-delta-glyph')) {
  const link = document.createElement('link')
  link.id = 'ft-delta-glyph'
  link.rel = 'stylesheet'
  link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@700&text=%CE%94&display=swap'
  document.head.appendChild(link)
}
