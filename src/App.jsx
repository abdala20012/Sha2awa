import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const DISPLAY_NAME = "حموكشتي";
const SITE_PASSWORD = "21/5/2001";
const ACQUAINTANCE_DATE = "2023-11-02T00:00:00";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

function formatTime(value) {
  if (!Number.isFinite(value)) return "00:00";
  const total = Math.floor(value);
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(
    2,
    "0"
  )}`;
}

export default function App() {
  const musicRef = useRef(null);
  const voiceRef = useRef(null);

  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [error, setError] = useState("");
  const [showLoader, setShowLoader] = useState(true);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [showLastWords, setShowLastWords] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isVoicePlaying, setIsVoicePlaying] = useState(false);

  const [musicProgress, setMusicProgress] = useState({
    current: 0,
    duration: 0,
  });

  const [voiceProgress, setVoiceProgress] = useState({
    current: 0,
    duration: 0,
  });

  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: DISPLAY_NAME,
      heroSub:
        "حين يسألوني عنك سأقول: نعمة دخلت حياتي وأنا ممتنّ عليها كل يوم 🤝",
      heroText:
        "المكان ده معمول ليك أنتَ وبس... معمول بكل الصداقة الحقيقية، وبكل اللحظات اللي وقفت فيها جنبي. مش عارف أقولك إيه، لكن يكفيني إنك موجود وإنك دايماً جنبي بكلمة حلوة أو نصيحة تفرق معايا.",
      meetTitle: "من أول ما عرفتك 🤝",
      meetDate: "بداية الحكاية",
      timerTitle: "من أول ما دخلت حياتي",
      timerText:
        "من وقت ما عرفتك، وحاجات كتير جوايا اتغيرت... بقيت أشوف الدنيا بشكل أهدى، وأحس إن في صاحب حقيقي وجوده لوحده كفاية يخلّي كل حاجة أخف وأجمل.",
      longMessage:
        "مش عارف أقولك إيه ولا إيه، بس يكفيني إنك موجود وإنك دايماً جنبي بكلمة حلوة أو نصيحة تفرق معايا. ربنا ما يحرمني منك يا نن عيوناخوك، ويفضل دايماً علاقتنا فيها الود والمحبة اللي هي أكبر بكتير من مجرد كلمة 'صداقة'.",
      cuteText:
        "A real friend is the one who walks in when the world walks out 🤍",
      finalText:
        "يمكن الكلام يخلص، لكن اللي بحسه ناحيتك عمره ما كان مجرد كلام. أنت صاحب دخل حياتي بشكل مختلف، وترك في قلبي حاجة جميلة ما اتغيرتش. وكل اللي أتمناه إنك تفضل قريب، وتفضل نفس الصاحب الغالي اللي عرفته.",
      lastWords:
        "ربنا ما يحرمني منك يا نن عيوناخوك... وعلاقتنا دي أكبر وأغلى من إن يوصفها كلام. شكرًا إنك موجود، وشكرًا إنك أنت اللي أنت 🤝",
      prayerText:
        "بدعي لك دايمًا من قلبي... إن ربنا يحفظك، ويوفقك، ويكتب لك الخير في كل خطوة، ويكتب لك في حياتك نجاح يليق بيك، وصحبة تستاهل زيّك.",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "البداية",
        image: "/1.jpg",
        date: "أول إحساس",
        text: "من أول مرة، كان في إحساس مختلف... إحساس قال لي إنك مش شبه أي حد.",
      },
      {
        id: 2,
        title: "وجودك",
        image: "/2.jpg",
        date: "نعمة حقيقية",
        text: "وجودك في حياتي كان من الحاجات اللي خلت كل شيء أهدى وأخف.",
      },
      {
        id: 3,
        title: "كلامك",
        image: "/3.jpg",
        date: "كلمة بتفرق",
        text: "كلمة منك في وقتها بتفرق... وبتخلي الإنسان يحس إن في حد فاهمه فعلًا.",
      },
      {
        id: 4,
        title: "اسمك",
        image: "/4.jpg",
        date: "في قلبي",
        text: "اسمك لما ييجي في بالي، ييجي معاه شعور الأمان والصحبة الحلوة.",
      },
      {
        id: 5,
        title: "ضحكتك",
        image: "/5.jpg",
        date: "تفصيلة حلوة",
        text: "ضحكتك من الحاجات اللي تكفي تغيّر يوم كامل وتخلّي كل شيء ألطف.",
      },
      {
        id: 6,
        title: "مكانك",
        image: "/6.jpg",
        date: "ثابت",
        text: "فيه ناس بتيجي وتعدي... وأنت من الناس اللي مكانهم بيفضل ثابت.",
      },
      {
        id: 7,
        title: "الأمان",
        image: "/7.jpg",
        date: "إحساس مختلف",
        text: "أنت من الناس اللي وجودهم يطمن من غير كلام كثير.",
      },
      {
        id: 8,
        title: "الصحبة",
        image: "/8.jpg",
        date: "لا تنسى",
        text: "كل حاجة مرتبطة بيك ليها طعم مختلف... والصحبة دي ليها مكان خاص.",
      },
      {
        id: 9,
        title: "الصداقة",
        image: "/9.jpg",
        date: "من قلبي",
        text: "لو سألوني عنك... هقول نعمة دخلت حياتي، وربنا ما يحرمني منك 🤝",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "أول معرفة",
        date: "البداية",
        text: "من أول لحظة، حسّيت إن في حاجة مختلفة ومميزة فيك.",
      },
      {
        title: "أول وقفة",
        date: "بعدها بشوية",
        text: "مع الوقت، ابتديت أحس إن في صاحب بيوقف جنبي بجد.",
      },
      {
        title: "المكانة",
        date: "مع الأيام",
        text: "كل يوم كان بيأكد لي إنك مش صاحب عادي... لكن حد له مكان خاص جدًا.",
      },
      {
        title: "دلوقتي",
        date: "النهارده",
        text: "النهارده بقى عندي يقين إنك من أجمل الحاجات اللي دخلت حياتي.",
      },
    ],
    []
  );

  const facts = useMemo(
    () => [
      { title: "الاسم", value: DISPLAY_NAME },
      { title: "مكانك", value: "في قلبي" },
      { title: "عدد الصور", value: "9" },
      { title: "الصداقة", value: "حقيقية" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "وجودك",
      "كلامك",
      "وقفتك جنبي",
      "نصيحتك",
      "أسلوبك",
      "اهتمامك",
      "مكانتك",
      "الأمان معاك",
    ],
    []
  );

  const differentReasons = useMemo(
    () => [
      {
        title: "فيك راحة",
        text: "في وجودك راحة ما تتشرحش... شيء يطمن من غير سبب واضح.",
      },
      {
        title: "فيك طمأنينة",
        text: "أنت من الناس اللي قربهم يهدّي الروح ويخلّي كل شيء أخف.",
      },
      {
        title: "فيك حضور",
        text: "حضورك مختلف، ويكفي إنه يبان من غير ما تحاول تعمل أي شيء.",
      },
      {
        title: "فيك صدق",
        text: "الصاحب الصادق هو اللي يقولك الحقيقة بدل ما يعمل صاحب بس في الكلام.",
      },
      {
        title: "فيك وفا",
        text: "في قربك إحساس إن الصداقة الحقيقية موجودة فعلًا.",
      },
      {
        title: "فيك شيء مميز",
        text: "مش بعرف أوصفه، لكن بعرف أحسه... ودايمًا بحسه معاك.",
      },
    ],
    []
  );

  const paragraphs = useMemo(
    () => [
      "أنت من الحاجات الجميلة اللي دخلت حياتي من غير ترتيب، لكن غيرت فيها حاجات كثيرة بوجودك وصدقك.",
      "فيك شيء يخلّي القلب مطمّن، ويعرف إن الدنيا لسه فيها صحبة حقيقية تستاهل.",
      "كل مرة أفكر فيك، أحس إن وجودك مش عادي... وكأنك نعمة جات في الوقت اللي كنت محتاجها فعلًا.",
      "ولو سألتني الحياة عن أجمل ما أعطتني، يمكن أذكر الصحبة دي قبل أي شيء.",
    ],
    []
  );

  const scatteredMessages = useMemo(
    () => [
      "حين يسألوني عنك سأقول: نعمة دخلت حياتي 🤝",
      "A real friend changes everything without trying.",
      "فيك شيء يشبه الأمان الذي لا يُنسى.",
      "بعض الأصحاب لا يعوضهم أحد.",
    ],
    []
  );

  const moments = useMemo(
    () => [
      "وجودك في حياتي",
      "وقفتك جنبي",
      "صحبة حقيقية",
      "راحة القلب",
      "ذكرى ليها معنى",
      "حضور غالي عليا",
    ],
    []
  );

  const selectedCard =
    selectedIndex !== null ? memoryCards[selectedIndex] : null;

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2400);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date(ACQUAINTANCE_DATE);

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({ days: "00", hours: "00", minutes: "00", seconds: "00" });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = total > 0 ? (window.scrollY / total) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", onScroll);
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!hasStarted) return;
    const music = musicRef.current;
    if (!music) return;

    const playMusic = async () => {
      try {
        await music.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playMusic();
  }, [hasStarted]);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
        setShowLastWords(false);
      }

      if (selectedIndex !== null) {
        if (e.key === "ArrowRight") {
          setSelectedIndex((prev) =>
            prev === null
              ? 0
              : (prev - 1 + memoryCards.length) % memoryCards.length
          );
        }
        if (e.key === "ArrowLeft") {
          setSelectedIndex((prev) =>
            prev === null ? 0 : (prev + 1) % memoryCards.length
          );
        }
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex, memoryCards.length]);

  const handleUnlock = (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");
    } else {
      setError(`كلمة السر غلط يا ${DISPLAY_NAME} 😄`);
    }
  };

  const startExperience = () => {
    setHasStarted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleMusic = async () => {
    const audio = musicRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const toggleVoice = async () => {
    const audio = voiceRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsVoicePlaying(true);
      } catch {
        setIsVoicePlaying(false);
      }
    } else {
      audio.pause();
      setIsVoicePlaying(false);
    }
  };

  const openCard = (index) => setSelectedIndex(index);
  const closeCard = () => setSelectedIndex(null);

  const nextCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev + 1) % memoryCards.length
    );
  };

  const prevCard = () => {
    setSelectedIndex((prev) =>
      prev === null ? 0 : (prev - 1 + memoryCards.length) % memoryCards.length
    );
  };

  const musicPercent = musicProgress.duration
    ? (musicProgress.current / musicProgress.duration) * 100
    : 0;

  const voicePercent = voiceProgress.duration
    ? (voiceProgress.current / voiceProgress.duration) * 100
    : 0;

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-stars" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز شيء مخصوص جدًا... لـ {DISPLAY_NAME} 🤍</h1>
        <p className="loader-subtitle">
          A special page made with real friendship and real feelings
        </p>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
          <span>✦</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">صفحة خاصة جدًا 🤝</div>

          <h1>اكتب كلمة السر يا {DISPLAY_NAME}</h1>

          <p className="password-subtext">
            المكان ده معمول ليك وبس... فيه صور، كلام، ومشاعر متجمعة
            في حاجة صغيرة، لكن معناها كبير جدًا.
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتب كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">افتح الصفحة</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  if (!hasStarted) {
    return (
      <div className="cinematic-screen" dir="rtl">
        <div className="cinematic-bg"></div>
        <div className="cinematic-overlay"></div>

        <div className="cinematic-card glass">
          <span className="small-badge">Made especially for you</span>
          <h1>{DISPLAY_NAME}</h1>
          <TypingText
            text="A real friend is the one who walks in when the world walks out."
            className="cinematic-typing"
            speed={28}
          />
          <p>
            قبل ما تبدأ...
            خد نفس هادي،
            لأن اللي جاي مش مجرد صفحة،
            ده مكان صغير معمول بكل الإحساس اللي جوايا ليك.
          </p>
          <button className="cinematic-btn" onClick={startExperience}>
            ابدأ
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio
        ref={musicRef}
        loop
        preload="auto"
        onTimeUpdate={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setMusicProgress({
            current: musicRef.current?.currentTime || 0,
            duration: musicRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <audio
        ref={voiceRef}
        preload="auto"
        onTimeUpdate={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onLoadedMetadata={() =>
          setVoiceProgress({
            current: voiceRef.current?.currentTime || 0,
            duration: voiceRef.current?.duration || 0,
          })
        }
        onPlay={() => setIsVoicePlaying(true)}
        onPause={() => setIsVoicePlaying(false)}
      >
        <source src="/voice-message.mp3" type="audio/mpeg" />
      </audio>

      <div className="progress-line">
        <span style={{ width: `${scrollProgress}%` }}></span>
      </div>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
        <span>✦</span>
      </div>

      <div className="particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i}></span>
        ))}
      </div>

      <main className="container">
        <section className="opening-note glass fade-up">
          <span className="opening-note-badge">🤝 بداية الحكاية</span>
          <h2>أهلاً يا {DISPLAY_NAME}</h2>
          <p>
            الصفحة دي معمولة ليك أنتَ...
            فيها شوية كلام من قلبي،
            وشوية صور،
            وشوية تفاصيل صغيرة...
            لكن كلهم متعملين بصداقة حقيقية وحب أخوي كبير.
          </p>
        </section>

        <section className="hero-banner glass fade-up">
          <div className="hero-banner-text">
            <span className="small-badge">صفحة مخصوصة ليك لوحدك 🤝</span>

            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />
            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("gallerySection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                عرض الصور
              </button>

              <button
                className="btn btn-outline"
                onClick={() => setShowLastWords(true)}
              >
                آخر كلام
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[0]}</span>
        </div>

        <section className="stats-grid fade-up">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم من الصحبة</span>
          </div>

          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة من القرب</span>
          </div>

          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>ذكرى</span>
          </div>

          <div className="stat-card glass">
            <strong>∞</strong>
            <span>صداقة</span>
          </div>
        </section>

        <section className="cute-facts-grid fade-up">
          {facts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass fade-up">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt={DISPLAY_NAME} />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass fade-up" id="counterSection">
          <span className="small-badge">⏳ من أول ما عرفتك</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-player-card">
            <div className="music-head">
              <div className="music-title-wrap">
                <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
                <div>
                  <strong>Our track</strong>
                  <small>هتشتغل لو المتصفح سمح</small>
                </div>
              </div>

              <button className="mini-play-btn" onClick={toggleMusic}>
                {isPlaying ? "Pause" : "Play"}
              </button>
            </div>

            <div className="player-bar">
              <span style={{ width: `${musicPercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(musicProgress.current)}</small>
              <small>{formatTime(musicProgress.duration)}</small>
            </div>
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[1]}</span>
        </div>

        <section className="voice-section glass fade-up">
          <div className="voice-left">
            <span className="small-badge">🎙️ رسالة صوتية</span>
            <h2>اسمع رسالتي</h2>
            <p>
              ولو حبيت تضيف تسجيل صوتي،
              حطه في المسار <strong>/voice-message.mp3</strong>
              وهيظهر هنا بنفس الشكل.
            </p>
          </div>

          <div className="voice-player">
            <div className="voice-top">
              <div className="voice-wave">
                <span></span>
                <span></span>
                <span></span>
                <span></span>
                <span></span>
              </div>

              <button className="voice-btn" onClick={toggleVoice}>
                {isVoicePlaying ? "إيقاف" : "تشغيل"}
              </button>
            </div>

            <div className="player-bar voice-bar">
              <span style={{ width: `${voicePercent}%` }}></span>
            </div>

            <div className="player-time">
              <small>{formatTime(voiceProgress.current)}</small>
              <small>{formatTime(voiceProgress.duration)}</small>
            </div>
          </div>
        </section>

        <section className="different-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>حاجات فيك بقدّرها</h3>
              <p>Things I appreciate about you</p>
            </div>
          </div>

          <div className="different-grid">
            {differentReasons.map((item, index) => (
              <div className="different-card glass" key={index}>
                <span className="different-number">0{index + 1}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="wide-message glass fade-up">
          <span className="small-badge">💌 رسالة من قلبي</span>
          <h2>الكلام اللي لازم تعرفه</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="extra-love-section fade-up">
          {paragraphs.map((paragraph, index) => (
            <div className="extra-love-card glass" key={index}>
              <h3>رسالة {index + 1}</h3>
              <p>{paragraph}</p>
            </div>
          ))}
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[2]}</span>
        </div>

        <section className="love-columns fade-up">
          <div className="love-column-card glass">
            <h3>أكثر ما أقدّره فيك</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>When I think of you</h3>
            <ul>
              <li>أفتكر صاحب حقيقي</li>
              <li>أفتكر وجود جميل</li>
              <li>أفتكر طمأنينة</li>
              <li>أفتكر اسم غالي</li>
              <li>أفتكر شخص مختلف</li>
              <li>وأفتكر نعمة دخلت حياتي</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>Timeline</h3>
              <p>مشوار صغير... لكن له معنى كبير في حياتي</p>
            </div>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="reels-section glass fade-up" id="gallerySection">
          <div className="section-head slider-head">
            <div>
              <h3>9 صور... وورا كل واحدة إحساس</h3>
              <p>Every photo carries a special memory</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card"
                onClick={() => openCard(index)}
                style={{ animationDelay: `${index * 0.06}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="gallery-grid-section glass fade-up">
          <div className="section-head">
            <div>
              <h3>المعرض</h3>
              <p>صورك بشكل أكبر وأوضح</p>
            </div>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item, index) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => openCard(index)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <div className="section-divider fade-up">
          <span>{scatteredMessages[3]}</span>
        </div>

        <section className="wish-section fade-up">
          <div className="section-head centered-head">
            <div>
              <h3>أفكار صغيرة... معناها كبير</h3>
              <p>Little things, big meaning</p>
            </div>
          </div>

          <div className="wish-grid">
            {moments.map((item, index) => (
              <div className="wish-card glass" key={index}>
                <span>✦</span>
                <p>{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="big-quotes-section fade-up">
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>حين يسألوني عنك سأقول: نعمة دخلت حياتي وأنا ممتنّ عليها كل يوم 🤝</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>A real friend is rare. You are one of them.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>في وجودك شيء يجعل القلب مطمئنًا بدون سبب واضح.</p>
          </div>
          <div className="quote-box glass">
            <span className="quote-badge">❝</span>
            <p>أنت من الأشخاص الذين لا يمرّون عادي... بل يتركون أثرًا جميلًا لا يزول.</p>
          </div>
        </section>

        <section className="prayer-section glass fade-up">
          <span className="small-badge">🤲 دعوة من قلبي</span>
          <h2>أمنيتي ليك</h2>
          <p>{content.prayerText}</p>
        </section>

        <section className="extra-love-section fade-up">
          <div className="extra-love-card glass">
            <h3>الامتنان</h3>
            <p>
              وجودك في حياتي كان من الحاجات اللي خلت قلبي يعرف معنى الصحبة الحقيقية من جديد.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>القرب</h3>
            <p>
              مش كل حد قربه يفرق... لكن قربك أنت كان له أثر حقيقي وجميل جدًا.
            </p>
          </div>
          <div className="extra-love-card glass">
            <h3>المكانة</h3>
            <p>
              ليك مكان خاص جدًا... مكان ما حدش يقدر ياخده، وربنا ما يحرمنيش منك أبدًا.
            </p>
          </div>
        </section>

        <section className="final-cute-section glass fade-up">
          <span className="small-badge">🤍 في الآخر</span>
          <h2>آخر كلام</h2>
          <p>{content.finalText}</p>

          <div className="final-promise">
            <p>
              يمكن الصفحة تخلص...
              لكن الإحساس اللي وراها عمره ما كان مجرد تصميم أو كلام،
              ده مكان معمول من قلب حقيقي،
              لصاحب غالي فعلًا.
            </p>
          </div>

          <div className="final-actions">
            <button
              className="btn btn-primary"
              onClick={() => setShowLastWords(true)}
            >
              افتح آخر كلام
            </button>

            <button
              className="btn btn-secondary"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              ارجع للبداية
            </button>
          </div>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={closeCard}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeCard}>
              ×
            </button>

            <button className="modal-nav modal-prev" onClick={prevCard}>
              ‹
            </button>
            <button className="modal-nav modal-next" onClick={nextCard}>
              ›
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">ذكرى مختارة</span>
              <small>
                {selectedIndex + 1} / {memoryCards.length}
              </small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}

      {showLastWords && (
        <div
          className="last-words-overlay"
          onClick={() => setShowLastWords(false)}
        >
          <div
            className="last-words-card glass"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-btn"
              onClick={() => setShowLastWords(false)}
            >
              ×
            </button>
            <span className="small-badge">Final words</span>
            <h2>الخلاصة</h2>
            <p>{content.lastWords}</p>
          </div>
        </div>
      )}
    </div>
  );
}
