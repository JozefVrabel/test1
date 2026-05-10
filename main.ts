scene.setBackgroundColor(7)
const DICE_SIZE = 32
const DICE_BACKGROUND_COLOR = 1
const DICE_BORDER_COLOR = 15
const PIP_COLOR = 2
const PIP_SIZE = 3
const PIP_HALF_SIZE = 1
let dice = sprites.create(image.create(DICE_SIZE, DICE_SIZE), SpriteKind.Player)
dice.setPosition(80, 60)
const ROLL_TEXT_DURATION = 700

function drawPip(target: Image, x: number, y: number) {
    target.fillRect(x - PIP_HALF_SIZE, y - PIP_HALF_SIZE, PIP_SIZE, PIP_SIZE, PIP_COLOR)
}

function showFace(value: number) {
    let face = image.create(DICE_SIZE, DICE_SIZE)
    face.fill(DICE_BACKGROUND_COLOR)
    face.drawRect(0, 0, DICE_SIZE, DICE_SIZE, DICE_BORDER_COLOR)
    if (value == 1 || value == 3 || value == 5) {
        drawPip(face, 16, 16)
    }
    if (value >= 2) {
        drawPip(face, 8, 8)
        drawPip(face, 24, 24)
    }
    if (value >= 4) {
        drawPip(face, 24, 8)
        drawPip(face, 8, 24)
    }
    if (value == 6) {
        drawPip(face, 8, 16)
        drawPip(face, 24, 16)
    }
    dice.setImage(face)
}

function rollDice() {
    let value = randint(1, 6)
    showFace(value)
    dice.sayText("Rolled " + value, ROLL_TEXT_DURATION, false)
}

controller.A.onEvent(ControllerButtonEvent.Pressed, rollDice)
controller.B.onEvent(ControllerButtonEvent.Pressed, rollDice)

game.splash("Dice Roller", "Press A or B to roll")
rollDice()
