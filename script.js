function init() {

  const foods = ['🍞', '🌾', '🥖', '🥐']

  const pandaFace = document.querySelector('.panda_face')
  const button = document.querySelector('.wrapper button')
  const cover = document.querySelector('.cover')
  const spray = document.querySelector('.spray')

  let pos = pandaFace.getBoundingClientRect()
  let canClick = true
  let clickCount = 0
  let gameOver = false

  const foodIntervals = []

  // Move gluten particles

  const moveFood = target => {
    if (gameOver) return

    target.style.transition = '10s'

    const randomTop = Math.ceil(Math.random() * 100)

    target.style.zIndex = randomTop
    target.style.top = `${randomTop}%`
    target.style.left = `${Math.ceil(Math.random() * 100)}%`
  }

  // Create gluten particles

  const createFood = () => {
    if (gameOver) return

    const food = document.createElement('div')

    food.classList.add('panda')

    food.textContent =
      foods[Math.floor(Math.random() * foods.length)]

    food.style.top =
      `${pos.y + pos.height / 2 - 22 + 40}px`

    food.style.left =
      `${pos.x + pos.width / 2 - 22 - 60}px`

    cover.appendChild(food)

    setTimeout(() => {
      if (gameOver) return

      food.style.left =
        `${pos.x > 500 ? pos.x - 500 : 50}px`
    }, 40)

    setTimeout(() => {
      if (gameOver) return

      moveFood(food)

      const interval = setInterval(() => {
        moveFood(food)
      }, 4000)

      foodIntervals.push(interval)

    }, 2000)
  }

  // Knife cutting animation

  const trigger = () => {

    if (!canClick || gameOver) return

    canClick = false

    pos = pandaFace.getBoundingClientRect()

    button.classList.add('animate')

    clickCount++

    // Activate warning after five clicks

    if (clickCount === 5) {
      document.body.classList.add('danger')
    }

    setTimeout(() => {
      createFood()
    }, 560)

    setTimeout(() => {
      button.classList.remove('animate')
      canClick = true
    }, 1200)
  }

  button.addEventListener('click', trigger)

  // Spray bottle and winning certificate

  spray.addEventListener('click', () => {

    if (gameOver) return

    if (clickCount >= 5 && clickCount < 10) {

      gameOver = true

      // Stop gluten movement

      foodIntervals.forEach(clearInterval)

      // Remove gluten

      cover.innerHTML = ''

      // Stop red alarm

      document.body.classList.remove('danger')

      // Stop knife animation

      button.classList.remove('animate')

      // Show winning certificate

      document.body.classList.add('winner')

    } else if (clickCount < 5) {

      location.reload()

    }

  })

  window.addEventListener('resize', () => {
    pos = pandaFace.getBoundingClientRect()
  })

}

window.addEventListener('DOMContentLoaded', init)
