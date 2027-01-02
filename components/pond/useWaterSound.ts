"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** A real recording of ripples, cut into a loop. */
const RECORDING = "/sounds/pond-water.mp3";
/**
 * The file repeats half a second of itself at each end. Looping between the
 * middles of those repeats hides the silence that MP3 adds to a file's edges.
 */
const OVERLAP = 0.5;
/** Seconds of water before it repeats. */
const LOOP_LENGTH = 20.7;

const VOLUME = 0.6;
/** How long the water plays when the sound is turned on, before it fades. */
const WELCOME_SECONDS = 5;
/** How long a pause still counts as the same touch, so the water doesn't stutter. */
const PAUSE_SECONDS = 0.5;
/** How gently it rises and fades. Each takes about three times this, in seconds. */
const RISE = 0.25;
const FADE = 0.35;

interface Water {
  readonly audio: AudioContext;
  readonly volume: GainNode;
}

async function startLoop({ audio, volume }: Water, length: number): Promise<void> {
  const response = await fetch(RECORDING);
  if (!response.ok) throw new Error(`Could not load ${RECORDING}`);
  const source = audio.createBufferSource();
  source.buffer = await audio.decodeAudioData(await response.arrayBuffer());
  source.loop = true;
  source.loopStart = OVERLAP / 2;
  source.loopEnd = OVERLAP / 2 + length;
  source.connect(volume);
  source.start(0, OVERLAP / 2);
}

/**
 * Water sounds for the pond. Nothing loads or plays until the visitor turns the
 * sound on. It then plays for a few seconds and fades to silence. After
 * that it plays only for as long as they are touching the pond.
 */
export function useWaterSound() {
  const [on, setOn] = useState(false);
  const water = useRef<Water | null>(null);
  const wanted = useRef(false);
  /** When the water should start to fade, in milliseconds on the page's clock. */
  const fadeAt = useRef(0);
  const timer = useRef<number | undefined>(undefined);

  useEffect(
    () => () => {
      window.clearTimeout(timer.current);
      void water.current?.audio.close();
      water.current = null;
    },
    [],
  );

  const fade = useCallback((pace: number) => {
    window.clearTimeout(timer.current);
    fadeAt.current = 0;
    const current = water.current;
    if (!current) return;
    current.volume.gain.setTargetAtTime(0, current.audio.currentTime, pace);
    /* Once it's silent, let the sound card rest until the next touch. */
    timer.current = window.setTimeout(() => void current.audio.suspend(), pace * 7000);
  }, []);

  /** Plays the water for at least this many more seconds, then fades it. */
  const play = useCallback(
    (seconds: number) => {
      const current = water.current;
      if (!current || !wanted.current) return;
      const now = performance.now();
      if (fadeAt.current === 0) {
        window.clearTimeout(timer.current);
        void current.audio.resume();
        current.volume.gain.setTargetAtTime(VOLUME, current.audio.currentTime, RISE);
      }
      fadeAt.current = Math.max(fadeAt.current, now + seconds * 1000);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => fade(FADE), fadeAt.current - now);
    },
    [fade],
  );

  const toggle = useCallback(() => {
    wanted.current = !wanted.current;
    setOn(wanted.current);
    if (!wanted.current) {
      fade(RISE);
      return;
    }
    if (water.current) {
      play(WELCOME_SECONDS);
      return;
    }

    const audio = new AudioContext();
    void audio.resume(); /* Browsers only allow this during a press. */
    const volume = audio.createGain();
    volume.gain.value = 0;
    volume.connect(audio.destination);
    const made: Water = { audio, volume };
    water.current = made;
    startLoop(made, LOOP_LENGTH)
      .then(() => {
        /* Count the seconds from when it can be heard, not from the press. */
        if (water.current === made) play(WELCOME_SECONDS);
      })
      .catch(() => {
        /* Didn't load, or the visitor left. Reset, so pressing again retries. */
        if (water.current !== made) return;
        window.clearTimeout(timer.current);
        water.current = null;
        fadeAt.current = 0;
        wanted.current = false;
        setOn(false);
        void audio.close();
      });
  }, [fade, play]);

  /** Call again and again while the visitor is touching the pond. */
  const touch = useCallback(() => play(PAUSE_SECONDS), [play]);

  return { on, toggle, touch };
}
