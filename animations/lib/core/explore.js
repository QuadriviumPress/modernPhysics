import { startLoop } from './animlib.js';
import { setContext } from './drawing.js';

export function mount(scenes) {
  const canvas = document.querySelector('canvas');
  const controls = document.querySelector('.anim-controls');
  const slider = document.querySelector('input');
  const output = document.querySelector('output');
  const render = scenes[document.body.dataset.scene];
  if (!render) throw Error('Unknown scene ' + document.body.dataset.scene);
  const min = Number(slider.min), max = Number(slider.max);
  const duration = Number(slider.dataset.duration);
  let start = slider.valueAsNumber;
  let origin = 0;
  let lastTime = 0;
  let previous;
  const loop = startLoop({
    canvas, controls, paused: true,
    draw(context, time, width, height) {
      setContext(context);
      lastTime = time;
      if (loop.isPlaying()) {
        slider.value = start + (time-origin)*(max-min)/duration;
        if (slider.valueAsNumber >= max) loop.setPlaying(false);
      }
      const scale = Math.min(width/400, height/240);
      context.save();
      context.translate((width-400*scale)/2, (height-240*scale)/2);
      context.scale(scale, scale);
      const status = render(slider.valueAsNumber, context);
      context.restore();
      // Announce individual measurements when stepping, not every playback frame.
      const live = loop.isPlaying() ? 'off' : 'polite';
      if (output.getAttribute('aria-live') !== live) output.setAttribute('aria-live', live);
      if (status !== previous) output.textContent = previous = status;
    }
  });

  function seek(value) {
    loop.setPlaying(false);
    slider.value = value;
    loop.requestDraw();
  }

  slider.addEventListener('input', () => seek(slider.valueAsNumber));
  for (const select of controls.querySelectorAll('select')) {
    select.addEventListener('change', () => seek(slider.valueAsNumber));
  }
  for (const button of controls.querySelectorAll('[data-value]')) {
    button.onclick = () => seek(button.dataset.value === 'next' ? slider.valueAsNumber+1 : button.dataset.value);
  }
  controls.querySelector('.anim-toggle').addEventListener('click', () => {
    if (loop.isPlaying()) {
      start = slider.valueAsNumber === max ? min : slider.valueAsNumber;
      origin = lastTime;
    }
  });

  if (document.body.dataset.scene === 'rod') {
    canvas.style.touchAction = 'none';
    canvas.style.cursor = 'ns-resize';
    function drag(event) {
      const rect = canvas.getBoundingClientRect();
      const scale = Math.min(rect.width/400, rect.height/240);
      const y = (event.clientY-rect.top-rect.height/2)/scale + 120;
      seek((196-y)/38);
    }
    canvas.onpointerdown = event => {
      canvas.setPointerCapture(event.pointerId);
      drag(event);
    };
    canvas.onpointermove = event => {
      if (canvas.hasPointerCapture(event.pointerId)) drag(event);
    };
  }
}
