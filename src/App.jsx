import { useCallback, useEffect, useRef, useState } from 'react';

const AYAHS = [
  {
    surah: 'Al-Fatiha',
    reference: '1:1',
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    transliteration: "Bismillāhi r-raḥmāni r-raḥīm",
    translation: 'In the name of Allah, the Most Gracious, the Most Merciful.',
  },
  {
    surah: 'Al-Fatiha',
    reference: '1:2',
    arabic: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ',
    transliteration: "Al-ḥamdu lillāhi rabbi l-'ālamīn",
    translation: '[All] praise is [due] to Allah, Lord of all the worlds.',
  },
  {
    surah: 'Al-Fatiha',
    reference: '1:5',
    arabic: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
    transliteration: "iyyāka na'budu wa iyyāka nasta'īn",
    translation: 'It is You alone we worship and You alone we ask for help.',
  },
  {
    surah: 'Al-Baqarah',
    reference: '2:255',
    arabic: 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ',
    transliteration: 'Allāhu lā ilāha illā huwa l-ḥayyu l-qayyūm',
    translation:
      'Allah—there is no deity except Him, the Ever-Living, the Sustainer of existence.',
  },
  {
    surah: 'Al-Baqarah',
    reference: '2:286',
    arabic: 'لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا',
    transliteration: "Lā yukallifu Allāhu nafsan illā wus'ahā",
    translation: 'Allah does not burden a soul beyond what it can bear.',
  },
  {
    surah: 'Al-Imran',
    reference: '3:173',
    arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
    transliteration: "Ḥasbunā Allāhu wa ni'ma l-wakīl",
    translation: 'Sufficient for us is Allah, and [He is] the best Disposer of affairs.',
  },
  {
    surah: 'Al-Anfal',
    reference: '8:40',
    arabic: 'فَاعْلَمُوا أَنَّ اللَّهَ مَوْلَاكُمْ',
    transliteration: "fa'-lamū anna Allāha mawlākum",
    translation: 'So know that Allah is your protector—excellent is the Protector.',
  },
  {
    surah: 'Ibrahim',
    reference: '14:7',
    arabic: 'لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
    transliteration: "la'in shakartum la'azīdannakum",
    translation: 'If you are grateful, I will surely increase you [in favor].',
  },
  {
    surah: 'Al-Hijr',
    reference: '15:9',
    arabic: 'إِنَّا نَحْنُ نَزَّلْنَا الذِّكْرَ وَإِنَّا لَهُ لَحَافِظُونَ',
    transliteration: 'innā naḥnu nazzalnā dh-dhikra wa innā lahu laḥāfiẓūn',
    translation:
      'Indeed, it is We who sent down the Remembrance, and indeed, We will be its guardian.',
  },
  {
    surah: 'Al-Isra',
    reference: '17:44',
    arabic: 'وَإِن مِّن شَيْءٍ إِلَّا يُسَبِّحُ بِحَمْدِهِ',
    transliteration: "wa in min shay'in illā yusabbiḥu bi-ḥamdihī",
    translation: 'There is not a thing but glorifies Him with praise.',
  },
  {
    surah: 'Ta-Ha',
    reference: '20:114',
    arabic: 'رَّبِّ زِدْنِي عِلْمًا',
    transliteration: "rabbi zidnī 'ilman",
    translation: 'My Lord, increase me in knowledge.',
  },
  {
    surah: 'Al-Ankabut',
    reference: '29:45',
    arabic: 'إِنَّ الصَّلَاةَ تَنْهَىٰ عَنِ الْفَحْشَاءِ وَالْمُنكَرِ',
    transliteration: "inna ṣ-ṣalāta tanhā 'ani l-faḥshā'i wa l-munkar",
    translation:
      'Indeed, prayer prohibits immorality and wrongdoing—and the remembrance of Allah is greater.',
  },
  {
    surah: 'Ya-Sin',
    reference: '36:82',
    arabic: 'إِنَّمَا أَمْرُهُ إِذَا أَرَادَ شَيْئًا أَن يَقُولَ لَهُ كُن فَيَكُونُ',
    transliteration:
      "innamā amruhu idhā arāda shay'an an yaqūla lahu kun fayakūn",
    translation:
      'His command, when He wills a thing, is only that He says to it "Be," and it is.',
  },
  {
    surah: 'Al-Hashr',
    reference: '59:22',
    arabic: 'هُوَ اللَّهُ الَّذِي لَا إِلَٰهَ إِلَّا هُوَ',
    transliteration: 'huwa Allāhu lladhī lā ilāha illā huwa',
    translation: 'He is Allah, other than whom there is no deity.',
  },
  {
    surah: 'Al-Ikhlas',
    reference: '112:1',
    arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ',
    transliteration: 'qul huwa Allāhu aḥad',
    translation: 'Say, "He is Allah, [who is] One."',
  },
];

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Removes Arabic tashkeel (Unicode U+064B–U+065F). */
function stripTashkeel(str) {
  return str.replace(/[\u064B-\u065F]/g, '');
}

function normalizeArabicWords(str) {
  const stripped = stripTashkeel(str).trim();
  return stripped.split(/\s+/).filter(Boolean);
}

function similarityPasses(ayahArabic, recognizedArabic) {
  const ayahWords = normalizeArabicWords(ayahArabic);
  if (ayahWords.length === 0) return false;
  const normalizedRecognized = stripTashkeel(recognizedArabic).trim();
  let matched = 0;
  for (const w of ayahWords) {
    if (w.length === 0) continue;
    if (normalizedRecognized.includes(w)) matched += 1;
  }
  return matched / ayahWords.length >= 0.4;
}

function getSpeechRecognition() {
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

export default function App() {
  const [screen, setScreen] = useState('home');
  const [fadeVisible, setFadeVisible] = useState(true);

  const [order, setOrder] = useState(() => shuffleArray(AYAHS.map((_, i) => i)));
  const [orderIndex, setOrderIndex] = useState(0);
  const [ayahCounter, setAyahCounter] = useState(1);

  const [listening, setListening] = useState(false);
  const [recognizedLive, setRecognizedLive] = useState('');
  const [reciteError, setReciteError] = useState(false);
  const [showComplete, setShowComplete] = useState(false);

  const recognitionRef = useRef(null);
  const finalTranscriptRef = useRef('');
  const mountedRef = useRef(true);

  const currentAyah = AYAHS[order[orderIndex]];

  const transitionTo = useCallback((next) => {
    setFadeVisible(false);
    setTimeout(() => {
      if (next === 'recitation') {
        const shuffled = shuffleArray(AYAHS.map((_, i) => i));
        setOrder(shuffled);
        setOrderIndex(0);
        setAyahCounter(1);
        setRecognizedLive('');
        setReciteError(false);
        setShowComplete(false);
        setListening(false);
      } else {
        setAyahCounter(1);
        setOrderIndex(0);
        setOrder(shuffleArray(AYAHS.map((_, i) => i)));
        setRecognizedLive('');
        setReciteError(false);
        setShowComplete(false);
        setListening(false);
      }
      setScreen(next);
      setFadeVisible(true);
    }, 300);
  }, []);

  const stopRecognition = useCallback(() => {
    const r = recognitionRef.current;
    if (r) {
      try {
        r.stop();
      } catch {
        /* ignore */
      }
      recognitionRef.current = null;
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stopRecognition();
    };
  }, [stopRecognition]);

  const runMatchAfterEnd = useCallback(() => {
    if (!mountedRef.current) return;
    const finalText = finalTranscriptRef.current.trim();
    setListening(false);
    recognitionRef.current = null;
    if (!finalText) {
      setReciteError(true);
      return;
    }
    if (similarityPasses(currentAyah.arabic, finalText)) {
      setShowComplete(true);
      setReciteError(false);
    } else {
      setReciteError(true);
    }
  }, [currentAyah.arabic]);

  const startRecognition = useCallback(() => {
    const SpeechRecognition = getSpeechRecognition();
    if (!SpeechRecognition) {
      setReciteError(true);
      return;
    }
    setReciteError(false);
    setRecognizedLive('');
    finalTranscriptRef.current = '';

    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.continuous = false;
    recognition.interimResults = true;

    recognition.onresult = (event) => {
      if (!mountedRef.current) return;
      let interim = '';
      let finalChunk = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const res = event.results[i];
        const text = res[0].transcript;
        if (res.isFinal) {
          finalChunk += text;
        } else {
          interim += text;
        }
      }
      if (finalChunk) {
        finalTranscriptRef.current += finalChunk;
      }
      setRecognizedLive(
        (finalTranscriptRef.current + interim).trim()
      );
    };

    recognition.onerror = (event) => {
      if (event.error === 'aborted') return;
      if (!mountedRef.current) return;
      setListening(false);
      recognitionRef.current = null;
      setReciteError(true);
    };

    recognition.onend = () => {
      runMatchAfterEnd();
    };

    recognitionRef.current = recognition;
    try {
      recognition.start();
      setListening(true);
    } catch {
      setListening(false);
      recognitionRef.current = null;
      setReciteError(true);
    }
  }, [runMatchAfterEnd]);

  const toggleMic = useCallback(() => {
    if (listening) {
      const r = recognitionRef.current;
      if (r) {
        try {
          r.stop();
        } catch {
          /* ignore */
        }
      }
      return;
    }
    startRecognition();
  }, [listening, startRecognition]);

  const handleNextAyah = useCallback(() => {
    setShowComplete(false);
    setRecognizedLive('');
    setReciteError(false);
    finalTranscriptRef.current = '';
    setAyahCounter((c) => c + 1);
    setOrderIndex((idx) => {
      const next = idx + 1;
      if (next >= AYAHS.length) {
        setOrder(shuffleArray(AYAHS.map((_, i) => i)));
        return 0;
      }
      return next;
    });
  }, []);

  const handleHomeFromPopup = useCallback(() => {
    setShowComplete(false);
    transitionTo('home');
  }, [transitionTo]);

  const goldGradient = {
    background: 'linear-gradient(135deg, #C9A84C 0%, #f0d080 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  };

  return (
    <div
      style={{
        minHeight: '100%',
        background: '#0d0d0d',
        color: '#fff',
      }}
    >
      <div
        className={`screen-fade ${fadeVisible ? 'visible' : ''}`}
        style={{ minHeight: '100vh' }}
      >
        {screen === 'home' && (
          <HomeView goldGradient={goldGradient} onStart={() => transitionTo('recitation')} />
        )}
        {screen === 'recitation' && (
          <RecitationView
            goldGradient={goldGradient}
            ayahCounter={ayahCounter}
            currentAyah={currentAyah}
            listening={listening}
            recognizedLive={recognizedLive}
            reciteError={reciteError}
            showComplete={showComplete}
            onBack={() => transitionTo('home')}
            onToggleMic={toggleMic}
            onNextAyah={handleNextAyah}
            onHomeFromPopup={handleHomeFromPopup}
            speechSupported={!!getSpeechRecognition()}
          />
        )}
      </div>
    </div>
  );
}

function HomeView({ goldGradient, onStart }) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: '48px',
          fontWeight: 700,
          lineHeight: 1.2,
          display: 'inline-block',
          ...goldGradient,
        }}
      >
        Tilawah.ai
      </h1>
      <p
        style={{
          marginTop: '16px',
          marginBottom: 0,
          color: '#888',
          fontSize: '14px',
          letterSpacing: '3px',
          textTransform: 'none',
        }}
      >
        Recite. Reflect. Remember.
      </p>
      <button
        type="button"
        onClick={onStart}
        style={{
          marginTop: '40px',
          padding: '14px 40px',
          fontSize: '16px',
          fontWeight: 600,
          color: '#fff',
          background: '#2d6a4f',
          border: 'none',
          borderRadius: '999px',
          cursor: 'pointer',
          boxShadow: '0 0 24px rgba(45, 106, 79, 0.55), 0 4px 14px rgba(0,0,0,0.4)',
          transition: 'background 0.2s ease, box-shadow 0.2s ease, transform 0.15s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = '#245a42';
          e.currentTarget.style.boxShadow =
            '0 0 18px rgba(45, 106, 79, 0.45), 0 3px 10px rgba(0,0,0,0.35)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = '#2d6a4f';
          e.currentTarget.style.boxShadow =
            '0 0 24px rgba(45, 106, 79, 0.55), 0 4px 14px rgba(0,0,0,0.4)';
        }}
      >
        START
      </button>
    </div>
  );
}

function RecitationView({
  goldGradient,
  ayahCounter,
  currentAyah,
  listening,
  recognizedLive,
  reciteError,
  showComplete,
  onBack,
  onToggleMic,
  onNextAyah,
  onHomeFromPopup,
  speechSupported,
}) {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        padding: '12px 16px 28px',
        maxWidth: '640px',
        margin: '0 auto',
      }}
    >
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          padding: '8px 0 16px',
          flexShrink: 0,
        }}
      >
        <button
          type="button"
          aria-label="Back to home"
          onClick={onBack}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            border: '1px solid #2a2a2a',
            background: '#1a1a1a',
            color: '#C9A84C',
            fontSize: '22px',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            lineHeight: 1,
            padding: 0,
          }}
        >
          ←
        </button>
        <span
          style={{
            fontSize: '15px',
            fontWeight: 600,
            color: '#C9A84C',
            flex: 1,
            textAlign: 'center',
          }}
        >
          Tilawah.ai
        </span>
        <span
          style={{
            fontSize: '14px',
            color: '#aaa',
            whiteSpace: 'nowrap',
            minWidth: '72px',
            textAlign: 'right',
          }}
        >
          Ayah {ayahCounter}
        </span>
      </header>

      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          minHeight: 0,
        }}
      >
        <div
          style={{
            background: '#1a1a1a',
            border: '1px solid #2a2a2a',
            borderRadius: '16px',
            padding: '20px 20px 24px',
            marginBottom: '24px',
          }}
        >
          <p
            className="arabic-text"
            style={{
              margin: '0 0 16px',
              fontSize: '13px',
              color: '#C9A84C',
              fontWeight: 600,
            }}
          >
            {currentAyah.surah} {currentAyah.reference}
          </p>
          <p
            className="arabic-text"
            style={{
              margin: '0 0 16px',
              fontSize: 'clamp(28px, 5vw, 36px)',
              lineHeight: 1.75,
              color: '#fff',
              fontWeight: 400,
              textAlign: 'center',
            }}
          >
            {currentAyah.arabic}
          </p>
          <p
            style={{
              margin: '0 0 10px',
              fontSize: '15px',
              fontStyle: 'italic',
              color: '#888',
              direction: 'ltr',
              textAlign: 'left',
            }}
          >
            {currentAyah.transliteration}
          </p>
          <p
            style={{
              margin: 0,
              fontSize: '14px',
              color: '#777',
              lineHeight: 1.5,
              direction: 'ltr',
              textAlign: 'left',
            }}
          >
            {currentAyah.translation}
          </p>
        </div>

        <div style={{ textAlign: 'center' }}>
          <button
            type="button"
            onClick={onToggleMic}
            disabled={!speechSupported}
            className={listening ? 'mic-listening' : ''}
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              border: listening ? '3px solid #ff6b6b' : '3px solid #2d6a4f',
              background: listening ? '#c0392b' : '#1a1a1a',
              color: listening ? '#fff' : '#2d6a4f',
              cursor: speechSupported ? 'pointer' : 'not-allowed',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto',
              padding: 0,
              transition: 'background 0.2s, border-color 0.2s',
            }}
            aria-label={listening ? 'Stop listening' : 'Start reciting'}
          >
            <MicIcon listening={listening} />
          </button>
          <p
            style={{
              marginTop: '12px',
              fontSize: '14px',
              color: '#999',
            }}
          >
            {listening ? 'Listening...' : 'Tap to Recite'}
          </p>
          {!speechSupported && (
            <p style={{ color: '#c0392b', fontSize: '13px', marginTop: '8px' }}>
              Speech recognition is not supported in this browser. Try Chrome.
            </p>
          )}
          {reciteError && speechSupported && (
            <p
              style={{
                color: '#e74c3c',
                fontSize: '14px',
                marginTop: '12px',
                fontWeight: 500,
              }}
            >
              Not quite — try again
            </p>
          )}
        </div>

        {(recognizedLive || listening) && (
          <div style={{ marginTop: '24px' }}>
            <p
              style={{
                margin: '0 0 6px',
                fontSize: '12px',
                color: '#666',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
              }}
            >
              Recognized:
            </p>
            <p
              className="arabic-text"
              style={{
                margin: 0,
                fontSize: '16px',
                lineHeight: 1.6,
                color: '#888',
                minHeight: '1.5em',
              }}
            >
              {recognizedLive || '…'}
            </p>
          </div>
        )}
      </main>

      {showComplete && (
        <CompletionModal onNext={onNextAyah} onHome={onHomeFromPopup} />
      )}
    </div>
  );
}

function MicIcon({ listening }) {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path
        fill={listening ? '#fff' : '#2d6a4f'}
        d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.3-3c0 3-2.54 5.1-5.3 5.1S6.7 14 6.7 11H5c0 3.41 2.72 6.23 6 6.72V21h2v-3.28c3.28-.48 6-3.3 6-6.72h-1.7z"
      />
    </svg>
  );
}

function CompletionModal({ onNext, onHome }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="complete-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.65)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
        zIndex: 1000,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: '#fff',
          borderRadius: '16px',
          padding: '28px 24px 24px',
          maxWidth: '360px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 50px rgba(0,0,0,0.35)',
        }}
      >
        <div
          style={{
            fontSize: '48px',
            lineHeight: 1,
            color: '#2d6a4f',
            marginBottom: '12px',
          }}
        >
          ✓
        </div>
        <h2
          id="complete-title"
          style={{
            margin: '0 0 8px',
            fontSize: '24px',
            fontWeight: 700,
            color: '#1a1a1a',
          }}
        >
          Ayah Complete!
        </h2>
        <p style={{ margin: '0 0 24px', color: '#666', fontSize: '15px' }}>
          Well done. Keep going.
        </p>
        <div
          style={{
            display: 'flex',
            gap: '12px',
            flexWrap: 'wrap',
            justifyContent: 'center',
          }}
        >
          <button
            type="button"
            onClick={onNext}
            style={{
              flex: '1 1 120px',
              padding: '12px 16px',
              fontSize: '15px',
              fontWeight: 600,
              color: '#fff',
              background: '#2d6a4f',
              border: 'none',
              borderRadius: '10px',
              cursor: 'pointer',
            }}
          >
            Next Ayah
          </button>
          <button
            type="button"
            onClick={onHome}
            style={{
              flex: '1 1 120px',
              padding: '12px 16px',
              fontSize: '15px',
              fontWeight: 600,
              color: '#1a1a1a',
              background: 'transparent',
              border: '2px solid #1a1a1a',
              borderRadius: '10px',
              cursor: 'pointer',
            }}
          >
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
