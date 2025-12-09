import * as Tone from "tone";

/* pour jouer leffet*/
export function playBeep() {

  const synth = new Tone.Synth({
    oscillator: { type: "square" },
    envelope: {
      attack: 0.3,
      decay: 0.1,
      sustain: 0.3,
      release: 0.2
    }
  }).toDestination();

  Tone.start();

  synth.triggerAttackRelease("C2", "8n");
}
