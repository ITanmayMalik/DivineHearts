document.getElementById('year').textContent = new Date().getFullYear()

const form = document.getElementById('tour-form')
const status = document.getElementById('form-status')
const button = form.querySelector('button')
const email = 'rekha.divinehearts@gmail.com'

form.addEventListener('submit', async (e) => {
  e.preventDefault()
  if (form.botcheck.checked) return
  button.disabled = true
  status.textContent = 'Sending…'
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    })
    const data = await res.json()
    if (!res.ok || !data.success) throw new Error(data.message)
    form.reset()
    status.textContent = 'Thank you! Your request was sent. We will reply soon.'
  } catch {
    status.textContent = ''
    const p = document.createElement('span')
    p.append('Sorry, that did not send. Please email ')
    const a = document.createElement('a')
    a.href = 'mailto:' + email
    a.textContent = email
    p.append(a, ' or call 905-226-8997.')
    status.append(p)
  } finally {
    button.disabled = false
  }
})
