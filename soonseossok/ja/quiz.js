(() => {
  const steps = ["蒸発", "凝結", "降水", "地表流出"]
  const hints = ["海から水蒸気が上がる絵を探しましょう。", "水蒸気が集まって雲になる絵はどれですか？", "雲から雨が降る絵を探しましょう。", "川の水が海に戻る絵を探しましょう。"]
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
        update('別の枠をタップしてください。 ' + hints[current])
        return
      }
      tile.disabled = true
      tile.textContent = tile.dataset.step
      tile.setAttribute('aria-label', tile.dataset.step + ' · 正解！')
      current += 1
      if (current === steps.length) {
        update(errors.size
          ? '一度で正解 ' + (steps.length - errors.size) + ' / 4'
          : '4つとも一度で正解です！')
      } else {
        update('正解！ ' + hints[current])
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
