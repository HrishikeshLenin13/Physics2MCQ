export type DiagramId =
  | "waves6"
  | "waves11"
  | "waves12"
  | "waves17"
  | "waves18"
  | "waves19"
  | "waves20"
  | "optics21"
  | "optics22"
  | "optics35"
  | "optics48"
  | "optics49"
  | "optics50"
  | "optics51"
  | "optics56"
  | "optics57"
  | "optics58"
  | "optics60"
  | "figure20_1"
  | "magnetism2"
  | "magnetism39"
  | "magnetism40"
  | "magnetism41"
  | "magnetism42"
  | "magnetism46"
  | "magnetism47"
  | "magnetism49";

export type Question = {
  id: number;
  prompt: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  diagram?: DiagramId;
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    prompt: "Which of the following is NOT an example of approximate simple harmonic motion?",
    choices: [
      "a ball bouncing on the floor",
      "a child swinging on a swing",
      "a piano wire that has been struck",
      "a car's radio antenna waving back and forth",
    ],
    answer: 0,
  },
  {
    id: 2,
    prompt: "Which of the following is the time it takes to complete a cycle of motion?",
    choices: ["amplitude", "frequency", "period", "revolution"],
    answer: 2,
  },
  {
    id: 3,
    prompt: "Which of the following is the number of cycles or vibrations per unit of time?",
    choices: ["amplitude", "frequency", "period", "revolution"],
    answer: 1,
  },
  {
    id: 4,
    prompt: "How are frequency and period related in simple harmonic motion?",
    choices: [
      "They are directly related",
      "They are inversely related.",
      "They both measure the time per cycle.",
      "They both measure the number of cycles per unit of time.",
    ],
    answer: 1,
  },
  {
    id: 5,
    prompt: "Which of the following is a wave whose source is some form of repeating motion?",
    choices: ["pulse wave", "sine wave", "periodic wave", "transverse wave"],
    answer: 2,
  },
  {
    id: 6,
    prompt:
      "In the waveform of the longitudinal wave shown above, the compressed regions correspond to",
    choices: ["the wavelength.", "troughs.", "crests.", "the mass."],
    answer: 2,
    diagram: "waves6",
  },
  {
    id: 7,
    prompt:
      "In the waveform of the longitudinal wave shown above, the stretched regions correspond to",
    choices: ["the wavelength.", "troughs.", "crests", "the mass."],
    answer: 1,
    diagram: "waves6",
  },
  {
    id: 8,
    prompt:
      "What happens to the energy carried in a given time interval by a mechanical wave when the wave's amplitude is doubled?",
    choices: [
      "It increases by a factor of two.",
      "It decreases by a factor of two.",
      "It increases by a factor of four.",
      "It decreases by a factor of four.",
    ],
    answer: 2,
  },
  {
    id: 9,
    prompt: "Two waves can occupy the same space at the same time because waves",
    choices: [
      "are matter.",
      "do not cause interference patterns.",
      "are displacements of matter.",
      "cannot pass through one another.",
    ],
    answer: 2,
  },
  {
    id: 10,
    prompt: "The superposition of mechanical waves can be observed in the movement of",
    choices: [
      "bumper cars.",
      "electromagnetic radiation.",
      "waves in a ripple tank.",
      "an orchestra.",
    ],
    answer: 2,
  },
  {
    id: 11,
    prompt: "Which of the following types of interference will occur in the figure above?",
    choices: [
      "partial constructive",
      "complete constructive",
      "partial destructive",
      "complete destructive",
    ],
    answer: 2,
    diagram: "waves11",
  },
  {
    id: 12,
    prompt: "Which of the following types of interference will occur in the figure above?",
    choices: [
      "partial constructive",
      "complete constructive",
      "partial destructive",
      "complete destructive",
    ],
    answer: 0,
    diagram: "waves12",
  },
  {
    id: 13,
    prompt: "At a fixed boundary, waves are",
    choices: [
      "neither reflected nor inverted.",
      "reflected and inverted.",
      "reflected but not inverted.",
      "inverted but not reflected.",
    ],
    answer: 1,
  },
  {
    id: 14,
    prompt: "At a free boundary, waves are",
    choices: [
      "neither reflected nor inverted.",
      "reflected and inverted.",
      "reflected but not inverted.",
      "inverted but not reflected.",
    ],
    answer: 2,
  },
  {
    id: 15,
    prompt:
      "A student sends a pulse traveling on a taut rope with one end attached to a post. What will the student observe?",
    choices: [
      "The pulse will not be reflected if the rope is free to slide up and down on the post.",
      "The pulse will be reflected and inverted if the rope is free to slide up and down on the post.",
      "The pulse will be reflected and inverted if the rope is fixed to the post.",
      "The pulse will not be inverted if the rope is fixed to the post.",
    ],
    answer: 2,
  },
  {
    id: 16,
    prompt: "Standing waves are produced by periodic waves of",
    choices: [
      "any amplitude and wavelength traveling in the same direction.",
      "the same amplitude and wavelength traveling in the same direction.",
      "any amplitude and wavelength traveling in opposite directions.",
      "the same frequency, amplitude, and wavelength traveling in opposite directions.",
    ],
    answer: 3,
  },
  {
    id: 17,
    prompt: "How many nodes and antinodes are shown in the standing wave above?",
    choices: [
      "two nodes and three antinodes",
      "one-third node and one antinode",
      "one node and two antinodes",
      "three nodes and two antinodes",
    ],
    answer: 3,
    diagram: "waves17",
  },
  {
    id: 18,
    prompt:
      "In the diagram above, use the superposition principle to find the resultant wave of waves W and Z.",
    choices: ["A", "B", "C", "D"],
    answer: 1,
    diagram: "waves18",
  },
  {
    id: 19,
    prompt:
      "In the diagram above, use the superposition principle to find the resultant wave of waves X and Y.",
    choices: ["A", "B", "C", "D"],
    answer: 0,
    diagram: "waves19",
  },
  {
    id: 20,
    prompt:
      "In the diagram above, use the superposition principle to find the resultant wave of waves Q and R.",
    choices: ["A", "B", "C", "D"],
    answer: 1,
    diagram: "waves20",
  },
  {
    id: 21,
    prompt: "Sound waves",
    choices: [
      "are a part of the electromagnetic spectrum.",
      "do not require a medium for transmission.",
      "are longitudinal waves.",
      "are transverse waves.",
    ],
    answer: 2,
  },
  {
    id: 22,
    prompt: "The trough of the sine curve used to represent a sound wave corresponds to",
    choices: [
      "condensation.",
      "rarefaction.",
      "the point where molecules vibrate at a right angle to the direction of wave travel.",
      "a region of low elasticity.",
    ],
    answer: 1,
  },
  {
    id: 23,
    prompt:
      "Which of the following is the region of a longitudinal wave in which the density and pressure are greater than normal?",
    choices: ["rarefaction", "spherical wave", "compression", "Doppler effect"],
    answer: 2,
  },
  {
    id: 24,
    prompt:
      "Which of the following is the region of a longitudinal wave in which the density and pressure are less than normal?",
    choices: ["rarefaction", "spherical wave", "compression", "Doppler effect"],
    answer: 0,
  },
  {
    id: 25,
    prompt:
      "How high or low we perceive a sound to be, depending on the frequency of the sound wave, is defined as the",
    choices: ["infrasonic wave.", "ultrasonic wave.", "frequency.", "pitch."],
    answer: 3,
  },
  {
    id: 26,
    prompt: "Which of the following is the number of cycles per unit of time?",
    choices: ["infrasonic wave", "ultrasonic wave", "frequency", "pitch"],
    answer: 2,
  },
  {
    id: 27,
    prompt: "Pitch refers to",
    choices: [
      "how many vibrations per second are perceived by the human ear.",
      "how many cycles per second are in a transverse wave.",
      "the constructive interference of electromagnetic waves.",
      "the destructive interference in transverse waves.",
    ],
    answer: 0,
  },
  {
    id: 28,
    prompt: "Which has a higher speed of sound?",
    choices: ["water", "methyl alcohol", "oxygen", "copper"],
    answer: 3,
  },
  {
    id: 29,
    prompt: "Which statement about sound waves is correct?",
    choices: [
      "They generally travel faster through solids than through gases.",
      "They generally travel faster through gases than through solids.",
      "They generally travel faster through gases than liquids.",
      "They generally travel faster than light.",
    ],
    answer: 0,
  },
  {
    id: 30,
    prompt:
      "Which of the following are series of compressions in graphical representations of spherical and plane waves?",
    choices: ["wavelength", "rays", "source", "wave fronts"],
    answer: 3,
  },
  {
    id: 31,
    prompt:
      "As a train starts from rest then accelerates down the track, coming toward an observer faster and faster, the frequency of the sound waves coming toward the observer will be",
    choices: [
      "less than the source frequency.",
      "constantly increasing in frequency.",
      "stationary.",
      "greater than the source frequency.",
    ],
    answer: 1,
  },
  {
    id: 32,
    prompt: "The Doppler effect occurs with",
    choices: ["only sound waves.", "only water waves.", "only compressional waves.", "all waves."],
    answer: 3,
  },
  {
    id: 33,
    prompt:
      "As a sound source approaches and then moves past a stationary observer, the observer will hear",
    choices: [
      "a steady rise in pitch.",
      "a rise in pitch, then a drop in pitch.",
      "a sudden drop in pitch.",
      "a drop in pitch, then a rise in pitch.",
    ],
    answer: 1,
  },
  {
    id: 34,
    prompt: "If you hear the pitch of a siren become lower, you know that",
    choices: [
      "neither you nor the siren is moving.",
      "you are moving toward the siren or the siren is moving toward you.",
      "you are moving away from the siren or the siren is moving toward you.",
      "the source has just passed you or it is accelerating away from you.",
    ],
    answer: 3,
  },
  {
    id: 35,
    prompt:
      "If you are on a train, how will the pitch of the train's whistle sound to you as the train moves?",
    choices: [
      "The pitch will become steadily higher.",
      "The pitch will become steadily lower.",
      "The pitch will not change.",
      "The pitch will become higher then become lower.",
    ],
    answer: 2,
  },
  {
    id: 36,
    prompt: "The property of sound called intensity is",
    choices: [
      "proportional to the rate at which sound energy flows through an area normal to the direction of propagation.",
      "inversely proportional to the rate at which sound energy flows through an area normal to the direction of propagation.",
      "proportional to the period of a sound wave.",
      "proportional to the frequency of a sound wave.",
    ],
    answer: 0,
  },
  {
    id: 37,
    prompt:
      "Tripling the distance from a sound source will change the intensity of the sound waves by what factor?",
    choices: ["1/9", "3", "1/3", "9"],
    answer: 0,
  },
  {
    id: 38,
    prompt:
      "What is the intensity of a sound wave in relation to the intensity at the threshold of hearing?",
    choices: ["relative intensity", "perceived loudness", "decibel level", "resonance"],
    answer: 2,
  },
  {
    id: 39,
    prompt:
      "Which of the following is the condition that exists when the frequency of a force applied to a system matches the natural frequency of vibration of the system?",
    choices: ["pitch", "timbre", "decibel level", "resonance"],
    answer: 3,
  },
  {
    id: 40,
    prompt:
      "A sound twice the intensity of the faintest audible sound is not perceived as twice as loud because the sensation of loudness is",
    choices: [
      "approximately logarithmic in the human ear.",
      "approximately exponential in the human ear.",
      "outside the threshold of hearing.",
      "outside the threshold of pain.",
    ],
    answer: 0,
  },
  {
    id: 41,
    prompt:
      "For a standing wave in an air column in a pipe that is open at both ends, there must be at least",
    choices: [
      "one node and one antinode.",
      "two antinodes and one node.",
      "two nodes and one antinode.",
      "two nodes and two antinodes.",
    ],
    answer: 1,
  },
  {
    id: 42,
    prompt: "If both ends of a pipe are open,",
    choices: [
      "all harmonics are present.",
      "only odd harmonics are present.",
      "no harmonics are present.",
      "only even harmonics are present.",
    ],
    answer: 0,
  },
  {
    id: 43,
    prompt: "If one end of a pipe is closed,",
    choices: [
      "all harmonics are present.",
      "only odd harmonics are present.",
      "no harmonics are present.",
      "only even harmonics are present.",
    ],
    answer: 1,
  },
  {
    id: 44,
    prompt:
      "The effects of sound on the ear are loudness, pitch, and quality. Loudness is an effect of ____, pitch is an effect of ____, and timbre is an effect of ____.",
    choices: [
      "intensity; harmonic content; frequency",
      "frequency; intensity; harmonic content",
      "harmonic content; frequency; intensity",
      "intensity; frequency; harmonic content",
    ],
    answer: 3,
  },
  {
    id: 45,
    prompt:
      "Which of the following is the quality of a steady musical sound that is the result of a mixture of harmonics present at different intensities?",
    choices: ["tone", "periodic waveform", "timbre", "pitch"],
    answer: 2,
  },
  {
    id: 46,
    prompt:
      "Which describes an instrument's own characteristic full sound and mixture of harmonics at varying intensities?",
    choices: ["timbre", "pitch", "harmonics", "fundamental frequency"],
    answer: 0,
  },
  {
    id: 47,
    prompt:
      "What phenomenon is created by two tuning forks side by side that emit frequencies that differ by only a small amount?",
    choices: ["resonance", "the Doppler effect", "interference", "beats"],
    answer: 3,
  },
  {
    id: 48,
    prompt: "Beats are formed by the interference of two waves",
    choices: [
      "of slightly different frequencies traveling in the same direction.",
      "of slightly different frequencies traveling in different directions.",
      "with equal frequencies traveling in the same direction.",
      "with equal frequencies traveling in different directions.",
    ],
    answer: 0,
  },
  {
    id: 49,
    prompt:
      "In a double-slit interference pattern the path length from one slit to the first dark fringe of a double-slit interference pattern is longer than the path length from the other slit to the fringe by",
    choices: [
      "three-quarters of a wavelength.",
      "one-quarter of a wavelength.",
      "one-half of a wavelength.",
      "one full wavelength.",
    ],
    answer: 2,
  },
  {
    id: 50,
    prompt:
      "Interference effects observed in the early 1800s were instrumental in supporting a concept of the existence of which property of light?",
    choices: ["polarization", "wave nature", "particle nature", "electromagnetic character"],
    answer: 1,
  },
  {
    id: 51,
    prompt:
      "In Young's double-slit experiment, a wave from one slit arrives at a point on a screen one wavelength behind the wave from the other slit. What is observed at that point?",
    choices: [
      "dark fringe",
      "multicolored fringe",
      "bright fringe",
      "gray fringe, neither dark nor bright",
    ],
    answer: 2,
  },
  {
    id: 52,
    prompt:
      "In order to produce a sustained interference pattern by light waves from multiple sources, which condition or conditions must be met?",
    choices: [
      "Sources must be coherent.",
      "Sources must be monochromatic.",
      "Sources must be coherent and monochromatic.",
      "Sources must be neither coherent nor monochromatic.",
    ],
    answer: 2,
  },
  {
    id: 53,
    prompt:
      "Two beams of coherent light are shining on the same sheet of white paper. When referring to the crests and troughs of such waves, where will darkness appear on the paper?",
    choices: [
      "where the crest from one wave overlaps the crest from the other",
      "where the crest from one wave overlaps the trough from the other",
      "where the troughs from both waves overlap",
      "Darkness cannot occur because the two waves are coherent.",
    ],
    answer: 1,
  },
  {
    id: 54,
    prompt:
      "At the first dark band in a single-slit diffraction pattern, the path lengths of selected pairs of wavelets differ by",
    choices: [
      "one wavelength.",
      "one-half wavelength.",
      "more than one wavelength.",
      "less than half of one wavelength.",
    ],
    answer: 1,
  },
  {
    id: 55,
    prompt:
      "For high resolution in optical instruments, the angle between resolved objects should be",
    choices: ["as small as possible.", "1.22°.", "as large as possible.", "45°."],
    answer: 0,
  },
  {
    id: 56,
    prompt: "If light waves are coherent,",
    choices: [
      "they shift over time.",
      "their intensity is less than that of incoherent light.",
      "they remain in phase.",
      "they have less than three different wavelengths.",
    ],
    answer: 2,
  },
  {
    id: 57,
    prompt: "Energy can be added to",
    choices: ["stimulated emission.", "light amplification.", "an active medium.", "a ray."],
    answer: 2,
  },
  {
    id: 58,
    prompt:
      "Which of the following is the process of using a light wave to produce more waves with properties identical to those of the first wave?",
    choices: ["stimulated emission (like a laser)", "hologram", "active medium", "bandwidth"],
    answer: 0,
  },
  {
    id: 59,
    prompt:
      "Which of the following is a device that produces an intense, nearly parallel beam of coherent light?",
    choices: ["spectroscope", "telescope", "laser", "diffraction grating"],
    answer: 2,
  },
  {
    id: 60,
    prompt: "A laser CANNOT be used",
    choices: [
      "to treat glaucoma.",
      "to read bar codes.",
      "to measure distance.",
      "to reverse heart-attack damage.",
    ],
    answer: 3,
  },
];
export const LETTERS = ["A", "B", "C", "D"] as const;
export const TOTAL = QUESTIONS.length;
