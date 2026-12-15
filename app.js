const body = document.querySelector('body');

const frame = document.createElement('div');
frame.classList.add('frame');

const title = document.createElement('div');
title.classList.add('title');
title.textContent = 'Etch A Sketch';

const controls = document.createElement('div');
controls.classList.add('controls');

const joystickL = document.createElement('div');
joystickL.classList.add('joystick-l');

const joystickR = document.createElement('div');
joystickR.classList.add('joystick-r');

const display = document.createElement('div');
display.classList.add('display');

body.appendChild(frame);
frame.appendChild(title);
frame.appendChild(display);
frame.appendChild(controls);
controls.appendChild(joystickL);
controls.appendChild(joystickR);

function grid16() {
  for (let i = 0; i < 256; i++) {
    const square = document.createElement('div');
    square.classList.add('square');
    display.appendChild(square);
    square.addEventListener('mousemove', () => {
      square.style.backgroundColor = '#2e3233';
    });
  }
}

grid16();
