input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    robotbit.MotorRunDual(
    robotbit.Motors.M1A,
    150,
    robotbit.Motors.M2A,
    150
    )
    basic.showArrow(ArrowNames.North)
})
input.onButtonPressed(Button.A, function () {
    robotbit.MotorRunDual(
    robotbit.Motors.M1A,
    150,
    robotbit.Motors.M2A,
    0
    )
    basic.showArrow(ArrowNames.West)
})
input.onGesture(Gesture.LogoUp, function () {
    robotbit.MotorRunDual(
    robotbit.Motors.M1A,
    -150,
    robotbit.Motors.M2A,
    -150
    )
    basic.showArrow(ArrowNames.South)
})
input.onButtonPressed(Button.AB, function () {
    basic.clearScreen()
    basic.showIcon(IconNames.Happy)
    robotbit.MotorStopAll()
})
input.onButtonPressed(Button.B, function () {
    robotbit.MotorRunDual(
    robotbit.Motors.M1A,
    0,
    robotbit.Motors.M2A,
    150
    )
    basic.showArrow(ArrowNames.East)
})
basic.showIcon(IconNames.Yes)
basic.forever(function () {
	
})
