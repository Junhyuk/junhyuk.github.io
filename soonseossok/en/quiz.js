(() => {
  const steps = ["Evaporation", "Condensation", "Precipitation", "Runoff"]
  const hints = ["Find the sea turning into water vapor.", "Where does the vapor form clouds?", "Find rain falling from the clouds.", "Follow the river back to the sea."]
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
        update('Try another box. ' + hints[current])
        return
      }
      tile.disabled = true
      tile.textContent = tile.dataset.step
      tile.setAttribute('aria-label', tile.dataset.step + ' · Correct!')
      current += 1
      if (current === steps.length) {
        update(errors.size
          ? 'Correct on the first try ' + (steps.length - errors.size) + ' / 4'
          : 'All four right on your first try!')
      } else {
        update('Correct! ' + hints[current])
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
