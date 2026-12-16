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

function RGB() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgb(${r}, ${g}, ${b})`;
}

function createGrid(sizeCells) {
  display.innerHTML = '';
  const totalCells = sizeCells * sizeCells;
  const percentageCells = 100 / sizeCells;

  for (let i = 0; i < totalCells; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');

    cell.style.width = `${percentageCells}%`;
    cell.style.height = `${percentageCells}%`;

    cell.addEventListener('mousemove', () => {
      cell.style.backgroundColor = RGB();
    });
    display.appendChild(cell);
  }
}

btn.addEventListener('click', () => {
  let user = Number(prompt('Choose your desired grid size:'));
  createGrid(user);
});
