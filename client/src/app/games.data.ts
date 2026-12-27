export interface Game {
  id: string;
  title: string;
  file: string;
  /** Where the game sits in the turnaround; shown on its taxiway sign. */
  stage: string;
  tagline: string;
  /** localStorage key the game itself writes its high score to. */
  bestKey: string;
}

/** In the order an aircraft meets them: land, unload, refuel, depart. */
export const GAMES: Game[] = [
  {
    id: 'atc-tap',
    title: 'ATC Tap',
    file: 'atc-tap_2.html',
    stage: 'Approach',
    tagline: 'Traffic closes in from every side. Tap whichever aircraft is nearest the centre, and keep going.',
    bestKey: 'atcTap_highScore',
  },
  {
    id: 'baggage-sort',
    title: 'Baggage Sort',
    file: 'baggage-sort.html',
    stage: 'Arrivals',
    tagline: 'Read the tag, then tap the matching carousel before the bag crosses the amber line.',
    bestKey: 'baggageSort_highScore',
  },
  {
    id: 'fuel-gauge',
    title: 'Fuel Gauge',
    file: 'fuel-gauge.html',
    stage: 'Apron',
    tagline: 'Hold to pump and let go inside the green band. A little too long and the load is rejected.',
    bestKey: 'fuelGauge_highScore',
  },
  {
    id: 'runway-rush',
    title: 'Runway Rush',
    file: 'runway-rush.html',
    stage: 'Departure',
    tagline: 'Tap up to speed, then rotate inside the green band before you run out of runway.',
    bestKey: 'runwayRush_highScore',
  },
];
