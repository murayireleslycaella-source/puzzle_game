let grid = []
let size = 4
let moves = 0
let time = 0
let timer

function newGame() {
  moves = 0
  time = 0
  clearInterval(timer)

  let arr = [...Array(size * size).keys()]
  arr.pop()
  arr = arr.sort(() => Math.random() - 0.5)

  grid = [...arr, null]
  render()

  timer = setInterval(() => {
    time++
    document.getElementById("time").innerText = time
  }, 1000)
}

function render() {
  const board = document.getElementById("board")
  board.innerHTML = ""

  grid.forEach((tile, index) => {
    const div = document.createElement("div")
    div.classList.add("tile")
    if (tile === null) div.style.background = "transparent"
    div.innerText = tile !== null ? tile + 1 : ""

    div.onclick = () => moveTile(index)

    board.appendChild(div)
  })
}

function moveTile(index) {
  const empty = grid.indexOf(null)

  const valid = [
    index - 1,
    index + 1,
    index - size,
    index + size
  ]

  if (valid.includes(empty)) {
    [grid[index], grid[empty]] =
    [grid[empty], grid[index]]

    moves++
    document.getElementById("moves").innerText = moves

    render()
  }
}

newGame()