(() => {
  const modal = document.querySelector('dialog')
  const nav = document.querySelector('.nav')
  const menu = document.querySelector('.menu')
  function setMenu(open) {
    menu.setAttribute('aria-expanded', String(open))
    menu.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen')
    nav.classList.toggle('is-open', open)
  }
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'))
  document.addEventListener('keydown', e => {
    if(e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); menu.focus() }
  })
  document.addEventListener('click', e => {
    if(!e.target.closest('header')) setMenu(false)
  })
  const days = [...document.querySelectorAll('[data-slot]')]
  const lessons = [...document.querySelectorAll('.class-line')]
  days.forEach((day,index) => day.addEventListener('click', () => {
    days.forEach((button,i) => button.setAttribute('aria-pressed', String(i === index)))
    lessons.forEach((lesson,i) => { lesson.hidden = (i !== index) })
  }))
  const panels = JSON.parse(document.querySelector('#content').textContent)
  document.querySelectorAll('[data-panel]').forEach(el => el.addEventListener('click', () => {
    const [title,copy] = panels[el.dataset.panel]
    setMenu(false)
    modal.querySelector('h2').textContent = title
    modal.querySelector('p').textContent = copy
    modal.showModal()
  }))
  modal.querySelector('button').addEventListener('click', () => modal.close())
  modal.addEventListener('click', e => {
    const r = modal.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close()
  })
})()