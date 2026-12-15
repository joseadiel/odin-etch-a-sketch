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

const btn = document.createElement('button');
btn.classList.add('change');
btn.textContent = 'Change';

body.appendChild(frame);
frame.appendChild(title);
frame.appendChild(display);
frame.appendChild(controls);
controls.appendChild(joystickL);
controls.appendChild(btn);
controls.appendChild(joystickR);

function grid16() {
  display.innerHTML = '';
  for (let i = 0; i < 256; i++) {
    const square16 = document.createElement('div');
    square16.classList.add('square16');
    display.appendChild(square16);
    square16.addEventListener('mousemove', () => {
      square16.style.backgroundColor = '#2e3233';
    });
  }
}

function grid64() {
  display.innerHTML = '';
  for (let i = 0; i < 4096; i++) {
    const square64 = document.createElement('div');
    square64.classList.add('square64');
    display.appendChild(square64);
    square64.addEventListener('mousemove', () => {
      square64.style.backgroundColor = '#2e3233';
    });
  }
}

btn.addEventListener('click', () => {
  let user = prompt('Choose your desired grid size: (16, 64)');
  switch (user) {
    case '16':
      grid16();
      break;
    case '64':
      grid64();
      break;
    default:
      alert('Error');
      break;
  }
});
