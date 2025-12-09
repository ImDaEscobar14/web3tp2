import { animate } from "animejs";
import * as Tone from "tone";

/* ma belle animation de carre pour faire une wave de son */
const bars = [
  ".animation_chart",
  ".animation_chart2",
  ".animation_chart3",
  ".animation_chart4",
  ".animation_chart5",
  ".animation_chart6"
];

const animations = [];

bars.forEach((barClass, index) => {
  const anim = animate(barClass, {
    translateY: [0, -20, 0, 20, 0],
    duration: 2000,
    easing: "easeInOutSine",
    direction: "alternate",
    loop: true,
    delay: index * 150,
    autoplay: false
  });

  animations.push(anim);
});

/* un petit son comme si on venait de recevoir quelque chose de foreign*/
const synth = new Tone.Synth().toDestination();
let activeNote = null;

/* c'est ici le bouton pour activer le son et l'animation*/
const btnListen = document.getElementById("btn-listen");
let playing = false;

btnListen.addEventListener("click", async () => {
  if (!playing) {

    animations.forEach(anim => anim.play());
    await Tone.start();
    activeNote = synth.triggerAttack("A1");
    btnListen.textContent = "Stop";
  } else {

    animations.forEach(anim => anim.pause());
    if (activeNote) {
      synth.triggerRelease();
      activeNote = null;
    }
    btnListen.textContent = "Écouter";
  }

  playing = !playing;
});
