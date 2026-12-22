let START = 0
let ELAPSED = 0
input.onButtonPressed(Button.A, function () {
    START = input.runningTime()
})
input.onButtonPressed(Button.B, function () {
    ELAPSED = input.runningTime() - START
    basic.showNumber(Math.idiv(ELAPSED, 1000))
})
