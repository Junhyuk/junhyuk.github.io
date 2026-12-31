(() => {
  const steps = ["Evaporación", "Condensación", "Precipitación", "Escorrentía"]
  const hints = ["Busca el agua del mar que se convierte en vapor.", "¿Dónde se convierte el vapor en nubes?", "Busca la lluvia que cae de las nubes.", "Sigue el río hasta el mar."]
  const tiles = Array.from(document.querySelectorAll('.tiles button'))
  const progress = document.querySelector('.practice progress')
  const feedback = document.getElementById('feedback')
  const count = document.getElementById('count')
  const reset = document.getElementById('reset')
  const errors = new Set()
  let current = 0

  function update(text) {
    progress.value = current
    count.textContent = current + ' / ' + steps.length
    feedback.textContent = text
  }

  for (const tile of tiles) {
    tile.addEventListener('click', () => {
      if (tile.disabled || current >= steps.length) return
      if (tile.dataset.step !== steps[current]) {
        errors.add(current)
        update('Prueba con otra casilla. ' + hints[current])
        return
      }
      tile.disabled = true
      tile.textContent = tile.dataset.step
      tile.setAttribute('aria-label', tile.dataset.step + ' · ¡Correcto!')
      current += 1
      if (current === steps.length) {
        update(errors.size
          ? 'Aciertos al primer intento ' + (steps.length - errors.size) + ' / 4'
          : '¡Los cuatro correctos al primer intento!')
      } else {
        update('¡Correcto! ' + hints[current])
      }
    })
    tile.dataset.label = tile.getAttribute('aria-label')
  }

  reset.addEventListener('click', () => {
    current = 0
    errors.clear()
    for (const tile of tiles) {
      tile.disabled = false
      tile.textContent = ''
      tile.setAttribute('aria-label', tile.dataset.label)
    }
    update(hints[0])
  })
  document.querySelector('.practice').classList.add('ready')
})()
