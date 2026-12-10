import { SkillDefinition, SkillKey, WeekLesson } from '../types/course';

export const HERO_STAGE_IMAGE =
  '/src/assets/images/hero_conservatory_stage_1794923351766.jpg';

export const SKILL_DEFINITIONS: SkillDefinition[] = [
  {
    key: 'voice',
    label: 'Voice & Diction',
    shortLabel: 'Voice',
    summary: 'Breath support, vocal resonance, articulation, and auditorium projection.',
  },
  {
    key: 'physicality',
    label: 'Physicality & Blocking',
    shortLabel: 'Physical',
    summary: 'Neutral alignment, Laban effort qualities, stage geography, and spatial intent.',
  },
  {
    key: 'character',
    label: 'Character & Subtext',
    shortLabel: 'Character',
    summary: 'Objectives, obstacles, psychological tactics, and unspoken emotional stakes.',
  },
  {
    key: 'improvisation',
    label: 'Improvisation & Ensemble',
    shortLabel: 'Improv',
    summary: 'Active listening, "Yes, and" commitment, status shifts, and scene partnership.',
  },
  {
    key: 'script',
    label: 'Script & Stagecraft',
    shortLabel: 'Script',
    summary: 'Beat breakdown, operative words, punctuation scoring, and classical/modern text.',
  },
];

export const SKILL_MAP: Record<SkillKey, SkillDefinition> = {
  voice: SKILL_DEFINITIONS[0],
  physicality: SKILL_DEFINITIONS[1],
  character: SKILL_DEFINITIONS[2],
  improvisation: SKILL_DEFINITIONS[3],
  script: SKILL_DEFINITIONS[4],
};

export const CURRICULUM: WeekLesson[] = [
  {
    weekNumber: 1,
    title: 'Presence, Grounding & Breath',
    subtitle: 'Establishing the neutral actor instrument and diaphragmatic support',
    levelLabel: 'Foundation · Week 01',
    estimatedMinutes: 45,
    themeSummary:
      'Before an actor speaks a single line, the audience reads posture, breath, and stillness. This opening week strips away everyday tension so your voice and body respond freely on stage.',
    imageUrl: '/src/assets/images/week_presence_voice_1794923351865.jpg',
    imageAlt: 'Actor standing in neutral alignment practicing diaphragmatic breathing in a sunlit studio',
    monologue: {
      title: 'The Empty Stage Arrival',
      playwrightStyle: 'Contemporary Studio Monologue',
      context:
        'You walk onto a bare rehearsal floor after everyone else has left. Speak calmly to an unseen partner in the back row.',
      lines: [
        {
          cue: 'BEAT 1 · GROUNDING',
          text: 'Stop rushing. Look at the floorboards under your shoes.',
          subtext: 'Anchor your weight evenly before the first syllable.',
        },
        {
          cue: 'BEAT 2 · INVITATION',
          text: 'I did not come back for my coat. I came back because you stopped speaking mid-sentence.',
          subtext: 'Send the thought forward on a low, unforced exhale.',
        },
        {
          cue: 'BEAT 3 · RELEASE',
          text: 'Take all the time the room allows. When you are ready to tell me the truth, I am still listening.',
          subtext: 'Maintain quiet eye-line stillness through the final consonant.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w1-ch1',
        skillKey: 'voice',
        title: '01. Rib-Swing Diaphragmatic Breath',
        startSec: 0,
        durationSec: 36,
        visualMode: 'breath-wave',
        keyCue: 'Inhale 4s into lower ribs · Suspend 2s · Hummed exhale 8s',
        coachScript:
          'Welcome to Week One. Place your palms gently along your lower ribs. Avoid lifting your shoulders. Inhale quietly through the nose for four counts, feeling the ribcage widen laterally like an accordion. Suspend the breath without locking the throat for two counts, then release a steady voiced hum for eight counts.',
        stagePoints: [
          { label: 'Center Balance', x: 0.5, y: 0.6 },
        ],
      },
      {
        id: 'w1-ch2',
        skillKey: 'physicality',
        title: '02. Neutral Alignment & Floor Contact',
        startSec: 36,
        durationSec: 34,
        visualMode: 'stage-blocking',
        keyCue: 'Feet hip-width · Soft knees · Crown suspended upward',
        coachScript:
          'Stand with your feet parallel beneath your hip sockets. Unlock your knees just enough to feel buoyant. Let your tailbone drop toward the stage floor while an imaginary linen thread lifts the crown of your head toward the grid. This is Actor Neutral—ready to move in any direction without telegraphing.',
        stagePoints: [
          { label: 'Neutral Anchor', x: 0.5, y: 0.65 },
          { label: 'Eye Line Out', x: 0.5, y: 0.25 },
        ],
      },
      {
        id: 'w1-ch3',
        skillKey: 'character',
        title: '03. The First Entering Objective',
        startSec: 70,
        durationSec: 32,
        visualMode: 'subtext-beats',
        keyCue: 'Know what changed 10 seconds before you stepped onstage',
        coachScript:
          'Every character enters the stage already mid-thought. Before taking your opening step, silently answer one question: What urgent need just pushed me through that door? Even in complete stillness, an active objective transforms mere standing into magnetic dramatic presence.',
        stagePoints: [
          { label: 'Wing Entrance', x: 0.2, y: 0.55 },
          { label: 'Center Claim', x: 0.5, y: 0.55 },
        ],
      },
      {
        id: 'w1-ch4',
        skillKey: 'improvisation',
        title: '04. Silent Impulse & Space Awareness',
        startSec: 102,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Soft-focus peripheral vision · Instant stop-and-hold',
        coachScript:
          'Imagine sharing the rehearsal room with an ensemble. Walk briskly across the space keeping your gaze soft so you perceive the entire room at once. When you sense an imaginary partner freeze, freeze instantaneously with them. Presence grows from noticing the room more than monitoring yourself.',
        stagePoints: [
          { label: 'Actor A', x: 0.3, y: 0.45 },
          { label: 'Actor B', x: 0.7, y: 0.45 },
          { label: 'Shared Focus', x: 0.5, y: 0.68 },
        ],
      },
      {
        id: 'w1-ch5',
        skillKey: 'script',
        title: '05. Breath Scoring on Simple Text',
        startSec: 134,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'Mark breath intakes (V) before each new thought shift',
        coachScript:
          'Look at our Week One monologue on the page. Never gasp mid-phrase. Pencil a small V wherever a genuinely new thought begins. Let the punctuation guide your inhale: a period asks for a settled breath, while a new beat asks for an emotional shift before you voice the next word.',
        stagePoints: [
          { label: 'Thought Shift', x: 0.5, y: 0.5 },
        ],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Diaphragmatic Breath & Open Throat',
        objective: 'Build low abdominal breath capacity and eliminate clavicular shoulder tension.',
        coachTip:
          'If your collarbones rise when you inhale, place one book on your belly while lying semi-supine and practice lifting the book smoothly.',
        exercises: [
          {
            id: 'w1-v1',
            title: '4-2-8 Rib-Swing Hum',
            durationSeconds: 180,
            focusTag: 'Breath Control',
            objective: 'Train sustained, tension-free breath release on a gentle resonant hum.',
            steps: [
              'Stand in neutral posture with palms resting lightly over your lower side ribs.',
              'Inhale silently through your nose for 4 counts, expanding your hands outward.',
              'Suspend the breath for 2 counts with an open jaw and relaxed tongue.',
              'Release on a soft "mmm" hum for 8 counts without collapsing your chest.',
              'Repeat for 6 full cycles, extending the final two exhales to 10 counts.',
            ],
            selfCheckQuestion: 'Did your shoulders stay completely still during every inhale?',
          },
          {
            id: 'w1-v2',
            title: 'Yawn-Sigh Throat Release',
            durationSeconds: 120,
            focusTag: 'Vocal Ease',
            objective: 'Drop the larynx naturally and release pharyngeal constriction before speaking.',
            steps: [
              'Initiate a slow, genuine yawn to feel the soft palate lift at the back of your mouth.',
              'At the peak of the yawn, sigh downward from a comfortable upper pitch to your lowest note on "haaa".',
              'Repeat 5 times, then speak Beat 1 of the Week 1 monologue immediately on that same relaxed sigh.',
            ],
            selfCheckQuestion: 'Did your speaking voice feel noticeably warmer and less strained?',
            prompterText: 'Stop rushing. Look at the floorboards under your shoes.',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Actor Neutral & Spine Unrolling',
        objective: 'Discover balanced skeletal alignment free from personal habits.',
        coachTip:
          'Personal habits like hip-cocking or clasped hands signal nervous energy to an audience. Neutrality creates a clean canvas.',
        exercises: [
          {
            id: 'w1-p1',
            title: 'Vertebra-by-Vertebra Roll Down',
            durationSeconds: 150,
            focusTag: 'Spinal Release',
            objective: 'Decompress the cervical and lumbar spine while keeping knees soft.',
            steps: [
              'Stand with feet hip-width apart and drop your chin gently toward your chest.',
              'Roll down slowly over 8 counts until your arms hang heavy toward the floor.',
              'Shake out your jaw and wrists gently with a soft "brrr" lip trill.',
              'Roll back up over 8 counts, stacking lower back, ribs, shoulders, and head last.',
            ],
            selfCheckQuestion: 'Were your knees unlocked throughout the roll down and return?',
          },
          {
            id: 'w1-p2',
            title: '60-Second Stillness Hold',
            durationSeconds: 90,
            focusTag: 'Stage Presence',
            objective: 'Hold relaxed, alert eye contact with an imaginary back-row audience member.',
            steps: [
              'Walk 4 paces into center space and come to a clean stop on both feet.',
              'Hold effortless stillness for 60 seconds using the Rehearsal Timer—no fidgeting or weight shifting.',
              'Breathe steadily while picturing the character waiting for an answer.',
            ],
            selfCheckQuestion: 'Could you remain still without holding your breath or locking your knees?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'The Moment Before & Silent Intention',
        objective: 'Generate inner psychological life before speaking the opening word.',
        coachTip:
          'Do not "act" an emotion on your face. Give yourself a concrete task—such as finding courage to ask an uncomfortable question.',
        exercises: [
          {
            id: 'w1-c1',
            title: 'Three Entrances, Three Reasons',
            durationSeconds: 180,
            focusTag: 'Inner Life',
            objective: 'Observe how unspoken pre-scene events alter pace, gaze, and stillness.',
            steps: [
              'Step outside your camera frame or doorway. Invent Entrance A: you arrived to return a forgotten key.',
              'Enter, stop, count 3 silent breaths, and deliver Beat 1 of the Week 1 monologue.',
              'Reset. Invent Entrance B: you arrived to confess a secret you kept for a year. Repeat the entrance and Beat 1.',
              'Reset. Invent Entrance C: you suspect someone is hiding in the room. Compare how your silence felt in each take.',
            ],
            selfCheckQuestion: 'Which entrance created the strongest unspoken tension before you spoke?',
          },
          {
            id: 'w1-c2',
            title: 'Single-Word Intention Drill',
            durationSeconds: 120,
            focusTag: 'Intent',
            objective: 'Deliver a simple phrase ("I came back") with three distinct objectives.',
            steps: [
              'Say "I came back" intending to comfort a frightened friend.',
              'Say "I came back" intending to challenge a rival.',
              'Say "I came back" intending to apologize without losing pride.',
            ],
            selfCheckQuestion: 'Did the vocal shift happen organically from the objective rather than forced volume?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Spatial Awareness & Soft Focus',
        objective: 'Shift attention from self-consciousness outward to the room and imaginary partners.',
        coachTip:
          'Stage fright thrives when attention turns inward. Naming five physical objects in the room instantly externalizes your focus.',
        exercises: [
          {
            id: 'w1-i1',
            title: 'Five-Object Room Anchor',
            durationSeconds: 120,
            focusTag: 'Outward Focus',
            objective: 'Ground yourself in real sensory surroundings before improvising.',
            steps: [
              'Walk calmly around your practice space for 30 seconds.',
              'Point to 5 specific details aloud in English (e.g., "brass door hinge", "sunlight on oak floor").',
              'Immediately improvise a 30-second spoken reflection explaining why this room matters to your character.',
            ],
            selfCheckQuestion: 'Did anchoring in real details make your improvised speech smoother?',
          },
          {
            id: 'w1-i2',
            title: 'Freeze & Justify',
            durationSeconds: 150,
            focusTag: 'Commitment',
            objective: 'Accept an unexpected physical pose immediately and invent a truthful dramatic context.',
            steps: [
              'Move briskly for 10 seconds, then freeze mid-gesture the moment you clap your hands.',
              'Examine the exact shape of your hands and torso without adjusting them.',
              'Speak 3 improvised lines in English justifying why your character is in that exact physical position.',
            ],
            selfCheckQuestion: 'Did you commit to the physical shape without apologizing or breaking character?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Thought Units & Punctuation Breath',
        objective: 'Map breath intakes to complete dramatic thoughts rather than arbitrary pauses.',
        coachTip:
          'Actors often pause at the end of printed lines instead of the end of thoughts. Always read from capital letter to period.',
        exercises: [
          {
            id: 'w1-s1',
            title: 'Breath-Marked Monologue Reading',
            durationSeconds: 150,
            focusTag: 'Text Scoring',
            objective: 'Perform the Week 1 monologue taking a calm breath only between distinct beats.',
            steps: [
              'Read the Week 1 monologue in the Teleprompter silently first, noting each of the 3 Beats.',
              'Speak Beat 1 on a single breath, pause cleanly to receive an imagined reaction, then inhale for Beat 2.',
              'Record one audio or video take in the Rehearsal Lab and listen back for rushed endings.',
            ],
            selfCheckQuestion: 'Did every sentence land cleanly through its final consonant?',
            prompterText:
              'Stop rushing. Look at the floorboards under your shoes. I did not come back for my coat. I came back because you stopped speaking mid-sentence.',
          },
          {
            id: 'w1-s2',
            title: 'Punctuation Echo',
            durationSeconds: 120,
            focusTag: 'Clarity',
            objective: 'Honor periods, commas, and dashes through clear vocal inflection.',
            steps: [
              'Read the Week 1 excerpt emphasizing a downward settled inflection at every period.',
              'Keep pitch buoyant across commas so the listener knows the thought is still unfolding.',
            ],
            selfCheckQuestion: 'Could a listener with closed eyes hear where each sentence began and ended?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 2,
    title: 'Vocal Resonance & Articulation',
    subtitle: 'Projecting effortlessly to the back row with crisp English diction',
    levelLabel: 'Foundation · Week 02',
    estimatedMinutes: 50,
    themeSummary:
      'Projection is not shouting—it is ringing resonance amplified by clean consonants. You will unlock chest, mask, and head placement while sharpening English plosives and vowels.',
    imageUrl: '/src/assets/images/week_presence_voice_1794923351865.jpg',
    imageAlt: 'Actor practicing vocal resonance and articulation drills in a rehearsal studio',
    monologue: {
      title: 'The Harbor Bell',
      playwrightStyle: 'Poetic Realism Excerpt',
      context:
        'Standing on a windy pier, you call out clearly to a boatman preparing to cast off.',
      lines: [
        {
          cue: 'BEAT 1 · CALL ACROSS DISTANCE',
          text: 'Hold that stern line! Do not slip the mooring before the fog bell clears the channel.',
          subtext: 'Project forward into the hard palate without pushing the throat.',
        },
        {
          cue: 'BEAT 2 · PRECISION',
          text: 'Every crate aboard carries winter lamp oil, dry salt, and letters sealed since October.',
          subtext: 'Tap every crisp T, D, K, and P so distance cannot swallow the words.',
        },
        {
          cue: 'BEAT 3 · RESOLVE',
          text: 'Look up from the oars. Give me three minutes, and I will cross that gangplank myself.',
          subtext: 'Anchor the final statement in warm, grounded chest resonance.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w2-ch1',
        skillKey: 'voice',
        title: '01. Chest, Mask & Head Resonance Chambers',
        startSec: 0,
        durationSec: 38,
        visualMode: 'resonance-bars',
        keyCue: 'Vibrate sternum ("Hah") · Buzz nose bridge ("Mee-May-Mah")',
        coachScript:
          'True stage projection comes from acoustic resonance, not throat force. Place fingertips on your breastbone and intone a warm "Hah" to awaken chest resonance. Now bring a bright hum forward behind your front teeth and nose bridge on "Mee-May-Mah-Moh-Moo". That facial mask buzz carries speech effortlessly across a five-hundred-seat house.',
        stagePoints: [{ label: 'Auditorium Throw', x: 0.5, y: 0.35 }],
      },
      {
        id: 'w2-ch2',
        skillKey: 'physicality',
        title: '02. Jaw Release & Ribcage Support Posture',
        startSec: 38,
        durationSec: 34,
        visualMode: 'breath-wave',
        keyCue: 'Massage masseter muscles · Keep sternum buoyant',
        coachScript:
          'A clenched jaw traps vocal tone inside the mouth. Gently circle the hinge of your jaw with your fingertips and let the lower jaw drop open by two finger-widths. When you project across a theatre, keep your sternum buoyant rather than collapsing forward as your breath empties.',
        stagePoints: [{ label: 'Open Posture', x: 0.5, y: 0.6 }],
      },
      {
        id: 'w2-ch3',
        skillKey: 'character',
        title: '03. Vocal Placement Reveals Temperament',
        startSec: 72,
        durationSec: 32,
        visualMode: 'subtext-beats',
        keyCue: 'Bright mask = urgency · Warm chest = quiet authority',
        coachScript:
          'A character rarely uses only one vocal color. Notice how shifting resonance into your bright forward mask communicates urgency or sharpness, whereas dropping into low chest resonance communicates calm authority or private dread. Let emotional urgency choose the resonance chamber.',
        stagePoints: [
          { label: 'Urgency Peak', x: 0.35, y: 0.45 },
          { label: 'Authority Ground', x: 0.65, y: 0.65 },
        ],
      },
      {
        id: 'w2-ch4',
        skillKey: 'improvisation',
        title: '04. Distance Calling Across the Stage',
        startSec: 104,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Send energy to the farthest corner without yelling',
        coachScript:
          'In partner improvisation, physical distance shapes vocal energy. Practice pitching an improvised warning across three imagined distances: an intimate whisper two feet away, a kitchen conversation, and a dockside call across thirty yards of water. Maintain clarity at every volume.',
        stagePoints: [
          { label: 'Caller (USL)', x: 0.22, y: 0.3 },
          { label: 'Listener (DSR)', x: 0.78, y: 0.75 },
        ],
      },
      {
        id: 'w2-ch5',
        skillKey: 'script',
        title: '05. Crisp Final Consonants on Stage Text',
        startSec: 136,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'Articulate final T, D, K, P, S — never swallow word endings',
        coachScript:
          'English carries meaning at the ends of words. On stage, dropped final consonants blur your character’s intelligence. Circle every final T, D, K, and P in The Harbor Bell excerpt and deliver them cleanly with the tip of the tongue and lips, even when speaking softly.',
        stagePoints: [{ label: 'Operative Consonants', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Mask Resonance & Articulatory Agility',
        objective: 'Direct vocal vibrations into the hard palate and sharpen tongue-tip consonants.',
        coachTip:
          'Think of throwing a paper airplane to the balcony rather than pushing a heavy crate. Projection rides on focused breath speed.',
        exercises: [
          {
            id: 'w2-v1',
            title: 'Sirens & Mask Buzz Scale',
            durationSeconds: 180,
            focusTag: 'Resonance',
            objective: 'Connect low chest tone smoothly into upper head resonance without a break.',
            steps: [
              'Glide smoothly up and down your vocal range on an "ng" (as in "sing") sound for 45 seconds.',
              'Chant "Mee-May-Mah-Moh-Moo" on a single comfortable pitch, feeling vibration behind your upper teeth.',
              'Step upward by half-tones four times, keeping the throat completely relaxed.',
            ],
            selfCheckQuestion: 'Did you feel a distinct buzz around your lips and nasal bridge?',
          },
          {
            id: 'w2-v2',
            title: 'English Plosive & Tongue Twister Circuit',
            durationSeconds: 150,
            focusTag: 'Diction',
            objective: 'Warm up lips, tongue tip, and soft palate for crisp English articulation.',
            steps: [
              'Speak cleanly 3 times: "Pa-ta-ka, ba-da-ga, pa-ta-ka-ta-pa" accelerating without slurring.',
              'Articulate 3 times: "Red leather, yellow leather, crisp black dockside rope."',
              'Articulate 3 times: "Three bitter winter nights brought bright lanterns to the pier."',
            ],
            selfCheckQuestion: 'Were both the middle and final consonants equally audible at speed?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Ribcage Buoyancy Under Projection',
        objective: 'Prevent upper-chest collapse and neck strain when calling across distance.',
        coachTip:
          'Keep the back of your neck long when calling out; tilting your chin upward pinches the vocal folds.',
        exercises: [
          {
            id: 'w2-p1',
            title: 'Wall-Aligned Calling Posture',
            durationSeconds: 120,
            focusTag: 'Alignment',
            objective: 'Feel vertical spine alignment while speaking loud text.',
            steps: [
              'Stand with heels, shoulder blades, and the back of your head lightly touching a wall.',
              'Deliver Beat 1 of The Harbor Bell loudly toward the opposite wall without jutting your chin forward.',
              'Step one pace forward and replicate that exact sensation in open space.',
            ],
            selfCheckQuestion: 'Did your chin stay level instead of lifting during the loud call?',
          },
          {
            id: 'w2-p2',
            title: 'Weight Transfer on Vocal Throw',
            durationSeconds: 120,
            focusTag: 'Dynamic Impulse',
            objective: 'Pair vocal projection with grounded forward weight shift.',
            steps: [
              'Imagine tossing a beanbag to an unseen partner 25 feet away on the word "Hold!".',
              'Shift weight smoothly onto your front foot as the phrase leaves your lips.',
            ],
            selfCheckQuestion: 'Did physical momentum make your voice carry with less throat effort?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Vocal Energy Matched to Urgency',
        objective: 'Adjust vocal color and urgency authentically to match high-stakes situations.',
        coachTip:
          'Shouting often masks unclear intention. Know specifically what happens if the listener fails to hear you.',
        exercises: [
          {
            id: 'w2-c1',
            title: 'Three Distances, One Urgent Secret',
            durationSeconds: 180,
            focusTag: 'Vocal Scale',
            objective: 'Maintain urgent subtext from intimate whisper to full auditorium volume.',
            steps: [
              'Speak Beat 2 of The Harbor Bell to a partner standing 2 feet away—high urgency, low volume.',
              'Speak the same line across a 12-foot rehearsal room.',
              'Speak the same line to the back wall 35 feet away while preserving every emotional detail.',
            ],
            selfCheckQuestion: 'Did your emotional truth stay intact even at full projection?',
          },
          {
            id: 'w2-c2',
            title: 'Resonance Character Switch',
            durationSeconds: 120,
            focusTag: 'Characterization',
            objective: 'Explore how chest vs. nasal-mask resonance shapes character age and temperament.',
            steps: [
              'Deliver Beat 3 anchored in warm low chest resonance (measured, seasoned captain).',
              'Deliver Beat 3 in brisk forward mask resonance (anxious, breathless messenger).',
            ],
            selfCheckQuestion: 'How did changing resonance alone alter your character’s perceived authority?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Call-and-Response Acoustic Space',
        objective: 'Improvise dialogue shaped by real room acoustics and physical barriers.',
        coachTip:
          'Great actors listen for how the room bounces their voice back—pause long enough for the sound to land.',
        exercises: [
          {
            id: 'w2-i1',
            title: 'Across the Crowded Station',
            durationSeconds: 150,
            focusTag: 'Projection Improv',
            objective: 'Deliver clear improvised directions over imagined ambient noise.',
            steps: [
              'Picture a noisy train platform separating you from a departing friend.',
              'Improvise 45 seconds of clear, urgent English directions ("Platform four, red satchel, meet at the clocktower!").',
              'Keep every consonant crisp without straining your throat.',
            ],
            selfCheckQuestion: 'Did you keep breathing deeply between urgent calls?',
          },
          {
            id: 'w2-i2',
            title: 'Whispered Conspiracy to Public Toast',
            durationSeconds: 120,
            focusTag: 'Dynamic Contrast',
            objective: 'Transition instantaneously from guarded intimacy to public projection.',
            steps: [
              'Improvise 20 seconds whispering a secret warning to a tablemate.',
              'Immediately stand and deliver a 20-second public celebratory toast in the opposite emotional register.',
            ],
            selfCheckQuestion: 'Was your whispered English still intelligible on recording playback?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Consonant & Vowel Mapping',
        objective: 'Use crisp consonants for intellect and open vowels for emotional release.',
        coachTip:
          'Vowels carry the heart of the line; consonants carry the brain of the line.',
        exercises: [
          {
            id: 'w2-s1',
            title: 'Consonant-Only & Vowel-Only Pass',
            durationSeconds: 180,
            focusTag: 'Text Craft',
            objective: 'Isolate musical vowels and structural consonants inside The Harbor Bell.',
            steps: [
              'Speak Beat 2 sustaining only the vowel sounds slowly to discover its emotional melody.',
              'Speak Beat 2 whispering only the crisp consonants with zero vocal cord hum.',
              'Put both together and record a full-voice take in the Rehearsal Lab.',
            ],
            selfCheckQuestion: 'Could you hear sharper word boundaries in your final recorded take?',
            prompterText:
              'Hold that stern line! Do not slip the mooring before the fog bell clears the channel. Every crate aboard carries winter lamp oil, dry salt, and letters sealed since October.',
          },
          {
            id: 'w2-s2',
            title: 'End-of-Line Support',
            durationSeconds: 120,
            focusTag: 'Breath Carry',
            objective: 'Prevent energy from dropping off on the last three words of each sentence.',
            steps: [
              'Mark the final three words of every sentence in The Harbor Bell.',
              'Speak the full monologue driving vocal energy all the way through the final word.',
            ],
            selfCheckQuestion: 'Did your final words ("October", "myself") land with full energy?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 3,
    title: 'Stage Geography & Blocking',
    subtitle: 'Commanding stage zones, sightlines, crosses, and motivated movement',
    levelLabel: 'Craft · Week 03',
    estimatedMinutes: 55,
    themeSummary:
      'Every square foot of a stage holds dramatic weight. This week teaches standard English stage geography, clean blocking crosses, and Laban movement qualities so every step means something.',
    imageUrl: '/src/assets/images/week_blocking_stage_1794923353081.jpg',
    imageAlt: 'Director and actor planning stage blocking tape marks on a dark wooden theatre floor',
    monologue: {
      title: 'The Drawing Room Confrontation',
      playwrightStyle: 'Modern Naturalistic Drama',
      context:
        'You cross from the doorway (Upstage Left) toward a desk (Downstage Right) holding an unopened letter.',
      lines: [
        {
          cue: 'BEAT 1 · UPSTAGE ENTRANCE',
          text: 'You left the study door ajar. Anyone in the hallway could have heard you.',
          subtext: 'Hold Upstage Left briefly to claim height and perspective.',
        },
        {
          cue: 'BEAT 2 · THE CROSS',
          text: 'I am placing this envelope between us so neither of us can pretend it never arrived.',
          subtext: 'Cross decisively on the action; arrive at the desk before the last word.',
        },
        {
          cue: 'BEAT 3 · OPEN UP',
          text: 'Read the signature. Then tell me why my name is written in your handwriting.',
          subtext: 'Cheat your shoulders slightly open to the audience as you challenge.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w3-ch1',
        skillKey: 'voice',
        title: '01. Speaking While Moving Across Stage',
        startSec: 0,
        durationSec: 34,
        visualMode: 'breath-wave',
        keyCue: 'Never let footfalls bounce your vocal line',
        coachScript:
          'When blocking requires a fast cross, untrained actors let each footstep jar their diaphragm. Keep your knees softly cushioned and glide through the heels-to-toes transfer so your breath column remains calm and unbroken while speaking on the move.',
        stagePoints: [
          { label: 'Start USL', x: 0.22, y: 0.28 },
          { label: 'Arrive DSR', x: 0.72, y: 0.74 },
        ],
      },
      {
        id: 'w3-ch2',
        skillKey: 'physicality',
        title: '02. Nine Stage Zones & Open Turns',
        startSec: 34,
        durationSec: 40,
        visualMode: 'stage-blocking',
        keyCue: 'Upstage = away from audience · Downstage = toward audience · Left/Right = actor’s perspective',
        coachScript:
          'In English theatre, stage directions are always named from the actor facing the audience: Downstage is closest to the seats, Upstage is farthest back, Stage Right is to your right, Stage Left to your left. Downstage Center carries maximum intimacy; Upstage creates mystery or looming power. Always turn open toward the audience rather than turning your back.',
        stagePoints: [
          { label: 'USL (Entrance)', x: 0.2, y: 0.25 },
          { label: 'CS (Pivot)', x: 0.5, y: 0.5 },
          { label: 'DSR (Desk)', x: 0.78, y: 0.75 },
        ],
      },
      {
        id: 'w3-ch3',
        skillKey: 'character',
        title: '03. Motivated Crosses vs. Wandering',
        startSec: 74,
        durationSec: 34,
        visualMode: 'subtext-beats',
        keyCue: 'Move only when a thought shifts: Approach, Retreat, or Anchor',
        coachScript:
          'Random pacing leaks dramatic tension. Every stage cross must serve one of three inner impulses: closing distance to confront or comfort, widening distance to escape or withhold, or changing plane to mark a decision. Arrive cleanly on your mark before delivering a pivotal revelation.',
        stagePoints: [
          { label: 'Impulse Trigger', x: 0.3, y: 0.35 },
          { label: 'Decision Mark', x: 0.65, y: 0.68 },
        ],
      },
      {
        id: 'w3-ch4',
        skillKey: 'improvisation',
        title: '04. Spatial Hierarchy & Stage Pictures',
        startSec: 108,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Upstage actor commands focus · Triangles beat flat lines',
        coachScript:
          'Notice how stage geometry tells the story even with the sound muted. Standing Upstage forces a Downstage partner to turn back, giving the Upstage actor natural visual dominance. Arrange partners in diagonals and triangles rather than flat horizontal rows.',
        stagePoints: [
          { label: 'Dominant (USC)', x: 0.5, y: 0.26 },
          { label: 'Partner A (DSL)', x: 0.26, y: 0.72 },
          { label: 'Partner B (DSR)', x: 0.74, y: 0.72 },
        ],
      },
      {
        id: 'w3-ch5',
        skillKey: 'script',
        title: '05. Decoding Stage Shorthand (X, USL, DSR)',
        startSec: 140,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'X = Cross · CS = Center Stage · Beat = Intention Shift',
        coachScript:
          'Prompt books use crisp blocking shorthand: "X DSR" means cross downstage right; "Counter" means adjust slightly so you stay visible behind another actor. Write blocking cues in pencil in the right-hand margin of your script aligned precisely to the word that triggers the step.',
        stagePoints: [{ label: 'Margin Cue', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Vocal Continuity During Movement',
        objective: 'Keep breath and pitch steady during brisk crosses, turns, and kneeling.',
        coachTip:
          'Exhale smoothly as you sit or rise so your voice never catches when your legs work.',
        exercises: [
          {
            id: 'w3-v1',
            title: 'Walk-and-Speak Smooth Glide',
            durationSeconds: 150,
            focusTag: 'Breath Stability',
            objective: 'Deliver Beat 2 while crossing diagonally across the room without vocal bounce.',
            steps: [
              'Trace a 10-foot diagonal path across your floor.',
              'Speak Beat 2 of The Drawing Room Confrontation aloud while walking briskly along the diagonal.',
              'Soften knees and keep your eye-line level with the far wall.',
            ],
            selfCheckQuestion: 'Did your voice sound completely steady on recording playback while walking?',
          },
          {
            id: 'w3-v2',
            title: 'Sit-and-Stand Unbroken Phrase',
            durationSeconds: 120,
            focusTag: 'Support',
            objective: 'Transition from standing to seated on a chair mid-sentence without breaking vocal tone.',
            steps: [
              'Place a chair center space. Begin speaking Beat 1 standing.',
              'Sit smoothly during the second sentence without dropping volume or gasping.',
            ],
            selfCheckQuestion: 'Did the phrase remain smooth through the moment your weight met the chair?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Stage Zones & Cheating Out',
        objective: 'Master the 9-grid stage map and keep face/chest open toward the audience.',
        coachTip:
          'In proscenium theatre, a slight 3/4 turn ("cheating out") lets both your partner and the audience read your eyes.',
        exercises: [
          {
            id: 'w3-p1',
            title: '9-Zone Floor Grid Navigation',
            durationSeconds: 180,
            focusTag: 'Stage Geography',
            objective: 'Internalize USL, USC, USR, SL, CS, SR, DSL, DSC, DSR instantly.',
            steps: [
              'Designate one wall of your room as the "Audience".',
              'Call out each direction aloud ("Cross USL!", "Cross DSR!", "Hold DSC!") and move crisply to that exact zone.',
              'Practice turning toward the "Audience" (open turn) on every arrival.',
            ],
            selfCheckQuestion: 'Could you move to Stage Left vs. Stage Right without hesitating?',
          },
          {
            id: 'w3-p2',
            title: 'Laban Effort Walks (Glide vs. Slash)',
            durationSeconds: 150,
            focusTag: 'Movement Quality',
            objective: 'Contrast sustained light gliding with sudden direct slashing motion.',
            steps: [
              'Walk the room for 45 seconds using Laban "Glide" (smooth, light, direct).',
              'Switch for 45 seconds to Laban "Press" (heavy, sustained, direct).',
              'Deliver Beat 3 from each physical quality and note the contrast.',
            ],
            selfCheckQuestion: 'Which Laban quality made the confrontation feel sharper without rushing?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Distance as Psychological Action',
        objective: 'Use physical proximity and retreat to express shifting emotional tactics.',
        coachTip:
          'Never cross just because you feel restless. Cross to win something—or to protect yourself.',
        exercises: [
          {
            id: 'w3-c1',
            title: 'Approach, Hold, Retreat',
            durationSeconds: 180,
            focusTag: 'Blocking Motivation',
            objective: 'Perform all 3 beats of the Week 3 monologue with three distinct spatial intentions.',
            steps: [
              'Mark a chair Downstage Right as your scene partner.',
              'Beat 1 (USL): Observe from a safe distance.',
              'Beat 2: Cross briskly toward the chair to confront them with the letter.',
              'Beat 3: Step back one half-pace to force them to come to you.',
            ],
            selfCheckQuestion: 'Did each movement feel triggered by a clear internal realization?',
            prompterText:
              'You left the study door ajar. Anyone in the hallway could have heard you. I am placing this envelope between us so neither of us can pretend it never arrived.',
          },
          {
            id: 'w3-c2',
            title: 'The Power of Not Moving',
            durationSeconds: 120,
            focusTag: 'Restraint',
            objective: 'Deliver the entire confrontation standing completely anchored in one spot.',
            steps: [
              'Plant both feet Center Stage and deliver all 3 beats without taking a single step.',
              'Channel every urge to pace into focused eye-line and vocal precision.',
            ],
            selfCheckQuestion: 'How did stillness change the perceived danger of the scene?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Triangulation & Status Planes',
        objective: 'Use vertical height and stage depth to negotiate status spontaneously.',
        coachTip:
          'High status occupies space calmly; low status rushes or shrinks into edges.',
        exercises: [
          {
            id: 'w3-i1',
            title: 'Three-Mark Improvised Negotiation',
            durationSeconds: 150,
            focusTag: 'Spatial Storytelling',
            objective: 'Improvise a 60-second workplace conflict hitting three physical planes.',
            steps: [
              'Begin seated (Low Plane) making an awkward apology.',
              'Stand and cross Center (Mid Plane) as your character discovers leverage.',
              'Claim an Upstage standing angle (High Plane) to deliver your final ultimatum.',
            ],
            selfCheckQuestion: 'Did the audience eye-line follow your status shift naturally?',
          },
          {
            id: 'w3-i2',
            title: 'Prop Anchor Blocking',
            durationSeconds: 120,
            focusTag: 'Object Work',
            objective: 'Use a single everyday prop (keys, envelope, cup) as a blocking pivot.',
            steps: [
              'Improvise a 45-second goodbye scene where setting down a set of keys marks the turning point.',
              'Time the placement of the prop precisely in silence before your final line.',
            ],
            selfCheckQuestion: 'Did the silent prop action carry dramatic meaning on its own?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Blocking Notation & Beat Triggers',
        objective: 'Annotate scripts with clean blocking shorthand linked to specific cue words.',
        coachTip:
          'Write blocking cues next to the exact word that prompts the movement, never vaguely in the middle of a paragraph.',
        exercises: [
          {
            id: 'w3-s1',
            title: 'Prompt-Book Shorthand Marking',
            durationSeconds: 150,
            focusTag: 'Script Prep',
            objective: 'Score the Week 3 monologue with standard shorthand and run it from memory/prompter.',
            steps: [
              'Assign three shorthand cues: [Enter USL], [X DSR on "envelope"], [Open 3/4 on "signature"].',
              'Rehearse twice hitting each physical mark on its exact trigger word.',
            ],
            selfCheckQuestion: 'Did arriving on DSR right before "signature" sharpen the climax?',
          },
          {
            id: 'w3-s2',
            title: 'Timing the Cross Before the Line',
            durationSeconds: 120,
            focusTag: 'Rhythm',
            objective: 'Contrast moving BEFORE a line, DURING a line, and AFTER a line.',
            steps: [
              'Run Beat 2 moving before speaking, then moving while speaking, then speaking first and moving after.',
              'Record the variation that feels most threatening and truthful.',
            ],
            selfCheckQuestion: 'Which timing choice created the cleanest punctuation for the audience?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 4,
    title: 'Objective, Obstacle & Subtext',
    subtitle: 'Playing active transitive verbs and what remains unspoken beneath dialogue',
    levelLabel: 'Craft · Week 04',
    estimatedMinutes: 55,
    themeSummary:
      'Great actors never play adjectives like "angry" or "sad." They pursue a concrete Objective against a fierce Obstacle using changing Tactics—while the true meaning hides in the subtext.',
    imageUrl: '/src/assets/images/week_blocking_stage_1794923353081.jpg',
    imageAlt: 'Rehearsal table with annotated playscripts and director notes',
    monologue: {
      title: 'The Quiet Packing',
      playwrightStyle: 'Subtext Scene Study',
      context:
        'You tell a longtime partner you are only leaving for the weekend—yet you are packing everything permanently.',
      lines: [
        {
          cue: 'BEAT 1 · DEFLECT',
          text: 'The train leaves at four, so please stop hovering by the wardrobe.',
          subtext: 'Surface: practical haste. Subtext: If you ask me to stay, I might break.',
        },
        {
          cue: 'BEAT 2 · TEST',
          text: 'I left the spare house key beside the kettle where it always sits.',
          subtext: 'Surface: routine housekeeping. Subtext: Notice that I am returning my key.',
        },
        {
          cue: 'BEAT 3 · CONCEAL',
          text: 'Of course I will call when I reach Edinburgh. Why are you looking at me like that?',
          subtext: 'Surface: casual reassurance. Subtext: Don’t look inside the suitcase.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w4-ch1',
        skillKey: 'voice',
        title: '01. Inflection Carrying Hidden Subtext',
        startSec: 0,
        durationSec: 34,
        visualMode: 'resonance-bars',
        keyCue: 'Light words + heavy pauses expose unspoken truth',
        coachScript:
          'When dialogue says "I am completely fine," your voice reveals the truth not by melodrama, but through tiny micro-hesitations, shortened vowels, or breath held back before a key noun. Keep the surface tone polite while letting the breath betray the cost.',
        stagePoints: [{ label: 'Vocal Restraint', x: 0.5, y: 0.5 }],
      },
      {
        id: 'w4-ch2',
        skillKey: 'physicality',
        title: '02. Physical Contradiction & Micro-Tension',
        startSec: 34,
        durationSec: 34,
        visualMode: 'stage-blocking',
        keyCue: 'Hands busy with mundane task · Eyes avoiding contact',
        coachScript:
          'Subtext lives visibly in what your body does while your mouth tells a polite lie. Folding a coat neatly while your jaw tightens, or smiling toward the door while your weight pulls back—physical contradiction invites the audience to lean forward and read between the lines.',
        stagePoints: [
          { label: 'Suitcase Task', x: 0.4, y: 0.6 },
          { label: 'Partner Doorway', x: 0.75, y: 0.35 },
        ],
      },
      {
        id: 'w4-ch3',
        skillKey: 'character',
        title: '03. Objective, Obstacle & Action Verbs',
        startSec: 68,
        durationSec: 40,
        visualMode: 'subtext-beats',
        keyCue: 'Objective: What I want them to do · Tactic: Active transitive verb ("to soothe", "to corner")',
        coachScript:
          'Never play a mood; play a transitive verb directed at your scene partner. Ask: What do I want my partner to feel or do right now? That is your Objective. What stands in the way? That is your Obstacle. Every time a tactic fails, switch verbs—from "to reassure" to "to deflect" to "to test".',
        stagePoints: [
          { label: 'Actor Objective', x: 0.25, y: 0.5 },
          { label: 'Obstacle Wall', x: 0.5, y: 0.5 },
          { label: 'Partner Target', x: 0.75, y: 0.5 },
        ],
      },
      {
        id: 'w4-ch4',
        skillKey: 'improvisation',
        title: '04. Hidden Agenda Improvisation',
        startSec: 108,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Play ordinary dialogue while concealing a secret physical task',
        coachScript:
          'In real life, people rarely blurt out their deepest secret in the first sentence. Practice improvising an everyday errand—like borrowing a cup of sugar—while secretly trying to inspect a room without being caught. Notice how naturally subtext emerges from competing needs.',
        stagePoints: [
          { label: 'Surface Chat', x: 0.4, y: 0.6 },
          { label: 'Hidden Target', x: 0.7, y: 0.35 },
        ],
      },
      {
        id: 'w4-ch5',
        skillKey: 'script',
        title: '05. Scoring Verbs & Beat Shifts',
        startSec: 140,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'Draw a slash [ / ] where tactic shifts · Write verb above each beat',
        coachScript:
          'Take a pencil to The Quiet Packing script. Draw a clean bracket at each of the three beats, and write one strong transitive verb beside each: Beat 1 "to hurry them out"; Beat 2 "to leave a clue"; Beat 3 "to mask my panic". Now every line has forward drive.',
        stagePoints: [{ label: 'Beat Bracket', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Vocal Restraint & Pacing Under Pressure',
        objective: 'Deliver polite conversational lines while breath cadence reveals emotional stakes.',
        coachTip:
          'Speaking slightly faster on a reassurance often signals nervousness far better than trembling your voice.',
        exercises: [
          {
            id: 'w4-v1',
            title: 'Light Surface, Heavy Silence',
            durationSeconds: 150,
            focusTag: 'Subtext Voice',
            objective: 'Contrast brisk casual wording with weighted pauses between phrases.',
            steps: [
              'Speak Beat 1 of The Quiet Packing lightly and briskly.',
              'Hold 3 full seconds of silent breath before Beat 2.',
              'Speak Beat 2 slowly, letting the word "key" land quietly without emphasis.',
            ],
            selfCheckQuestion: 'Did the contrast between brisk speech and held silence create unspoken tension?',
          },
          {
            id: 'w4-v2',
            title: 'Three Tactic Inflections',
            durationSeconds: 120,
            focusTag: 'Vocal Tactics',
            objective: 'Speak "Why are you looking at me like that?" using three distinct verbs.',
            steps: [
              'Speak it using the verb TO CHARM.',
              'Speak it using the verb TO DEFLECT.',
              'Speak it using the verb TO CHALLENGE.',
            ],
            selfCheckQuestion: 'Did each verb produce an immediately recognizable vocal rhythm?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Physical Business & Contradiction',
        objective: 'Maintain grounded physical tasks that quietly reveal inner conflict.',
        coachTip:
          'Give your hands something specific to pack or fold—real tactile business prevents stiff gesturing.',
        exercises: [
          {
            id: 'w4-p1',
            title: 'The Suitcase Packing Drill',
            durationSeconds: 180,
            focusTag: 'Stage Business',
            objective: 'Fold two garments while delivering The Quiet Packing without freezing your hands artificially.',
            steps: [
              'Set a bag or folded jacket on a table.',
              'Fold neatly during Beat 1; pause your hands abruptly on "spare house key" in Beat 2.',
              'Resume zipping briskly during Beat 3 as if nothing is wrong.',
            ],
            selfCheckQuestion: 'Did pausing your hands on the reveal word amplify the subtext?',
          },
          {
            id: 'w4-p2',
            title: 'Eye-Line Avoidance vs. Lock',
            durationSeconds: 120,
            focusTag: 'Eye Focus',
            objective: 'Track exactly when the character risks looking at their partner.',
            steps: [
              'Keep eyes focused on the task through Beats 1 and 2.',
              'Look up sharply only on "Why are you looking at me like that?"',
            ],
            selfCheckQuestion: 'Did saving eye contact until Beat 3 make that moment magnetic?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Objectives, Obstacles & Transitive Verbs',
        objective: 'Replace vague emotion words with playable action verbs aimed at changing a partner.',
        coachTip:
          'Test every verb with "I want to ___ you." If it fits ("to persuade", "to disarm", "to test"), it is playable.',
        exercises: [
          {
            id: 'w4-c1',
            title: 'Action-Verb Monologue Run',
            durationSeconds: 180,
            focusTag: 'Tactic Shift',
            objective: 'Play three unmistakably different verbs across the three beats of Week 4.',
            steps: [
              'Play Beat 1 to DISMISS.',
              'Play Beat 2 to TEST.',
              'Play Beat 3 to REASSURE.',
              'Record a video self-tape and watch with sound muted first to verify physical tactic shifts.',
            ],
            selfCheckQuestion: 'Even with sound muted, could you tell where each tactic changed?',
            prompterText:
              'The train leaves at four, so please stop hovering by the wardrobe. I left the spare house key beside the kettle where it always sits. Of course I will call when I reach Edinburgh. Why are you looking at me like that?',
          },
          {
            id: 'w4-c2',
            title: 'Raising the Obstacle',
            durationSeconds: 120,
            focusTag: 'Stakes',
            objective: 'Imagine your partner stepping in front of the door to raise stakes.',
            steps: [
              'Imagine your partner refuses to move out of the doorway after Beat 1.',
              'Re-run Beats 2 and 3 fighting through that stronger obstacle.',
            ],
            selfCheckQuestion: 'Did a stronger imaginary obstacle sharpen your focus automatically?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Secret Subtext Solo Improv',
        objective: 'Sustain believable everyday dialogue while hiding an urgent secret.',
        coachTip:
          'Never wink at the camera or over-act the secret—commit 100% to appearing ordinary.',
        exercises: [
          {
            id: 'w4-i1',
            title: 'The Borrowed Umbrella',
            durationSeconds: 150,
            focusTag: 'Hidden Agenda',
            objective: 'Improvise polite neighborly small talk while concealing you broke their heirloom.',
            steps: [
              'Set a 60-second timer.',
              'Improvise returning a borrowed umbrella in polite English while trying to leave before they open it.',
              'Maintain warm politeness even as questions get closer to the truth.',
            ],
            selfCheckQuestion: 'Did keeping the surface polite make the comedy/tension sharper?',
          },
          {
            id: 'w4-i2',
            title: 'Switch the Subtext Mid-Stream',
            durationSeconds: 120,
            focusTag: 'Pivot',
            objective: 'Repeat the exact phrase "Thank you for coming" under two opposite subtexts.',
            steps: [
              'Improvise greeting a guest when you secretly cannot wait for them to leave.',
              'Halfway through, pivot to greeting someone you feared would never arrive.',
            ],
            selfCheckQuestion: 'Did the pivot feel effortless and unforced?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Text vs. Subtext Dual Scoring',
        objective: 'Write explicit subtext translations beside every scripted line.',
        coachTip:
          'Before memorizing lines, write out what the character really means in plain blunt speech.',
        exercises: [
          {
            id: 'w4-s1',
            title: 'Speak the Subtext, Then the Script',
            durationSeconds: 180,
            focusTag: 'Subtext Mapping',
            objective: 'Internalize hidden emotional stakes before returning to the playwright’s exact words.',
            steps: [
              'Speak only the Subtext column of Week 4 aloud with full honesty.',
              'Immediately speak the actual scripted lines while keeping that exact inner truth alive.',
            ],
            selfCheckQuestion: 'Did speaking the blunt subtext first deepen the scripted lines?',
          },
          {
            id: 'w4-s2',
            title: 'Beat-Boundary Audit',
            durationSeconds: 120,
            focusTag: 'Structure',
            objective: 'Identify the single line where the character’s strategy shifts most sharply.',
            steps: [
              'Review The Quiet Packing and mark the exact word where the defense slips.',
              'Rehearse holding a half-second stillness right before that word.',
            ],
            selfCheckQuestion: 'Did that half-second pause reveal the shift without feeling theatrical?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 5,
    title: 'Listening, Status & Ensemble',
    subtitle: 'Active receiving, status transactions, and impulse-driven scene partnership',
    levelLabel: 'Ensemble · Week 05',
    estimatedMinutes: 55,
    themeSummary:
      'Acting happens in the space between actors, not inside one actor’s head. This week develops fierce listening, Meisner-style impulse response, and fluid high/low status interplay.',
    imageUrl: '/src/assets/images/week_ensemble_truth_1794923351545.jpg',
    imageAlt: 'Drama conservatory ensemble seated in a semicircle practicing active listening',
    monologue: {
      title: 'The Audition Callback',
      playwrightStyle: 'Two-Hander Response Study (Solo Cue Format)',
      context:
        'Your scene partner keeps interrupting with excuses; you listen completely before shifting status.',
      lines: [
        {
          cue: 'BEAT 1 · RECEIVE FIRST',
          text: 'Wait—say that again slowly. You told the producer the rewrite was my idea?',
          subtext: 'Take three seconds to absorb the partner’s confession before replying.',
        },
        {
          cue: 'BEAT 2 · STATUS SHIFT',
          text: 'Sit down. No, do not reach for your bag. You owe me thirty seconds of honesty.',
          subtext: 'Claim calm high status through steady breath and unhurried tempo.',
        },
        {
          cue: 'BEAT 3 · SHARED GROUND',
          text: 'If we walk back into that room together, we tell the same story—word for word.',
          subtext: 'Offer an alliance rather than a triumph.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w5-ch1',
        skillKey: 'voice',
        title: '01. Vocal Tempo & Status Authority',
        startSec: 0,
        durationSec: 34,
        visualMode: 'resonance-bars',
        keyCue: 'High status finishes thoughts cleanly · Low status rushes or trails off',
        coachScript:
          'Status lives audibly in vocal tempo and sentence endings. Low-status speech often rushes to avoid interruption and adds upward inflection on statements. High-status speech claims silence comfortably, breathes calmly before replying, and drops cleanly at the period.',
        stagePoints: [{ label: 'Tempo Control', x: 0.5, y: 0.5 }],
      },
      {
        id: 'w5-ch2',
        skillKey: 'physicality',
        title: '02. Head Stillness & Eye-Line Steadiness',
        startSec: 34,
        durationSec: 34,
        visualMode: 'stage-blocking',
        keyCue: 'High status holds head level · Low status nods excessively and touches face',
        coachScript:
          'Watch Keith Johnstone’s classic status cues: excessive head nodding, fidgeting hands, and broken eye contact signal low status. Keeping your head steady while listening and holding unhurried eye contact immediately radiates quiet authority—even at a whisper.',
        stagePoints: [
          { label: 'Steady Axis', x: 0.5, y: 0.55 },
        ],
      },
      {
        id: 'w5-ch3',
        skillKey: 'character',
        title: '03. Active Listening Changes You',
        startSec: 68,
        durationSec: 34,
        visualMode: 'subtext-beats',
        keyCue: 'React visibly BEFORE your mouth opens',
        coachScript:
          'Never rehearse your next line in your head while your partner is speaking. Listen as if you have never heard those words before. Let the partner’s last syllable land on you, register the impact physically in breath and eyes, and allow that impulse to launch your reply.',
        stagePoints: [
          { label: 'Incoming Cue', x: 0.25, y: 0.5 },
          { label: 'Silent Impact', x: 0.5, y: 0.5 },
          { label: 'Impulse Launch', x: 0.75, y: 0.5 },
        ],
      },
      {
        id: 'w5-ch4',
        skillKey: 'improvisation',
        title: '04. Status Seesaw & "Yes, And" Momentum',
        startSec: 102,
        durationSec: 38,
        visualMode: 'ensemble-circle',
        keyCue: 'Accept every offer · Raise stakes · Track status exchange',
        coachScript:
          'Strong ensemble work thrives on "Yes, and": accept your partner’s reality completely and build on it. Watch the status seesaw—when one character drops in status, the partner often rises to balance the scene. Practice riding those shifts fluidly without pre-planning.',
        stagePoints: [
          { label: 'Offer A', x: 0.3, y: 0.5 },
          { label: 'Accept & Build B', x: 0.7, y: 0.5 },
          { label: 'Ensemble Center', x: 0.5, y: 0.72 },
        ],
      },
      {
        id: 'w5-ch5',
        skillKey: 'script',
        title: '05. Cue Pickup & Listening Beats',
        startSec: 140,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'Cue pickup = instant reply · Earned beat = silent reception',
        coachScript:
          'In dialogue scripts, distinguish between a sharp cue pickup—where you jump immediately onto your partner’s final word—and an earned beat of silence where a shocking piece of news forces you to re-evaluate everything. Both belong to active listening.',
        stagePoints: [{ label: 'Cue Timing', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Status Through Vocal Cadence',
        objective: 'Control pitch endings, pause length, and speaking speed to project high or low status.',
        coachTip:
          'Taking one calm breath before answering an insult makes you instantly appear higher status than snapping back.',
        exercises: [
          {
            id: 'w5-v1',
            title: 'High vs. Low Status Line Readings',
            durationSeconds: 150,
            focusTag: 'Vocal Status',
            objective: 'Deliver Beat 2 first in apologetic low status, then in calm high status.',
            steps: [
              'Speak Beat 2 rushing slightly with hesitant upward inflections.',
              'Reset. Take a 2-second calm breath, hold steady pitch, and land every period downward.',
              'Compare both recordings in the Rehearsal Lab.',
            ],
            selfCheckQuestion: 'How clearly did pacing and downward endings change perceived authority?',
          },
          {
            id: 'w5-v2',
            title: 'Echo & Shift Drill',
            durationSeconds: 120,
            focusTag: 'Vocal Listening',
            objective: 'Receive an imagined line’s vocal energy and answer organically.',
            steps: [
              'Imagine a partner shouting an excuse at you; answer softly on Beat 1.',
              'Imagine a partner whispering guiltily; answer firmly on Beat 2.',
            ],
            selfCheckQuestion: 'Did answering contrastingly feel more dynamic than matching their volume?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Status Posture & Head Stillness',
        objective: 'Embody clear status levels through spine stillness, hand placement, and gaze.',
        coachTip:
          'Hands hovering near your face or neck almost always lower your status onstage.',
        exercises: [
          {
            id: 'w5-p1',
            title: 'Status Scale 1 to 10 Walk',
            durationSeconds: 180,
            focusTag: 'Physical Status',
            objective: 'Experience the physical spectrum from Status 2 (shrinking) to Status 9 (effortless command).',
            steps: [
              'Walk the room for 45 seconds as Status 2 (fidgeting, darting eyes, quick short steps).',
              'Shift smoothly to Status 5 (peer equality, open posture).',
              'Shift to Status 9 (still head, slow deliberate turns, generous space between arms and ribs).',
            ],
            selfCheckQuestion: 'Could you inhabit Status 9 calmly without looking stiff or cartoonish?',
          },
          {
            id: 'w5-p2',
            title: 'Zero-Nod Listening',
            durationSeconds: 90,
            focusTag: 'Presence',
            objective: 'Listen to an imagined 30-second monologue without nodding or smiling nervously.',
            steps: [
              'Face your camera mirror and run a 45-second timer.',
              'Imagine someone explaining a mistake; keep your head completely still and attentive.',
            ],
            selfCheckQuestion: 'Did head stillness make your facial reactions read more powerfully?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Listening Until Changed',
        objective: 'Allow an unseen partner’s imagined reaction to alter your tactic mid-scene.',
        coachTip:
          'Even in a solo monologue, your audience is watching you listen to the silence between lines.',
        exercises: [
          {
            id: 'w5-c1',
            title: 'Two-Beat Reaction Practice',
            durationSeconds: 180,
            focusTag: 'Reacting',
            objective: 'Leave real listening space before each beat of The Audition Callback.',
            steps: [
              'Wait 3 silent seconds hearing your partner’s excuse before speaking Beat 1.',
              'Wait 2 silent seconds seeing them reach for their bag before launching Beat 2.',
              'Soften visibly upon seeing them sit down before offering Beat 3.',
            ],
            selfCheckQuestion: 'Did every line feel provoked by what you imagined seeing?',
            prompterText:
              'Wait—say that again slowly. You told the producer the rewrite was my idea? Sit down. No, do not reach for your bag. You owe me thirty seconds of honesty. If we walk back into that room together, we tell the same story—word for word.',
          },
          {
            id: 'w5-c2',
            title: 'Status Reversal Run',
            durationSeconds: 120,
            focusTag: 'Dynamic Arc',
            objective: 'Begin Beat 1 rattled (Status 4) and climb to composed command by Beat 3 (Status 8).',
            steps: [
              'Enter rattled and off-balance on Beat 1.',
              'Anchor your heels and steady your breath before delivering Beat 2.',
            ],
            selfCheckQuestion: 'Was the status transition gradual and believable?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Meisner Repetition & Yes-And Flow',
        objective: 'Respond spontaneously from moment-to-moment impulse without over-thinking.',
        coachTip:
          'Stop editing your first idea—trust your first honest reaction and build forward.',
        exercises: [
          {
            id: 'w5-i1',
            title: 'Solo "Yes, And" Story Chain',
            durationSeconds: 150,
            focusTag: 'Acceptance',
            objective: 'Build a coherent 60-second English scene by accepting every surprising detail.',
            steps: [
              'Speak a random opening offer ("The chandelier is swinging again").',
              'Reply aloud as a second character using "Yes, and..." ("Yes, and the orchestra just packed their violins").',
              'Continue alternating characters for 60 seconds without saying "no" or blocking an idea.',
            ],
            selfCheckQuestion: 'Did every "Yes, and" raise the scene’s urgency?',
          },
          {
            id: 'w5-i2',
            title: 'Emotional Repetition Mirror',
            durationSeconds: 120,
            focusTag: 'Impulse',
            objective: 'Repeat a simple observation ("You’re smiling") letting tone shift authentically each time.',
            steps: [
              'Say "You’re smiling" 8 times in a row, reacting to an imagined partner’s changing expression.',
              'Let curiosity turn to suspicion, amusement, or relief without forcing.',
            ],
            selfCheckQuestion: 'Did repeating the same words free you to focus purely on emotional shift?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Cue Pickups & Earned Silence',
        objective: 'Score script transitions according to whether the character interrupts or absorbs.',
        coachTip:
          'If a cue is meant to be fast, begin breathing IN on your partner’s penultimate word so you are ready on their last.',
        exercises: [
          {
            id: 'w5-s1',
            title: 'Written Partner Cue Drill',
            durationSeconds: 150,
            focusTag: 'Cue Timing',
            objective: 'Practice interrupting an imagined cue on Beat 1 vs. holding an earned pause on Beat 3.',
            steps: [
              'Speak an imagined partner cue ("Listen, I panicked and mentioned—") then interrupt cleanly on "Wait—".',
              'After Beat 2, hold 3 full seconds of silent listening before Beat 3.',
            ],
            selfCheckQuestion: 'Did the contrast between quick interruption and earned pause sharpen the scene?',
          },
          {
            id: 'w5-s2',
            title: 'Status Margin Tracking',
            durationSeconds: 120,
            focusTag: 'Scoring',
            objective: 'Annotate status numbers (1–10) beside each beat in the script.',
            steps: [
              'Assign status levels to Beats 1, 2, and 3 of The Audition Callback.',
              'Rehearse hitting the exact physical/vocal status shift at each number change.',
            ],
            selfCheckQuestion: 'Did numeric status markers make your rehearsal choices cleaner?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 6,
    title: 'Emotional Truth & Sensory Memory',
    subtitle: 'Access authentic feeling through sensory detail, given circumstances, and release',
    levelLabel: 'Depth · Week 06',
    estimatedMinutes: 60,
    themeSummary:
      'Forcing tears or anger produces hollow melodrama. True feeling awakens when an actor commits deeply to sensory detail—cold air, dry ink, heavy wool—and Stanislavski’s Given Circumstances.',
    imageUrl: '/src/assets/images/week_ensemble_truth_1794923351545.jpg',
    imageAlt: 'Actors immersed in sensory recall and emotional truth rehearsal',
    monologue: {
      title: 'The Winter Porch',
      playwrightStyle: 'Memory & Sensory Realism',
      context:
        'You hold a tin box found in an attic during the first frost of November, speaking to a sibling inside.',
      lines: [
        {
          cue: 'BEAT 1 · SENSORY ANCHOR',
          text: 'The lid was rusted shut until I warmed the hinge between my palms.',
          subtext: 'Feel the cold tin and stiffness in your fingers.',
        },
        {
          cue: 'BEAT 2 · DISCOVERY',
          text: 'She kept every theatre stub from that summer—even the torn one from the rainstorm.',
          subtext: 'Discover the paper tickets for the very first time right now.',
        },
        {
          cue: 'BEAT 3 · ACCEPTANCE',
          text: 'Bring two mugs out here before the frost settles. We ought to read the dates together.',
          subtext: 'Move from private grief toward warmth and connection.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w6-ch1',
        skillKey: 'voice',
        title: '01. Breath Vulnerability Without Throat Squeeze',
        startSec: 0,
        durationSec: 36,
        visualMode: 'breath-wave',
        keyCue: 'When emotion rises, drop shoulders and widen the exhale',
        coachScript:
          'When real emotion arrives, many actors instinctively tighten their throat to "hold it in" or "push it out." Instead, drop your shoulders and let the exhale widen gently. Vulnerability sounds truest when the throat remains open and the breath simply trembles or slows naturally.',
        stagePoints: [{ label: 'Open Emotional Breath', x: 0.5, y: 0.6 }],
      },
      {
        id: 'w6-ch2',
        skillKey: 'physicality',
        title: '02. Tactile Sensory Recall in Hands & Skin',
        startSec: 36,
        durationSec: 34,
        visualMode: 'stage-blocking',
        keyCue: 'Weight, temperature, texture awaken authentic posture',
        coachScript:
          'Sensory memory engages the nervous system faster than abstract thoughts. Before touching an imaginary tin box or winter railing, recall exact physical sensations: stinging cold metal on your fingertips, damp wool around your collar, the light weight of brittle paper.',
        stagePoints: [
          { label: 'Porch Step', x: 0.4, y: 0.68 },
          { label: 'House Door', x: 0.72, y: 0.35 },
        ],
      },
      {
        id: 'w6-ch3',
        skillKey: 'character',
        title: '03. Given Circumstances & Fresh Discovery',
        startSec: 70,
        durationSec: 38,
        visualMode: 'subtext-beats',
        keyCue: 'Who · Where · When · What happened just before · Never anticipate',
        coachScript:
          'Anchor every scene in Stanislavski’s Given Circumstances: time of night, weather, relationship history, and immediate preceding event. Most importantly, practice the illusion of the first time—do not react to Beat 2 while you are still speaking Beat 1.',
        stagePoints: [
          { label: 'Circumstance Root', x: 0.3, y: 0.55 },
          { label: 'Live Discovery', x: 0.7, y: 0.55 },
        ],
      },
      {
        id: 'w6-ch4',
        skillKey: 'improvisation',
        title: '04. Sensory Environment Transformation',
        startSec: 108,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Temperature and weather reshape every movement and breath',
        coachScript:
          'Improvise entering the exact same space under three distinct sensory climates: biting November frost, stifling August humidity, and sudden torrential rain. Let the climate alter your breathing cadence and posture before you speak a single word.',
        stagePoints: [
          { label: 'Frost', x: 0.25, y: 0.5 },
          { label: 'Heat', x: 0.5, y: 0.5 },
          { label: 'Rain', x: 0.75, y: 0.5 },
        ],
      },
      {
        id: 'w6-ch5',
        skillKey: 'script',
        title: '05. Mapping Discovery Words in Text',
        startSec: 140,
        durationSec: 32,
        visualMode: 'script-scoring',
        keyCue: 'Underline words where the character sees something new',
        coachScript:
          'Scan The Winter Porch for active discovery words: "warmed", "every", "torn", "together". On stage, allow your eye-line to actually inspect the imaginary ticket stub before speaking the phrase about the rainstorm. Discovery always precedes speech.',
        stagePoints: [{ label: 'Discovery Cue', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Emotional Breath & Unforced Intimacy',
        objective: 'Keep the vocal channel open and clear during tender or vulnerable moments.',
        coachTip:
          'Never whisper into inaudibility during tender scenes—intimate truth still needs clean forward consonants.',
        exercises: [
          {
            id: 'w6-v1',
            title: 'Warm Sigh Into Vulnerable Text',
            durationSeconds: 150,
            focusTag: 'Vocal Openness',
            objective: 'Deliver Beat 2 softly while keeping the back of the throat wide and free.',
            steps: [
              'Take two slow sighing exhales to relax your chest.',
              'Speak Beat 2 of The Winter Porch quietly yet clearly enough for the back wall.',
              'Notice any urge to pinch your throat and gently release it.',
            ],
            selfCheckQuestion: 'Did the quiet line carry both tenderness and full intelligibility?',
          },
          {
            id: 'w6-v2',
            title: 'Pace of Memory',
            durationSeconds: 120,
            focusTag: 'Pacing',
            objective: 'Allow genuine memory recall to shape natural speech rhythm.',
            steps: [
              'Speak Beat 2 while genuinely picturing a specific rainy summer evening from memory.',
              'Let brief pauses happen naturally as images surface.',
            ],
            selfCheckQuestion: 'Did picturing a real sensory memory prevent mechanical pacing?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Sensory Memory & Imaginary Objects',
        objective: 'Create believable weight, temperature, and texture with invisible props.',
        coachTip:
          'Show temperature and weight through how fast your hands move and where your shoulders gather—not exaggerated shivering.',
        exercises: [
          {
            id: 'w6-p1',
            title: 'Cold Tin Box & Fragile Paper',
            durationSeconds: 180,
            focusTag: 'Object Work',
            objective: 'Miming an invisible metal box and delicate ticket stubs with real physical precision.',
            steps: [
              'Spend 45 seconds silently warming your palms around an imaginary cold tin box and prying open the rusted lid.',
              'Lift out imaginary thin paper tickets carefully between thumb and forefinger.',
              'Deliver Beats 1 and 2 while maintaining the box’s exact physical size and weight.',
            ],
            selfCheckQuestion: 'Did the invisible tin box feel consistent in size and weight throughout?',
          },
          {
            id: 'w6-p2',
            title: 'November Frost Posture',
            durationSeconds: 120,
            focusTag: 'Climate',
            objective: 'Let subtle cold air affect breath and ribcage posture truthfully.',
            steps: [
              'Inhale crisp imaginary winter air through your nose and draw your collar closer.',
              'Deliver Beat 3 calling warmly toward the house doorway.',
            ],
            selfCheckQuestion: 'Did the sensory climate feel lived-in rather than pantomimed?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Given Circumstances & First-Time Discovery',
        objective: 'Build rich backstories and avoid anticipating future lines.',
        coachTip:
          'When you reach Beat 2, forget that Beat 3 exists—live only in the immediate discovery.',
        exercises: [
          {
            id: 'w6-c1',
            title: 'Five Given Circumstances Bio',
            durationSeconds: 180,
            focusTag: 'Character Prep',
            objective: 'Answer the 5 W’s concisely before running the monologue.',
            steps: [
              'Speak aloud for 45 seconds in first person: Who am I? Where am I? What time is it? Who is inside the kitchen? Why did I climb to the attic?',
              'Immediately perform The Winter Porch carrying those exact answers.',
            ],
            selfCheckQuestion: 'Did naming the circumstances aloud make the opening line feel lived-in?',
            prompterText:
              'The lid was rusted shut until I warmed the hinge between my palms. She kept every theatre stub from that summer—even the torn one from the rainstorm. Bring two mugs out here before the frost settles. We ought to read the dates together.',
          },
          {
            id: 'w6-c2',
            title: 'See Before Speaking',
            durationSeconds: 120,
            focusTag: 'Presence',
            objective: 'See the torn ticket stub in silence before forming the words.',
            steps: [
              'Finish Beat 1, open the imaginary lid, look inside for 2 full seconds.',
              'Let the surprise of finding the torn stub trigger Beat 2.',
            ],
            selfCheckQuestion: 'Did seeing first make the line sound spontaneous?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Sensory Recall Improvisation',
        objective: 'Improvise personal, emotionally grounded monologues anchored in physical objects.',
        coachTip:
          'Specific details ("chipped blue teacup") unlock emotion faster than grand words ("eternal sorrow").',
        exercises: [
          {
            id: 'w6-i1',
            title: 'The Attic Keepsake',
            durationSeconds: 150,
            focusTag: 'Sensory Improv',
            objective: 'Pick up a real object near you and improvise a 60-second memory around it.',
            steps: [
              'Choose any real object within reach (a mug, notebook, key, or jacket).',
              'Describe its texture, scratches, and scent for 20 seconds.',
              'Transition into improvising who gave it to your character and why you kept it.',
            ],
            selfCheckQuestion: 'Did focusing on physical texture unlock surprising emotional honesty?',
          },
          {
            id: 'w6-i2',
            title: 'Sensory Cool-Down Reset',
            durationSeconds: 90,
            focusTag: 'Actor Care',
            objective: 'Step cleanly out of heavy emotional work back into neutral calm.',
            steps: [
              'Shake out arms and legs gently, take 3 deep breaths, and name 3 real objects in your room.',
              'Always close emotional practice cleanly so actor and character remain distinct.',
            ],
            selfCheckQuestion: 'Did the cool-down return you cleanly to relaxed neutral energy?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Image-Driven Script Scoring',
        objective: 'Link specific visual and tactile images to every noun in the text.',
        coachTip:
          'Never speak a vivid noun ("rainstorm", "frost") as a mere word—flash a concrete mental picture as you say it.',
        exercises: [
          {
            id: 'w6-s1',
            title: 'Nouns in Living Color',
            durationSeconds: 150,
            focusTag: 'Imagery',
            objective: 'Picture concrete details behind every key noun in The Winter Porch.',
            steps: [
              'Identify the 6 nouns: "lid", "hinge", "theatre stub", "rainstorm", "mugs", "frost".',
              'Pause briefly during practice to attach a vivid color, temperature, or sound to each.',
              'Run the monologue smoothly keeping those pictures alive.',
            ],
            selfCheckQuestion: 'Could you sense richer color and variety in your voice on playback?',
          },
          {
            id: 'w6-s2',
            title: 'Ending Shift Check',
            durationSeconds: 120,
            focusTag: 'Arc',
            objective: 'Ensure Beat 3 lifts outward toward connection rather than sinking into heaviness.',
            steps: [
              'Rehearse Beat 3 projecting warm invitation toward the kitchen doorway.',
              'Contrast the inward Beat 2 discovery with the outward Beat 3 offer.',
            ],
            selfCheckQuestion: 'Did the emotional arc clearly move from solitude to connection?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 7,
    title: 'Classical & Contemporary Text',
    subtitle: 'Iambic pentameter, antithesis, caesura, and rapid stylistic switching',
    levelLabel: 'Mastery · Week 07',
    estimatedMinutes: 60,
    themeSummary:
      'An English-trained actor commands both elevated classical verse and sharp contemporary prose. This week breaks down Shakespearean meter, antithesis, and modern rhythmic contrast.',
    imageUrl: '/src/assets/images/week_showcase_spotlight_1794923352682.jpg',
    imageAlt: 'Performer under a focused warm spotlight rehearsing classical dramatic text',
    monologue: {
      title: 'Classical Verse & Modern Echo',
      playwrightStyle: 'Shakespearean Soliloquy Study (Public Domain)',
      context:
        'Excerpt inspired by classical English verse structure (Henry V / Chorus opening cadence) paired with modern clarity.',
      lines: [
        {
          cue: 'BEAT 1 · INVOCATION',
          text: 'O for a Muse of fire, that would ascend / The brightest heaven of invention!',
          subtext: 'Ride the five-beat iambic pulse forward; never pause artificially at line-end.',
        },
        {
          cue: 'BEAT 2 · ANTITHESIS',
          text: 'A kingdom for a stage, princes to act / And monarchs to behold the swelling scene!',
          subtext: 'Contrast "kingdom" vs. "stage" and "princes" vs. "monarchs" cleanly.',
        },
        {
          cue: 'BEAT 3 · DIRECT CHALLENGE',
          text: 'Piece out our imperfections with your thoughts; / Into a thousand parts divide one man.',
          subtext: 'Engage the audience directly—you are asking for their imagination.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w7-ch1',
        skillKey: 'voice',
        title: '01. Riding the Verse Line Without Sing-Song',
        startSec: 0,
        durationSec: 36,
        visualMode: 'resonance-bars',
        keyCue: 'Honor the sense first, feel the heartbeat pulse underneath',
        coachScript:
          'Classical English verse runs on an iambic heartbeat—da-DUM da-DUM da-DUM da-DUM da-DUM. Yet if you punch every stressed syllable mechanically, the poetry turns into sing-song. Keep your breath long enough to carry the full grammatical thought across the line break, letting the meter buoy your energy from underneath.',
        stagePoints: [{ label: 'Meter Pulse', x: 0.5, y: 0.5 }],
      },
      {
        id: 'w7-ch2',
        skillKey: 'physicality',
        title: '02. Noble Carriage & Direct Audience Address',
        startSec: 36,
        durationSec: 34,
        visualMode: 'stage-blocking',
        keyCue: 'Open chest · Grounded stance · Inclusive sweeping eye-line',
        coachScript:
          'In classical soliloquy, the audience is not behind a fourth wall—they are your scene partner. Plant your weight evenly, keep your chest open, and move your gaze deliberately across small clusters of listeners rather than staring vaguely over their heads.',
        stagePoints: [
          { label: 'House Left', x: 0.25, y: 0.8 },
          { label: 'House Center', x: 0.5, y: 0.85 },
          { label: 'House Right', x: 0.75, y: 0.8 },
        ],
      },
      {
        id: 'w7-ch3',
        skillKey: 'character',
        title: '03. Playing Antithesis & Thought Speed',
        startSec: 70,
        durationSec: 34,
        visualMode: 'subtext-beats',
        keyCue: 'Contrast opposing ideas sharply so the audience tracks your mind racing',
        coachScript:
          'Shakespeare builds characters who think aloud at lightning speed using antithesis—pairing two contrasting ideas like "kingdom" and "stage," or "thousand parts" and "one man." Lift and color both halves of the contrast distinctly so we watch your character discover each thought live.',
        stagePoints: [
          { label: 'Thesis ("Kingdom")', x: 0.32, y: 0.5 },
          { label: 'Antithesis ("Stage")', x: 0.68, y: 0.5 },
        ],
      },
      {
        id: 'w7-ch4',
        skillKey: 'improvisation',
        title: '04. Improvised Rhetoric & Audience Rapport',
        startSec: 104,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Think in triads (lists of three) and address listeners directly',
        coachScript:
          'To make classical verse feel spontaneous, practice improvising modern arguments using classical rhetorical devices—especially lists of three and direct questions to the audience. Once you feel how enjoyable rhetoric is to invent, scripted verse loses all stiffness.',
        stagePoints: [
          { label: 'Speaker', x: 0.5, y: 0.4 },
          { label: 'Audience Arc', x: 0.5, y: 0.78 },
        ],
      },
      {
        id: 'w7-ch5',
        skillKey: 'script',
        title: '05. Scansion, Caesura & Enjambment',
        startSec: 136,
        durationSec: 36,
        visualMode: 'script-scoring',
        keyCue: 'Caesura [ || ] = mid-line breath/turn · Enjambment = carry over line end',
        coachScript:
          'Scansion is your roadmap in classical text. Mark any mid-line pause—a caesura—where punctuation splits the line in two, and draw a forward arrow across enjambed line endings so your voice drives straight from "ascend" into "The brightest heaven" without dropping pitch.',
        stagePoints: [{ label: 'Scansion Marks', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Long-Phrase Breath & Verse Elasticity',
        objective: 'Sustain vocal support across multi-line poetic sentences without running dry.',
        coachTip:
          'Top up your breath silently at major punctuation, never mid-metaphor.',
        exercises: [
          {
            id: 'w7-v1',
            title: 'One-Breath Couplet Carry',
            durationSeconds: 150,
            focusTag: 'Breath Span',
            objective: 'Deliver each two-line thought in Week 7 on a single buoyant breath.',
            steps: [
              'Inhale deeply into lower ribs before Beat 1.',
              'Carry "O for a Muse of fire... heaven of invention!" smoothly on one breath.',
              'Replenish calmly before Beat 2 and repeat.',
            ],
            selfCheckQuestion: 'Did carrying through the line break make the meaning immediately clearer?',
          },
          {
            id: 'w7-v2',
            title: 'Operative Word Punch vs. Lift',
            durationSeconds: 120,
            focusTag: 'Inflection',
            objective: 'Avoid shouting nouns—use pitch lift and crisp consonants to highlight antithesis.',
            steps: [
              'Speak Beat 2 lifting lightly in pitch on "kingdom" and "princes", grounding warmly on "stage" and "monarchs".',
            ],
            selfCheckQuestion: 'Did pitch contrast feel smarter and less forceful than pure loudness?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Soliloquy Stance & Audience Inclusion',
        objective: 'Command open space comfortably while addressing an audience directly.',
        coachTip:
          'Avoid pacing aimlessly during verse—let your stillness frame the language, moving only on clear turns of thought.',
        exercises: [
          {
            id: 'w7-p1',
            title: 'Three-Section Audience Gaze',
            durationSeconds: 150,
            focusTag: 'Audience Connection',
            objective: 'Divide your room into House Left, Center, and Right and speak directly to each.',
            steps: [
              'Deliver Beat 1 directly to an imagined listener on House Left.',
              'Turn cleanly on Beat 2 to engage House Right.',
              'Step one pace Downstage Center for Beat 3, uniting the whole room.',
            ],
            selfCheckQuestion: 'Did addressing distinct zones make the soliloquy feel conversational and alive?',
          },
          {
            id: 'w7-p2',
            title: 'Beat the Heartbeat Walk',
            durationSeconds: 120,
            focusTag: 'Meter Embodiment',
            objective: 'Walk the iambic pulse physically before grounding into stillness.',
            steps: [
              'Tap your thigh softly in steady heartbeat rhythm (da-DUM) while speaking the verse briskly.',
              'Now stop tapping and deliver the lines still—feel the pulse remain inside.',
            ],
            selfCheckQuestion: 'Did feeling the rhythm physically remove hesitation over archaic phrasing?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Fresh Thought Discovery in Verse',
        objective: 'Treat classical poetry as urgent, newly invented speech rather than recitation.',
        coachTip:
          'Imagine you are persuading skeptical listeners who are about to walk out of the theatre.',
        exercises: [
          {
            id: 'w7-c1',
            title: 'Persuade the Skeptical Crowd',
            durationSeconds: 180,
            focusTag: 'Urgency',
            objective: 'Play the Chorus speech as an urgent plea to win over a doubtful audience.',
            steps: [
              'Set the stakes: the backstage props broke, and only the audience’s imagination can save tonight’s show.',
              'Deliver Beats 1–3 with lively eye contact and urgent persuasion.',
            ],
            selfCheckQuestion: 'Did playing a live persuasive objective eliminate any "recitation" stiffness?',
            prompterText:
              'O for a Muse of fire, that would ascend the brightest heaven of invention! A kingdom for a stage, princes to act, and monarchs to behold the swelling scene! Piece out our imperfections with your thoughts; into a thousand parts divide one man.',
          },
          {
            id: 'w7-c2',
            title: 'Modern Paraphrase Bridge',
            durationSeconds: 120,
            focusTag: 'Ownership',
            objective: 'Translate every line into your own plain English first, then return to the verse.',
            steps: [
              'Speak all 3 beats in everyday 2026 English ("We need brilliant imagination tonight...").',
              'Immediately speak Shakespeare’s exact words with that same personal ownership.',
            ],
            selfCheckQuestion: 'Did paraphrasing first make every classical phrase feel completely natural?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Rhetorical Triads & Classical Style Switch',
        objective: 'Improvise heightened persuasive English and switch cleanly to gritty contemporary speech.',
        coachTip:
          'Notice how heightened posture naturally shifts vocabulary toward elevated rhythm.',
        exercises: [
          {
            id: 'w7-i1',
            title: 'The Power of Three Speech',
            durationSeconds: 150,
            focusTag: 'Rhetoric',
            objective: 'Improvise a 45-second rallying speech using deliberate triplets and contrasts.',
            steps: [
              'Stand tall and improvise persuading an ensemble to launch a daring play.',
              'Include at least two contrasts ("not fear, but courage") and one list of three.',
            ],
            selfCheckQuestion: 'Did heightened rhetorical structure naturally improve your vocal projection?',
          },
          {
            id: 'w7-i2',
            title: 'Shakespeare-to-Kitchen Sink Switch',
            durationSeconds: 120,
            focusTag: 'Style Contrast',
            objective: 'Jump cleanly between elevated classical energy and understated contemporary realism.',
            steps: [
              'Speak Beat 1 of Week 7 in full classical breadth.',
              'Pause 2 seconds, drop into relaxed everyday realism, and improvise 20 seconds about making tea.',
            ],
            selfCheckQuestion: 'Was the stylistic transition crisp and clearly differentiated?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Scansion, Antithesis & Caesura Scoring',
        objective: 'Mark stressed beats, mid-line pauses, and opposing word pairs accurately.',
        coachTip:
          'Look for monosyllabic words in Shakespeare—they often signal slowed-down emotional weight.',
        exercises: [
          {
            id: 'w7-s1',
            title: 'Antithesis & Enjambment Highlight',
            durationSeconds: 150,
            focusTag: 'Verse Analysis',
            objective: 'Identify paired opposites and flow lines across line breaks.',
            steps: [
              'Pair "kingdom / stage", "princes / monarchs", and "thousand parts / one man".',
              'Mark an arrow across "ascend -> The brightest" and "act -> And monarchs" so pitch never drops prematurely.',
            ],
            selfCheckQuestion: 'Did marking enjambment arrows fix any flat line-end pauses?',
          },
          {
            id: 'w7-s2',
            title: 'Operative Noun & Verb Audit',
            durationSeconds: 120,
            focusTag: 'Clarity',
            objective: 'Read only the stressed operative words aloud to verify the spine of the speech.',
            steps: [
              'Speak only: "Muse... fire... ascend... heaven... invention! Kingdom... stage... princes... act... monarchs... scene!"',
              'Reinsert the connecting words without overshadowing those anchors.',
            ],
            selfCheckQuestion: 'Could a listener grasp the entire argument from the operative words alone?',
          },
        ],
      },
    },
  },
  {
    weekNumber: 8,
    title: 'Monologue Integration & Showcase',
    subtitle: 'Audition-ready slate, full 5-skill synthesis, and recorded showcase tape',
    levelLabel: 'Showcase · Week 08',
    estimatedMinutes: 65,
    themeSummary:
      'Everything across Weeks 1–7 converges on stage. You will prepare an industry-standard English audition slate, unify breath, blocking, subtext, and text craft, and record your final showcase self-tape.',
    imageUrl: '/src/assets/images/week_showcase_spotlight_1794923352682.jpg',
    imageAlt: 'Performer delivering final dramatic monologue showcase under warm stage spotlight',
    monologue: {
      title: 'The Curtain Call Letter',
      playwrightStyle: 'Final Conservatory Showcase Piece',
      context:
        'Final Dress Rehearsal: You address an empty theatre auditorium before opening night, synthesizing calm command, movement, and emotional stakes.',
      lines: [
        {
          cue: 'BEAT 1 · GROUNDED OPENING',
          text: 'Two hundred empty velvet seats look louder than a packed house when the ghost light is on.',
          subtext: 'Enter neutral, breathe into ribs, claim Downstage Center smoothly.',
        },
        {
          cue: 'BEAT 2 · RISING STAKES',
          text: 'Six weeks ago I promised myself I would stop apologizing for taking up room on this stage.',
          subtext: 'Cross with motivated intent; sharpen every consonant.',
        },
        {
          cue: 'BEAT 3 · TURNING POINT',
          text: 'The script stays on the table tonight. Whatever happens when that curtain rises, I am finally present.',
          subtext: 'Earned pause before "finally present"; hold stillness through the final beat.',
        },
      ],
    },
    videoChapters: [
      {
        id: 'w8-ch1',
        skillKey: 'voice',
        title: '01. Audition Slate & 60-Second Vocal Warm-Up',
        startSec: 0,
        durationSec: 34,
        visualMode: 'resonance-bars',
        keyCue: 'Warm, grounded slate: Name · Piece · Character · Clean breath transition',
        coachScript:
          'Every professional English audition begins with your slate before the monologue starts. Smile naturally as yourself, state your name and piece title with crisp diction and calm chest resonance, then pause two quiet seconds to drop cleanly into your character’s breath and posture.',
        stagePoints: [{ label: 'Slate Mark', x: 0.5, y: 0.65 }],
      },
      {
        id: 'w8-ch2',
        skillKey: 'physicality',
        title: '02. Framing, Eye-Line & Camera Self-Tape Blocking',
        startSec: 34,
        durationSec: 36,
        visualMode: 'stage-blocking',
        keyCue: 'Chest-up framing · Eye-line just beside lens · Clean stillness at finish',
        coachScript:
          'When recording a self-tape or audition showcase, adapt your stage blocking cleanly to the frame. Place your imaginary scene partner just to the left or right of the camera lens—never stare directly down the barrel unless performing a direct-address soliloquy. Hold two full seconds of stillness on the final thought before cutting.',
        stagePoints: [
          { label: 'Lens Axis', x: 0.5, y: 0.85 },
          { label: 'Partner Eye-Line', x: 0.38, y: 0.82 },
          { label: 'Actor Mark', x: 0.5, y: 0.55 },
        ],
      },
      {
        id: 'w8-ch3',
        skillKey: 'character',
        title: '03. Complete Emotional Arc & Button Ending',
        startSec: 70,
        durationSec: 36,
        visualMode: 'subtext-beats',
        keyCue: 'Opening status -> Turning point -> Clean silent "button" on the final beat',
        coachScript:
          'A memorable monologue travels a clear journey: notice where your character starts, identify the exact turning point in Beat 3, and land a clean "button" at the end. Do not break character the instant you finish your last word—let the thought resonate for two silent beats.',
        stagePoints: [
          { label: 'Start', x: 0.25, y: 0.55 },
          { label: 'Turn', x: 0.55, y: 0.55 },
          { label: 'Final Button', x: 0.78, y: 0.55 },
        ],
      },
      {
        id: 'w8-ch4',
        skillKey: 'improvisation',
        title: '04. Redirecting Mid-Take Without Breaking',
        startSec: 106,
        durationSec: 32,
        visualMode: 'ensemble-circle',
        keyCue: 'Treat unexpected sounds or stumbles as part of the character’s reality',
        coachScript:
          'In live theatre and auditions alike, surprises happen—a siren outside, a slipped word, a sudden director redirect ("Try it again as if you have ten seconds to catch a train"). Train yourself to absorb redirects instantaneously without apologizing.',
        stagePoints: [
          { label: 'Live Redirect', x: 0.5, y: 0.5 },
        ],
      },
      {
        id: 'w8-ch5',
        skillKey: 'script',
        title: '05. Final 5-Skill Self-Critique Checklist',
        startSec: 138,
        durationSec: 34,
        visualMode: 'script-scoring',
        keyCue: 'Audit Voice · Physicality · Subtext · Listening · Text Clarity',
        coachScript:
          'Watch your final showcase recording like a supportive director. Check five pillars: Was breath supported? Was movement motivated? Did tactics shift cleanly? Were you listening between lines? Did every operative word and final consonant land cleanly? Log your growth in your Practice Journal.',
        stagePoints: [{ label: 'Full Synthesis', x: 0.5, y: 0.5 }],
      },
    ],
    skills: {
      voice: {
        skillKey: 'voice',
        title: 'Complete Vocal Warm-Up & Audition Slate',
        objective: 'Deliver a confident professional slate and resonant, articulate showcase piece.',
        coachTip:
          'Do not rush your slate—those first three seconds tell casting directors you feel at home in the room.',
        exercises: [
          {
            id: 'w8-v1',
            title: '90-Second Pre-Stage Vocal Reset',
            durationSeconds: 90,
            focusTag: 'Warm-Up',
            objective: 'Run a rapid full-course warm-up: rib breath, mask hum, and crisp plosives.',
            steps: [
              '30s: 4-2-8 rib-swing breaths.',
              '30s: "Mee-May-Mah-Moh-Moo" mask buzz sirens.',
              '30s: "Pa-ta-ka" articulation and final-consonant precision.',
            ],
            selfCheckQuestion: 'Did your voice feel warm, open, and fully ready in under two minutes?',
          },
          {
            id: 'w8-v2',
            title: 'Slate-to-Character Transition',
            durationSeconds: 120,
            focusTag: 'Audition Craft',
            objective: 'Slate cleanly as yourself, pause 2 seconds, and launch Beat 1 in character.',
            steps: [
              'Look into the camera: "Hello, my name is [Your Name], performing The Curtain Call Letter."',
              'Look away slightly, drop into character breath for 2 full seconds, and speak Beat 1.',
            ],
            selfCheckQuestion: 'Was there a clear, poised distinction between actor slate and character opening?',
          },
        ],
      },
      physicality: {
        skillKey: 'physicality',
        title: 'Showcase Framing & Two-Second Button',
        objective: 'Balance expressive physicality cleanly within stage or self-tape boundaries.',
        coachTip:
          'Never break eye-line right after your last syllable; hold stillness for two full seconds.',
        exercises: [
          {
            id: 'w8-p1',
            title: 'Two-Second Final Button Hold',
            durationSeconds: 150,
            focusTag: 'Stage Discipline',
            objective: 'Hold complete emotional presence for 2 seconds after the final word.',
            steps: [
              'Deliver Beat 3 of The Curtain Call Letter.',
              'Upon "I am finally present", count two slow silent breaths before relaxing out of character.',
            ],
            selfCheckQuestion: 'Did holding the final stillness elevate the ending on playback?',
          },
          {
            id: 'w8-p2',
            title: 'Stage vs. Camera Scale Test',
            durationSeconds: 150,
            focusTag: 'Calibration',
            objective: 'Compare full-room stage blocking against intimate chest-up camera framing.',
            steps: [
              'Perform the piece once using full-stage movement across your room.',
              'Perform a second take anchored on one mark for close camera framing, channeling energy into eyes and breath.',
            ],
            selfCheckQuestion: 'Could you calibrate physical scale smoothly between theatre and camera?',
          },
        ],
      },
      character: {
        skillKey: 'character',
        title: 'Full Arc & Director Redirects',
        objective: 'Sustain a coherent 3-beat character transformation and adapt rapidly to new direction.',
        coachTip:
          'A director’s adjustment is not criticism—it is an invitation to play.',
        exercises: [
          {
            id: 'w8-c1',
            title: 'Complete Showcase Video Take',
            durationSeconds: 180,
            focusTag: 'Showcase Tape',
            objective: 'Record your definitive full take of The Curtain Call Letter in the Rehearsal Lab.',
            steps: [
              'Open the Rehearsal Lab and select Video + Audio recording.',
              'Perform your slate, 2-second transition, Beats 1–3, and 2-second final button.',
              'Save the take and complete the Week 8 5-Skill Self-Assessment Rubric.',
            ],
            selfCheckQuestion: 'Did every beat travel clearly toward the final resolution?',
            prompterText:
              'Two hundred empty velvet seats look louder than a packed house when the ghost light is on. Six weeks ago I promised myself I would stop apologizing for taking up room on this stage. The script stays on the table tonight. Whatever happens when that curtain rises, I am finally present.',
          },
          {
            id: 'w8-c2',
            title: 'Wildcard Director Redirect',
            durationSeconds: 120,
            focusTag: 'Adaptability',
            objective: 'Re-run your showcase piece immediately under a bold contrasting adjustment.',
            steps: [
              'Take 2: Play the entire monologue as a jubilant private celebration rather than solemn reflection.',
              'Take 3: Play it whispering at midnight to avoid waking a sleeping stage manager.',
            ],
            selfCheckQuestion: 'How quickly could you abandon your first habit and embrace the new direction?',
          },
        ],
      },
      improvisation: {
        skillKey: 'improvisation',
        title: 'Seamless Recovery & Live Presence',
        objective: 'Stay fully in character through unexpected interruptions or memory slips.',
        coachTip:
          'If you drop a word onstage, never wince—use the pause as a character realization and keep driving.',
        exercises: [
          {
            id: 'w8-i1',
            title: 'The Interrupted Monologue',
            durationSeconds: 150,
            focusTag: 'Resilience',
            objective: 'Absorb a mid-speech distraction without breaking character.',
            steps: [
              'Begin performing Week 8. Halfway through Beat 2, clap your hands to simulate an unexpected backstage crash.',
              'React silently IN CHARACTER to the sound for 2 seconds, then weave directly into Beat 3.',
            ],
            selfCheckQuestion: 'Did turning an interruption into character reality deepen your presence?',
          },
          {
            id: 'w8-i2',
            title: '60-Second Encore Improv',
            durationSeconds: 120,
            focusTag: 'Fluency',
            objective: 'Continue speaking in character for 30 improvised seconds after the final scripted word.',
            steps: [
              'Deliver Beat 3 cleanly, then stay in character improvising what happens next as the stage lights fade.',
            ],
            selfCheckQuestion: 'Did the character’s voice and posture stay consistent past the written page?',
          },
        ],
      },
      script: {
        skillKey: 'script',
        title: 'Final 5-Pillar Director Audit',
        objective: 'Review your recorded showcase against all five theatrical competencies.',
        coachTip:
          'Score honestly, celebrate concrete progress from Week 1, and name one skill to carry into your next play.',
        exercises: [
          {
            id: 'w8-s1',
            title: 'Two-Pass Tape Critique (Muted + Audio Only)',
            durationSeconds: 180,
            focusTag: 'Self-Review',
            objective: 'Audit physicality and voice independently using your saved Showcase video.',
            steps: [
              'Play your saved Week 8 recording once with volume MUTED to inspect posture, eye-line, and transitions.',
              'Play it once without looking at the screen to judge diction, breath support, and emotional truth.',
            ],
            selfCheckQuestion: 'What single improvement stood out most compared to your Week 1 work?',
          },
          {
            id: 'w8-s2',
            title: 'Graduation Conservatory Reflection',
            durationSeconds: 120,
            focusTag: 'Reflection',
            objective: 'Log your final 8-week synthesis entry in the Practice Journal.',
            steps: [
              'Open the Journal view and record your biggest breakthrough across the 8 weeks.',
              'Export your rehearsal log to keep a permanent record of your conservatory training.',
            ],
            selfCheckQuestion: 'Which theatrical skill feels most transformed after 8 weeks?',
          },
        ],
      },
    },
  },
];

export const TOTAL_EXERCISES_COUNT = CURRICULUM.reduce(
  (sum, week) =>
    sum +
    SKILL_DEFINITIONS.reduce(
      (s, def) => s + week.skills[def.key].exercises.length,
      0
    ),
  0
);

export const TOTAL_CHAPTERS_COUNT = CURRICULUM.reduce(
  (sum, week) => sum + week.videoChapters.length,
  0
);
