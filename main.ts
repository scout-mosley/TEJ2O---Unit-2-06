/* Copyright (c) 2025 MTHS All rights reserved
 *
 * Created by: Scout
 * Created on: Sep 2025
 * This program turns on and off LED with buttons.
*/

basic.clearScreen()
basic.showIcon(IconNames.Happy)

//turns on LED with a button
input.onButtonPressed(Button.A, function () {
    basic.showIcon(IconNames.Yes)
    pins.digitalWritePin(DigitalPin.P16, 1)
})

//turns off LED with b button 
input.onButtonPressed(Button.B, function () {
    basic.showIcon(IconNames.No)
    pins.digitalWritePin(DigitalPin.P16, 0)
})
