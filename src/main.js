document.getElementById('year').textContent = new Date().getFullYear()

document.getElementById('tour-form').addEventListener('submit', (e) => {
  e.preventDefault()
  const f = new FormData(e.target)
  const body = [
    `Hello, I would like to book a tour of Divine Hearts.`,
    ``,
    `Name: ${f.get('parent')}`,
    `Child's age: ${f.get('age')}`,
    `Preferred start date: ${f.get('start')}`,
    ``,
    f.get('message'),
  ].join('\r\n')
  location.href = `mailto:rekha.divinehearts@gmail.com?subject=${encodeURIComponent('Tour request')}&body=${encodeURIComponent(body)}`
})
