(() => {
  const steps = ['증발', '응결', '강수', '지표 유출']
  const hints = [
    '바닷물이 수증기로 변하는 그림부터 찾아보세요.',
    '수증기가 모여 구름이 되는 칸을 찾아보세요.',
    '구름에서 빗방울이 떨어지는 칸을 찾아보세요.',
    '빗물이 강을 따라 바다로 돌아가는 칸을 찾아보세요.'
  ]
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
        update('다른 칸을 눌러 보세요. ' + hints[current])
        return
      }
      tile.disabled = true
      tile.textContent = tile.dataset.step
      tile.setAttribute('aria-label', tile.dataset.step + ' 정답')
      current += 1
      if (current === steps.length) {
        update(errors.size
          ? '완성했어요! 첫 시도에 ' + (steps.length - errors.size) + '칸을 맞혔어요.'
          : '네 칸 모두 한 번에 맞혔어요!')
      } else {
        update('맞았어요! ' + hints[current])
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
