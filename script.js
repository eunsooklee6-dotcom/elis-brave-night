/* ==========================================================================
   Eli's Brave Night in New York — Interactive English Webbook Script
   Pure Vanilla JavaScript (ES6+) + Web Speech API
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STORYBOOK DATA (Intro Warm-Up + Pages 1–8 + Page 9 Quiz)
     ------------------------------------------------------------------------ */
  const STORY_PAGES = [
    {
      id: 0,
      type: 'intro',
      badge: 'WARM-UP | 선생님의 뉴욕 여행 현장',
      title: 'Intro: Welcome to New York!',
      video: 'images/intro_video.mp4',
      questionEn: 'Where is this? What are the police officers riding?',
      questionKo: '여기는 어디일까요? 경찰관들은 무엇을 타고 있을까요?',
      questionAudio: 'audio/intro_q.mp3',
      answerEn: 'New York Times Square! Police officers ride big black horses on the street!',
      answerKo: '뉴욕 타임스퀘어예요! 뉴욕 경찰관들은 거리에서 커다란 검은 말을 타고 순찰해요.',
      answerAudio: 'audio/intro_a.mp3',
      bonusPhotos: [
        {
          src: 'images/intro_liberty.jpg',
          title: '자유의 여신상과 엘리 선생님',
          subtitle: 'Teacher Eli & Statue of Liberty',
          alt: '뉴욕 자유의 여신상 앞에서 미소 짓는 엘리 선생님'
        },
        {
          src: 'images/intro_edge.jpg',
          title: '하늘에 떠 있는 더 엣지 외관',
          subtitle: 'The Edge Sky Deck in New York',
          alt: '하늘에 떠 있는 듯한 뉴욕 더 엣지 전망대 외관'
        },
        {
          src: 'images/intro_skyline.jpg',
          title: '반짝이는 맨해튼 야경',
          subtitle: 'Sparkling Manhattan Night View',
          alt: '노을과 함께 반짝이는 맨해튼 야경'
        }
      ]
    },
    {
      id: 1,
      type: 'story',
      mediaType: 'polaroid',
      image: 'images/page1_photo.jpg?v=3',
      imageAlt: 'Teacher Eli smiling in New York City with red brick buildings behind her',
      caption: 'Hello, New York City! 🗽',
      sentences: [
        'Hi! My name is Eli.',
        'I traveled to New York City alone.',
        'I was very excited!',
        'Before the trip, I heard scary stories about the subway.',
        'People said, "The subway is hot, dirty, and scary!"',
        'So, I made a promise to myself.',
        '"I will only take the bus!"'
      ],
      korean:
        '안녕! 내 이름은 엘리야. 나는 혼자 뉴욕으로 여행을 갔어. 정말 신났지! 여행 전에 지하철에 대한 무서운 이야기를 들었어. 사람들이 말했거든. "지하철은 덥고, 지저분하고, 무서워!" 그래서 나는 스스로 약속했어. "나는 버스만 탈 거야!"',
      vocab: [
        { word: 'travel', meaning: '여행하다', matches: ['traveled', 'travel'] },
        { word: 'alone', meaning: '혼자', matches: ['alone'] },
        { word: 'excited', meaning: '신난, 들뜬', matches: ['excited'] },
        { word: 'scary', meaning: '무서운', matches: ['scary'] },
        { word: 'dirty', meaning: '지저분한, 더러운', matches: ['dirty'] },
        { word: 'promise', meaning: '약속', matches: ['promise'] },
        { word: 'trip', meaning: '여행', matches: ['trip'] },
        { word: 'hear', meaning: '듣다', matches: ['heard', 'hear'] },
        { word: 'story', meaning: '이야기', matches: ['stories', 'story'] },
        { word: 'subway', meaning: '지하철', matches: ['subway'] }
      ]
    },
    {
      id: 2,
      type: 'story',
      mediaType: 'collage',
      images: [
        {
          src: 'images/page2_photo_view.jpg',
          alt: 'Eli smiling with sparkling New York City night lights behind her at The Edge',
          caption: 'Night View ✨'
        },
        {
          src: 'images/page2_photo_floor.jpg',
          alt: 'Standing on the see-through glass floor high above New York City at night',
          caption: 'Glass Floor! 🏙️'
        }
      ],
      sentences: [
        'I planned my bus routes carefully.',
        'Usually, I went back to my hotel before dark.',
        'Nighttime in a big city was scary for me.',
        'But one day, I wanted to see the night view from The Edge.',
        'It is a very tall building with a glass floor!',
        'I took a deep breath and was brave.',
        'The city lights were amazing!'
      ],
      korean:
        '나는 버스 노선을 꼼꼼하게 계획했어. 보통은 어두워지기 전에 호텔로 돌아갔지. 큰 도시의 밤은 나에게 무서웠거든. 하지만 어느 날, 나는 \'더 엣지\' 전망대에서 야경을 보고 싶었어. 투명 유리 바닥이 있는 아주 높은 빌딩이지! 나는 심호흡을 하고 용기를 냈어. 도시의 불빛은 정말 멋졌어!',
      vocab: [
        { word: 'plan', meaning: '계획하다', matches: ['planned', 'plan'] },
        { word: 'carefully', meaning: '꼼꼼하게, 주의 깊게', matches: ['carefully'] },
        { word: 'usually', meaning: '보통, 대개', matches: ['usually'] },
        { word: 'night view', meaning: '야경', matches: ['night view'] },
        { word: 'glass floor', meaning: '유리 바닥', matches: ['glass floor'] },
        { word: 'brave', meaning: '용감한', matches: ['brave'] },
        { word: 'route', meaning: '노선, 길', matches: ['routes', 'route'] },
        { word: 'nighttime', meaning: '밤, 야간', matches: ['nighttime'] },
        { word: 'deep breath', meaning: '심호흡', matches: ['deep breath'] },
        { word: 'amazing', meaning: '놀라운, 멋진', matches: ['amazing'] }
      ]
    },
    {
      id: 3,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page3_illust.jpg',
      imageAlt: 'Eli looking worried at her empty wallet near a New York bus stop at dusk',
      sentences: [
        'After enjoying the view, it was time to go home.',
        'It was getting dark outside.',
        'I walked to the bus stop.',
        'Then, I checked my wallet.',
        'Oh, no! My bus card was empty.',
        'To ride the bus, I needed a bus card or coins.',
        'I looked inside my bag, but I had zero coins!'
      ],
      korean:
        '야경을 즐긴 뒤, 집에 갈 시간이 되었어. 밖은 점점 어두워지고 있었지. 나는 버스 정류장으로 걸어갔어. 그리고 지갑을 확인했어. 오, 안 돼! 버스 카드가 비어 있었어. 버스를 타려면 버스 카드나 동전이 필요했지. 가방 안을 찾아봤지만, 동전이 하나도 없었어!',
      vocab: [
        { word: 'enjoy', meaning: '즐기다', matches: ['enjoying', 'enjoy'] },
        { word: 'outside', meaning: '밖에', matches: ['outside'] },
        { word: 'check', meaning: '확인하다', matches: ['checked', 'check'] },
        { word: 'wallet', meaning: '지갑', matches: ['wallet'] },
        { word: 'empty', meaning: '비어 있는', matches: ['empty'] },
        { word: 'coin', meaning: '동전', matches: ['coins', 'coin'] },
        { word: 'view', meaning: '경치, 전망', matches: ['view'] },
        { word: 'dark', meaning: '어두운', matches: ['dark'] },
        { word: 'bus stop', meaning: '버스 정류장', matches: ['bus stop'] },
        { word: 'inside', meaning: '~의 안에', matches: ['inside'] }
      ]
    },
    {
      id: 4,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page4_illust.jpg',
      imageAlt: 'Eli buying a sandwich from a smiling street food cart seller who gives her paper bills',
      sentences: [
        'I needed coins fast!',
        'I saw a food cart on the street.',
        'I bought a sandwich to get some change.',
        '"Please give me coins," I hoped.',
        'But the seller smiled and gave me paper bills!',
        '"Sorry, I have no coins," he said.',
        'My plan failed!'
      ],
      korean:
        '나는 빨리 동전이 필요했어! 길에서 음식 노점상을 발견했지. 거스름돈을 받으려고 샌드위치를 하나 샀어. \'제발 동전으로 주세요\' 하고 바랐지. 하지만 상인은 웃으며 지폐를 주었어! "미안해요, 동전이 없네요." 그가 말했어. 내 계획은 실패했어!',
      vocab: [
        { word: 'food cart', meaning: '음식 노점상', matches: ['food cart'] },
        { word: 'change', meaning: '거스름돈', matches: ['change'] },
        { word: 'hope', meaning: '바라다, 희망하다', matches: ['hoped', 'hope'] },
        { word: 'seller', meaning: '상인, 판매원', matches: ['seller'] },
        { word: 'paper bill', meaning: '지폐', matches: ['paper bills', 'paper bill'] },
        { word: 'fail', meaning: '실패하다', matches: ['failed', 'fail'] },
        { word: 'fast', meaning: '빨리, 빠른', matches: ['fast'] },
        { word: 'street', meaning: '거리, 길', matches: ['street'] },
        { word: 'buy', meaning: '사다', matches: ['bought', 'buy'] },
        { word: 'smile', meaning: '웃다, 미소 짓다', matches: ['smiled', 'smile'] }
      ]
    },
    {
      id: 5,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page5_illust.jpg',
      imageAlt: 'Night sky getting darker as Eli realizes she must go down into the subway station',
      sentences: [
        'The sky became darker and darker.',
        'The last bus was coming soon!',
        'If I missed it, I could not go back to my hotel.',
        'There was only one way to charge my bus card.',
        'I had to go down into the subway station.',
        '"No, not the subway!" I cried in my heart.'
      ],
      korean:
        '하늘은 점점 더 어두워졌어. 곧 마지막 버스가 올 시간이었지! 그걸 놓치면 호텔로 돌아갈 수 없었어. 버스 카드를 충전할 방법은 딱 하나뿐이었어. 지하철역으로 내려가야만 했지. "안 돼, 지하철만은 안 돼!" 나는 속으로 외쳤어.',
      vocab: [
        { word: 'become', meaning: '~이 되다', matches: ['became', 'become'] },
        { word: 'miss', meaning: '놓치다', matches: ['missed', 'miss'] },
        { word: 'way', meaning: '방법, 길', matches: ['way'] },
        { word: 'charge', meaning: '충전하다', matches: ['charge'] },
        { word: 'station', meaning: '역, 정거장', matches: ['station'] },
        { word: 'darker', meaning: '더 어두운', matches: ['darker'] },
        { word: 'last', meaning: '마지막의', matches: ['last'] },
        { word: 'soon', meaning: '곧', matches: ['soon'] },
        { word: 'go back', meaning: '돌아가다', matches: ['go back'] },
        { word: 'cry', meaning: '외치다, 울다', matches: ['cried', 'cry'] }
      ]
    },
    {
      id: 6,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page6_illust.jpg',
      imageAlt: 'Eli hesitating at the top of dark subway stairs that look like an underground dungeon',
      sentences: [
        'I stood in front of the subway stairs.',
        'A homeless person was sleeping near the entrance.',
        'The stairs went down into a dark, dirty place.',
        'It looked just like a scary underground dungeon!',
        'My legs were shaking.',
        'I hesitated for a long time.'
      ],
      korean:
        '나는 지하철 계단 앞에 섰어. 입구 근처에는 노숙자 한 분이 주무시고 계셨지. 계단은 어둡고 지저분한 곳으로 이어져 있었어. 마치 무서운 지하 던전처럼 보였어! 다리가 후들후들 떨렸지. 나는 한참 동안 망설였어.',
      vocab: [
        { word: 'stairs', meaning: '계단', matches: ['stairs'] },
        { word: 'entrance', meaning: '입구', matches: ['entrance'] },
        { word: 'underground', meaning: '지하의', matches: ['underground'] },
        { word: 'dungeon', meaning: '던전, 지하 감옥', matches: ['dungeon'] },
        { word: 'shake', meaning: '떨다, 흔들리다', matches: ['shaking', 'shake'] },
        { word: 'hesitate', meaning: '망설이다', matches: ['hesitated', 'hesitate'] },
        { word: 'in front of', meaning: '~의 앞에', matches: ['in front of'] },
        { word: 'homeless', meaning: '집이 없는, 노숙자', matches: ['homeless'] },
        { word: 'near', meaning: '~의 근처에', matches: ['near'] },
        { word: 'place', meaning: '장소, 곳', matches: ['place'] }
      ]
    },
    {
      id: 7,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page7_illust.jpg',
      imageAlt: 'Eli bravely charging her bus card at the subway ticket machine',
      sentences: [
        '"You can do it, Eli!" I told myself.',
        'I walked down the stairs carefully.',
        'My heart was beating fast. Boom, boom, boom!',
        'I found the ticket machine and charged my card quickly.',
        'Then, I ran back up to the street!'
      ],
      korean:
        '"넌 할 수 있어, 엘리!" 나는 스스로에게 말했어. 조심조심 계단을 내려갔지. 심장이 빠르게 뛰었어. 쿵, 쿵, 쿵! 나는 표 파는 기계를 찾아서 재빨리 카드를 충전했어. 그리고는 다시 길 위로 뛰어 올라왔지!',
      vocab: [
        { word: 'myself', meaning: '나 자신', matches: ['myself'] },
        { word: 'heart', meaning: '심장, 마음', matches: ['heart'] },
        { word: 'beat', meaning: '(심장이) 뛰다', matches: ['beating', 'beat'] },
        { word: 'ticket machine', meaning: '표 파는 기계(발매기)', matches: ['ticket machine'] },
        { word: 'quickly', meaning: '재빨리', matches: ['quickly'] },
        { word: 'tell', meaning: '말하다', matches: ['told', 'tell'] },
        { word: 'walk down', meaning: '걸어 내려가다', matches: ['walked down', 'walk down'] },
        { word: 'find', meaning: '찾다', matches: ['found', 'find'] },
        { word: 'charge', meaning: '충전하다', matches: ['charged', 'charge'] },
        { word: 'run back', meaning: '뛰어 돌아오다', matches: ['ran back', 'run back'] }
      ]
    },
    {
      id: 8,
      type: 'story',
      mediaType: 'illustration',
      image: 'images/page8_illust.jpg',
      imageAlt: 'Eli smiling brightly and feeling proud inside the New York City bus at night',
      sentences: [
        'I caught the last bus just in time!',
        'Safe inside the bus, I smiled brightly.',
        'The subway was scary, yes.',
        'But I faced my fear and did it!',
        'That night, I felt so proud of myself.',
        'What a great adventure in New York!'
      ],
      korean:
        '나는 딱 제시간에 마지막 버스를 탔어! 버스 안에 안전하게 앉아 환하게 웃었지. 그래, 지하철은 무서웠어. 하지만 나는 두려움에 맞섰고 해냈어! 그날 밤, 나는 내 자신이 정말 자랑스러웠어. 뉴욕에서의 정말 멋진 모험이었어!',
      vocab: [
        { word: 'just in time', meaning: '딱 제시간에', matches: ['just in time'] },
        { word: 'safe', meaning: '안전한', matches: ['safe'] },
        { word: 'brightly', meaning: '환하게, 밝게', matches: ['brightly'] },
        { word: 'face', meaning: '(두려움 등에) 맞서다', matches: ['faced', 'face'] },
        { word: 'proud', meaning: '자랑스러운', matches: ['proud'] },
        { word: 'adventure', meaning: '모험', matches: ['adventure'] },
        { word: 'catch', meaning: '(버스 등을) 타다, 잡다', matches: ['caught', 'catch'] },
        { word: 'fear', meaning: '두려움', matches: ['fear'] },
        { word: 'feel', meaning: '느끼다', matches: ['felt', 'feel'] },
        { word: 'great', meaning: '멋진, 훌륭한', matches: ['great'] }
      ]
    },
    {
      id: 9,
      type: 'quiz',
      questions: [
        {
          id: 'q1',
          question: 'Why did Eli want to take only the bus in New York?',
          options: [
            { key: 'A', text: 'Because the subway was too expensive.' },
            { key: 'B', text: 'Because she heard the subway was hot, dirty, and scary.' },
            { key: 'C', text: 'Because she did not like walking.' }
          ],
          answer: 'B',
          explanation: '지하철이 덥고 지저분하고 무섭다는 이야기를 들었기 때문이에요! (Page 1)'
        },
        {
          id: 'q2',
          question: 'What did Eli buy to get coins?',
          options: [
            { key: 'A', text: 'A cup of coffee' },
            { key: 'B', text: 'A sandwich' },
            { key: 'C', text: 'A subway ticket' }
          ],
          answer: 'B',
          explanation: '거스름돈으로 동전을 받으려고 길거리 음식 노점상에서 샌드위치를 샀어요! (Page 4)'
        },
        {
          id: 'q3',
          question: 'How did Eli feel at the end of the story?',
          options: [
            { key: 'A', text: 'Proud of herself' },
            { key: 'B', text: 'Angry at the bus driver' },
            { key: 'C', text: 'Sleepy and bored' }
          ],
          answer: 'A',
          explanation: '두려움에 맞서 해낸 뒤 스스로가 정말 자랑스러웠답니다! (Page 8)'
        }
      ]
    }
  ];

  const TOTAL_PAGES = STORY_PAGES.length; // 9

  /* Exact sentence highlight cue timings (seconds) for full-page human narration tracks */
  const PAGE_AUDIO_TIMINGS = {
    1: [
      { index: 0, start: 0.0, end: 2.513 },
      { index: 1, start: 2.513, end: 4.801 },
      { index: 2, start: 4.801, end: 6.543 },
      { index: 3, start: 6.543, end: 10.306 },
      { index: 4, start: 10.306, end: 15.053 },
      { index: 5, start: 15.053, end: 17.606 },
      { index: 6, start: 17.606, end: 20.5 }
    ],
    2: [
      { index: 0, start: 0.0, end: 2.34 },
      { index: 1, start: 2.34, end: 5.545 },
      { index: 2, start: 5.545, end: 8.444 },
      { index: 3, start: 8.444, end: 12.101 },
      { index: 4, start: 12.101, end: 15.053 },
      { index: 5, start: 15.053, end: 17.527 },
      { index: 6, start: 17.527, end: 20.5 }
    ],
    3: [
      { index: 0, start: 0.0, end: 3.444 },
      { index: 1, start: 3.444, end: 5.386 },
      { index: 2, start: 5.386, end: 7.101 },
      { index: 3, start: 7.101, end: 9.242 },
      { index: 4, start: 9.242, end: 12.394 },
      { index: 5, start: 12.394, end: 16.117 },
      { index: 6, start: 16.117, end: 20.5 }
    ],
    4: [
      { index: 0, start: 0.0, end: 2.101 },
      { index: 1, start: 2.101, end: 4.335 },
      { index: 2, start: 4.335, end: 6.995 },
      { index: 3, start: 6.995, end: 9.388 },
      { index: 4, start: 9.388, end: 12.699 },
      { index: 5, start: 12.699, end: 15.399 },
      { index: 6, start: 15.399, end: 18.0 }
    ],
    5: [
      { index: 0, start: 0.0, end: 2.846 },
      { index: 1, start: 2.846, end: 5.306 },
      { index: 2, start: 5.306, end: 8.737 },
      { index: 3, start: 8.737, end: 11.689 },
      { index: 4, start: 11.689, end: 14.402 },
      { index: 5, start: 14.402, end: 19.5 }
    ],
    6: [
      { index: 0, start: 0.0, end: 2.819 },
      { index: 1, start: 2.819, end: 6.09 },
      { index: 2, start: 6.09, end: 10.0 },
      { index: 3, start: 10.0, end: 13.231 },
      { index: 4, start: 13.231, end: 15.066 },
      { index: 5, start: 15.066, end: 18.0 }
    ],
    7: [
      { index: 0, start: 0.0, end: 3.152 },
      { index: 1, start: 3.152, end: 5.492 },
      { index: 2, start: 5.492, end: 10.04 },
      { index: 3, start: 10.04, end: 13.856 },
      { index: 4, start: 13.856, end: 17.0 }
    ],
    8: [
      { index: 0, start: 0.0, end: 2.979 },
      { index: 1, start: 2.979, end: 5.984 },
      { index: 2, start: 5.984, end: 8.245 },
      { index: 3, start: 8.245, end: 11.343 },
      { index: 4, start: 11.343, end: 14.987 },
      { index: 5, start: 14.987, end: 18.5 }
    ]
  };

  /* ------------------------------------------------------------------------
     2. APP STATE & DOM REFERENCES
     ------------------------------------------------------------------------ */
  const state = {
    currentPage: 0, // 0 = Cover, 1 = Intro, 2..9 = Pages 1–8, 10 = Page 9 Quiz
    speechRate: 1.0,
    koreanVisible: false,
    introHintVisible: false,
    quizSelections: {}, // { q1: 'B', ... }
    quizSubmitted: false,
    lightboxOpen: false,
    lightboxPhotos: [],
    lightboxIndex: 0
  };

  const speechState = {
    supported: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
    voices: [],
    selectedVoice: null,
    mode: 'idle', // 'idle' | 'playing_all' | 'paused_all' | 'playing_single' | 'playing_word'
    engine: 'audio', // 'audio' (natural MP3 narration) | 'tts' (Web Speech fallback)
    sentenceIndex: 0,
    activeHighlightIndex: -1,
    sessionId: 0,
    currentUtterance: null,
    audio: new Audio(),
    preloadAudio: new Audio()
  };

  speechState.audio.preload = 'auto';
  speechState.preloadAudio.preload = 'auto';

  const dom = {
    browserNotice: document.getElementById('browser-notice'),
    closeNoticeBtn: document.getElementById('close-notice-btn'),
    bookHeader: document.getElementById('book-header'),
    homeBtn: document.getElementById('home-btn'),
    speedBtns: document.querySelectorAll('.speed-btn'),
    headerPagePill: document.getElementById('header-page-pill'),
    progressFill: document.getElementById('progress-fill'),
    coverView: document.getElementById('cover-view'),
    startReadingBtn: document.getElementById('start-reading-btn'),
    bookView: document.getElementById('book-view'),
    pageCard: document.getElementById('page-card'),
    sidePrevBtn: document.getElementById('side-prev-btn'),
    sideNextBtn: document.getElementById('side-next-btn'),
    bottomNav: document.getElementById('bottom-nav'),
    prevBtn: document.getElementById('prev-btn'),
    nextBtn: document.getElementById('next-btn'),
    pageDots: document.getElementById('page-dots'),
    pageCounter: document.getElementById('page-counter'),
    lightbox: document.getElementById('photo-lightbox'),
    lightboxImg: document.getElementById('lightbox-img'),
    lightboxCaption: document.getElementById('lightbox-caption'),
    lightboxSubcaption: document.getElementById('lightbox-subcaption'),
    lightboxCounter: document.getElementById('lightbox-counter'),
    lightboxCloseBtn: document.getElementById('lightbox-close-btn'),
    lightboxPrevBtn: document.getElementById('lightbox-prev-btn'),
    lightboxNextBtn: document.getElementById('lightbox-next-btn'),
    confettiContainer: document.getElementById('confetti-container'),
    toast: document.getElementById('toast')
  };

  let toastTimer = null;

  /* ------------------------------------------------------------------------
     3. UTILITY HELPERS
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function showToast(message, duration = 2600) {
    dom.toast.textContent = message;
    dom.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.classList.add('hidden');
    }, duration);
  }

  /**
   * Highlights page vocabulary words (including inflected forms) inside an English sentence.
   */
  function highlightVocabInSentence(sentence, vocabList) {
    const patternEntries = [];
    vocabList.forEach((item, idx) => {
      const forms = item.matches && item.matches.length ? item.matches : [item.word];
      forms.forEach((form) => {
        patternEntries.push({
          form,
          lower: form.toLowerCase(),
          vocabIndex: idx,
          word: item.word,
          meaning: item.meaning
        });
      });
    });

    // Sort longest first so multi-word phrases (e.g., "just in time", "glass floor") match before single words
    patternEntries.sort((a, b) => b.form.length - a.form.length);

    if (patternEntries.length === 0) {
      return escapeHtml(sentence);
    }

    const lookup = new Map();
    patternEntries.forEach((entry) => {
      if (!lookup.has(entry.lower)) {
        lookup.set(entry.lower, entry);
      }
    });

    const combinedRegex = new RegExp(
      `\\b(${patternEntries.map((e) => escapeRegExp(e.form)).join('|')})\\b`,
      'gi'
    );

    let result = '';
    let lastIndex = 0;
    let match;

    while ((match = combinedRegex.exec(sentence)) !== null) {
      result += escapeHtml(sentence.slice(lastIndex, match.index));
      const matchedText = match[0];
      const info = lookup.get(matchedText.toLowerCase());
      if (info) {
        result += `<mark class="vocab-mark" data-vocab-index="${info.vocabIndex}" title="${escapeHtml(
          `${info.word}: ${info.meaning}`
        )}">${escapeHtml(matchedText)}</mark>`;
      } else {
        result += escapeHtml(matchedText);
      }
      lastIndex = combinedRegex.lastIndex;
    }

    result += escapeHtml(sentence.slice(lastIndex));
    return result;
  }

  /**
   * Preloads adjacent page images so page turning feels instant.
   */
  function preloadAdjacentImages(pageNum) {
    [pageNum - 1, pageNum + 1].forEach((targetNum) => {
      const pageData = STORY_PAGES[targetNum - 1];
      if (!pageData || pageData.type !== 'story') return;

      if (pageData.image) {
        const img = new Image();
        img.src = pageData.image;
      }
      if (Array.isArray(pageData.images)) {
        pageData.images.forEach((imgObj) => {
          const img = new Image();
          img.src = imgObj.src;
        });
      }
    });

    // Also preload the current page's continuous human narration MP3
    const currentData = STORY_PAGES[pageNum - 1];
    if (currentData && currentData.type === 'story') {
      speechState.preloadAudio.src = `audio/p${currentData.id}_full.mp3`;
      speechState.preloadAudio.load();
    }
  }

  /* ------------------------------------------------------------------------
     4. NATURAL HUMAN NARRATION ENGINE (MP3 Primary + Web Speech Fallback)
     ------------------------------------------------------------------------ */
  function setAudioPlaybackRate(audioEl, rate) {
    audioEl.playbackRate = rate;
    if ('preservesPitch' in audioEl) audioEl.preservesPitch = true;
    if ('mozPreservesPitch' in audioEl) audioEl.mozPreservesPitch = true;
    if ('webkitPreservesPitch' in audioEl) audioEl.webkitPreservesPitch = true;
  }

  function loadPreferredEnglishVoice() {
    if (!speechState.supported) return;
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return;
    speechState.voices = voices;

    const preferredNames = [
      'Ava',
      'Samantha',
      'Google US English',
      'Microsoft Aria',
      'Microsoft Jenny',
      'Allison',
      'Karen',
      'Aaron',
      'Alex',
      'Victoria'
    ];

    let chosen = null;

    for (const name of preferredNames) {
      chosen = voices.find(
        (v) => v.lang && v.lang.toLowerCase().startsWith('en') && v.name.includes(name)
      );
      if (chosen) break;
    }

    if (!chosen) {
      chosen =
        voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-us' && v.localService) ||
        voices.find((v) => v.lang && v.lang.toLowerCase() === 'en-us') ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    }

    speechState.selectedVoice = chosen || null;
  }

  function clearSpeechHighlights() {
    speechState.activeHighlightIndex = -1;
    dom.pageCard.querySelectorAll('.sentence-line.is-speaking').forEach((el) => {
      el.classList.remove('is-speaking');
    });
    dom.pageCard.querySelectorAll('.vocab-card.is-speaking').forEach((el) => {
      el.classList.remove('is-speaking');
    });
    dom.pageCard.querySelectorAll('.intro-audio-btn.is-speaking, .intro-answer-en.is-speaking').forEach((el) => {
      el.classList.remove('is-speaking');
    });
  }

  function updatePlayAllButtonUI() {
    const playAllBtn = dom.pageCard.querySelector('#play-all-btn');
    const stopBtn = dom.pageCard.querySelector('#stop-audio-btn');
    if (!playAllBtn) return;

    playAllBtn.classList.remove('is-playing', 'is-paused');

    if (speechState.mode === 'playing_all') {
      playAllBtn.classList.add('is-playing');
      playAllBtn.innerHTML = '<span aria-hidden="true">⏸</span><span>일시정지</span>';
      playAllBtn.setAttribute('aria-label', '전체 듣기 일시정지');
      if (stopBtn) stopBtn.classList.remove('hidden');
    } else if (speechState.mode === 'paused_all') {
      playAllBtn.classList.add('is-paused');
      playAllBtn.innerHTML = '<span aria-hidden="true">▶</span><span>이어 듣기</span>';
      playAllBtn.setAttribute('aria-label', '전체 듣기 이어서 재생');
      if (stopBtn) stopBtn.classList.remove('hidden');
    } else {
      playAllBtn.innerHTML = '<span aria-hidden="true">▶</span><span>전체 듣기</span>';
      playAllBtn.setAttribute('aria-label', '이 페이지 영어 문장 전체 듣기');
      if (stopBtn) stopBtn.classList.add('hidden');
    }
  }

  function resetAudioElement() {
    const audio = speechState.audio;
    audio.onended = null;
    audio.onerror = null;
    audio.ontimeupdate = null;
    try {
      audio.pause();
      audio.currentTime = 0;
    } catch (_err) {
      // Ignore reset errors before metadata loads
    }
  }

  function stopSpeech() {
    speechState.sessionId += 1;
    speechState.mode = 'idle';
    speechState.sentenceIndex = 0;
    speechState.currentUtterance = null;

    resetAudioElement();

    if (speechState.supported) {
      try {
        window.speechSynthesis.cancel();
      } catch (_err) {
        // Ignore browser cancel errors
      }
    }

    clearSpeechHighlights();
    updatePlayAllButtonUI();
  }

  function createUtterance(text, rate = state.speechRate) {
    // Pronounce "Eli" as "Ellie" (엘리) in fallback TTS too
    const spoken = text.replace(/\bEli\b/g, 'Ellie');
    const utterance = new SpeechSynthesisUtterance(spoken);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = 1.02;
    if (speechState.selectedVoice) {
      utterance.voice = speechState.selectedVoice;
      utterance.lang = speechState.selectedVoice.lang || 'en-US';
    }
    return utterance;
  }

  function highlightSentenceElement(index) {
    if (speechState.activeHighlightIndex === index) return;
    clearSpeechHighlights();
    speechState.activeHighlightIndex = index;
    const el = dom.pageCard.querySelector(`.sentence-line[data-index="${index}"]`);
    if (el) {
      el.classList.add('is-speaking');
    }
  }

  function syncSentenceHighlightFromTime(pageId, currentTime) {
    const cues = PAGE_AUDIO_TIMINGS[pageId];
    if (!cues || !cues.length) return;

    let activeIdx = cues[0].index;
    for (let i = 0; i < cues.length; i += 1) {
      if (currentTime >= cues[i].start - 0.04) {
        activeIdx = cues[i].index;
      } else {
        break;
      }
    }
    speechState.sentenceIndex = activeIdx;
    highlightSentenceElement(activeIdx);
  }

  /**
   * Play continuous natural human narration for the whole page, highlighting
   * each sentence in real time using PAGE_AUDIO_TIMINGS.
   */
  function playFullPageAudio() {
    const pageData = STORY_PAGES[state.currentPage - 1];
    if (!pageData || pageData.type !== 'story') return;

    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_all';
    speechState.engine = 'audio';
    speechState.sentenceIndex = 0;

    if (speechState.supported) {
      window.speechSynthesis.cancel();
    }

    const audio = speechState.audio;
    resetAudioElement();
    audio.src = `audio/p${pageData.id}_full.mp3`;
    setAudioPlaybackRate(audio, state.speechRate);

    highlightSentenceElement(0);
    updatePlayAllButtonUI();

    audio.ontimeupdate = () => {
      if (mySession !== speechState.sessionId || speechState.mode !== 'playing_all') return;
      syncSentenceHighlightFromTime(pageData.id, audio.currentTime);
    };

    audio.onended = () => {
      if (mySession !== speechState.sessionId) return;
      stopSpeech();
    };

    audio.onerror = () => {
      if (mySession !== speechState.sessionId) return;
      // Seamless fallback to Web Speech API if MP3 fails
      speakAllFromTTS(0);
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (mySession !== speechState.sessionId) return;
        speakAllFromTTS(0);
      });
    }
  }

  /**
   * Web Speech API fallback for Play All.
   */
  function speakAllFromTTS(index) {
    if (!speechState.supported) {
      stopSpeech();
      showToast('이 브라우저에서는 음성 재생을 지원하지 않아요. 사파리나 크롬으로 열어주세요!');
      return;
    }

    const pageData = STORY_PAGES[state.currentPage - 1];
    if (!pageData || pageData.type !== 'story') return;

    if (index >= pageData.sentences.length) {
      stopSpeech();
      return;
    }

    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_all';
    speechState.engine = 'tts';
    speechState.sentenceIndex = index;

    window.speechSynthesis.cancel();

    const utterance = createUtterance(pageData.sentences[index], state.speechRate);
    speechState.currentUtterance = utterance;

    highlightSentenceElement(index);
    updatePlayAllButtonUI();

    utterance.onend = () => {
      if (mySession !== speechState.sessionId || speechState.mode !== 'playing_all') return;
      const nextIndex = index + 1;
      if (nextIndex < pageData.sentences.length) {
        speakAllFromTTS(nextIndex);
      } else {
        stopSpeech();
      }
    };

    utterance.onerror = (event) => {
      if (mySession !== speechState.sessionId) return;
      if (event && (event.error === 'interrupted' || event.error === 'canceled')) return;
      stopSpeech();
      showToast('음성 재생이 잠시 중단되었어요. 다시 눌러주세요!');
    };

    window.speechSynthesis.speak(utterance);
  }

  function handlePlayAllToggle() {
    if (speechState.mode === 'playing_all') {
      if (speechState.engine === 'audio') {
        speechState.mode = 'paused_all';
        speechState.audio.pause();
        updatePlayAllButtonUI();
      } else {
        speechState.sessionId += 1;
        speechState.mode = 'paused_all';
        if (speechState.supported) window.speechSynthesis.cancel();
        updatePlayAllButtonUI();
      }
      return;
    }

    if (speechState.mode === 'paused_all') {
      if (speechState.engine === 'audio') {
        speechState.mode = 'playing_all';
        setAudioPlaybackRate(speechState.audio, state.speechRate);
        updatePlayAllButtonUI();
        const resumePromise = speechState.audio.play();
        if (resumePromise && typeof resumePromise.catch === 'function') {
          resumePromise.catch(() => playFullPageAudio());
        }
      } else {
        speakAllFromTTS(speechState.sentenceIndex);
      }
      return;
    }

    playFullPageAudio();
  }

  function speakSingleSentence(index) {
    const pageData = STORY_PAGES[state.currentPage - 1];
    if (!pageData || pageData.type !== 'story') return;
    const text = pageData.sentences[index];
    if (!text) return;

    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_single';
    speechState.engine = 'audio';
    speechState.sentenceIndex = index;

    if (speechState.supported) window.speechSynthesis.cancel();

    const audio = speechState.audio;
    resetAudioElement();
    audio.src = `audio/p${pageData.id}_s${index}.mp3`;
    setAudioPlaybackRate(audio, state.speechRate);

    highlightSentenceElement(index);
    updatePlayAllButtonUI();

    const fallbackTTS = () => {
      if (mySession !== speechState.sessionId) return;
      if (!speechState.supported) {
        speechState.mode = 'idle';
        clearSpeechHighlights();
        updatePlayAllButtonUI();
        return;
      }
      speechState.engine = 'tts';
      const utterance = createUtterance(text, state.speechRate);
      speechState.currentUtterance = utterance;
      utterance.onend = () => {
        if (mySession !== speechState.sessionId) return;
        speechState.mode = 'idle';
        clearSpeechHighlights();
        updatePlayAllButtonUI();
      };
      utterance.onerror = () => {
        if (mySession !== speechState.sessionId) return;
        speechState.mode = 'idle';
        clearSpeechHighlights();
        updatePlayAllButtonUI();
      };
      window.speechSynthesis.speak(utterance);
    };

    audio.onended = () => {
      if (mySession !== speechState.sessionId) return;
      speechState.mode = 'idle';
      clearSpeechHighlights();
      updatePlayAllButtonUI();
    };
    audio.onerror = fallbackTTS;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(fallbackTTS);
    }
  }

  function speakVocabWord(vocabIndex, wordText, cardEl) {
    const pageData = STORY_PAGES[state.currentPage - 1];
    if (!pageData || pageData.type !== 'story') return;

    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_word';
    speechState.engine = 'audio';

    if (speechState.supported) window.speechSynthesis.cancel();
    resetAudioElement();
    clearSpeechHighlights();
    updatePlayAllButtonUI();

    if (cardEl) {
      cardEl.classList.add('is-speaking');
    }

    // Pulse matching underlined word(s) inside the story sentences
    const matchingMarks = dom.pageCard.querySelectorAll(
      `.vocab-mark[data-vocab-index="${vocabIndex}"]`
    );
    matchingMarks.forEach((mark) => {
      mark.classList.remove('is-pulsing');
      void mark.offsetWidth;
      mark.classList.add('is-pulsing');
      setTimeout(() => mark.classList.remove('is-pulsing'), 1100);
    });

    const audio = speechState.audio;
    audio.src = `audio/p${pageData.id}_v${vocabIndex}.mp3`;
    // Vocab clips are already recorded at a clear unhurried pace; slow slightly if 0.8x is selected
    setAudioPlaybackRate(audio, state.speechRate <= 0.8 ? 0.85 : 1.0);

    const cleanup = () => {
      if (mySession !== speechState.sessionId) return;
      speechState.mode = 'idle';
      if (cardEl) cardEl.classList.remove('is-speaking');
    };

    const fallbackTTS = () => {
      if (mySession !== speechState.sessionId) return;
      if (!speechState.supported) {
        cleanup();
        return;
      }
      speechState.engine = 'tts';
      const utterance = createUtterance(wordText, state.speechRate <= 0.8 ? 0.78 : 0.92);
      speechState.currentUtterance = utterance;
      utterance.onend = cleanup;
      utterance.onerror = cleanup;
      window.speechSynthesis.speak(utterance);
    };

    audio.onended = cleanup;
    audio.onerror = fallbackTTS;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(fallbackTTS);
    }
  }

  function speakQuizQuestion(qid, fallbackText) {
    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_single';
    speechState.engine = 'audio';

    if (speechState.supported) window.speechSynthesis.cancel();
    const audio = speechState.audio;
    resetAudioElement();
    audio.src = `audio/quiz_${qid}.mp3`;
    setAudioPlaybackRate(audio, state.speechRate);

    const fallbackTTS = () => {
      if (mySession !== speechState.sessionId || !speechState.supported) return;
      speechState.engine = 'tts';
      const utterance = createUtterance(fallbackText, state.speechRate);
      speechState.currentUtterance = utterance;
      utterance.onend = () => {
        if (mySession !== speechState.sessionId) return;
        speechState.mode = 'idle';
      };
      window.speechSynthesis.speak(utterance);
    };

    audio.onended = () => {
      if (mySession !== speechState.sessionId) return;
      speechState.mode = 'idle';
    };
    audio.onerror = fallbackTTS;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(fallbackTTS);
    }
  }

  function speakIntroClip(audioPath, fallbackText, highlightEls = []) {
    speechState.sessionId += 1;
    const mySession = speechState.sessionId;
    speechState.mode = 'playing_single';
    speechState.engine = 'audio';

    if (speechState.supported) window.speechSynthesis.cancel();
    resetAudioElement();
    clearSpeechHighlights();

    highlightEls.forEach((el) => {
      if (el) el.classList.add('is-speaking');
    });

    const audio = speechState.audio;
    audio.src = audioPath;
    setAudioPlaybackRate(audio, state.speechRate);

    const cleanup = () => {
      if (mySession !== speechState.sessionId) return;
      speechState.mode = 'idle';
      clearSpeechHighlights();
    };

    const fallbackTTS = () => {
      if (mySession !== speechState.sessionId) return;
      if (!speechState.supported) {
        cleanup();
        return;
      }
      speechState.engine = 'tts';
      const utterance = createUtterance(fallbackText, state.speechRate);
      speechState.currentUtterance = utterance;
      utterance.onend = cleanup;
      utterance.onerror = cleanup;
      window.speechSynthesis.speak(utterance);
    };

    audio.onended = cleanup;
    audio.onerror = fallbackTTS;

    const p = audio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(fallbackTTS);
    }
  }

  /* ------------------------------------------------------------------------
     5. RENDERING VIEWS (Cover, Intro Warm-Up, Story Pages 1–8, Quiz Page 9)
     ------------------------------------------------------------------------ */
  function renderIntroPage(pageData) {
    const thumbsHtml = pageData.bonusPhotos
      .map(
        (photo, idx) => `
        <button
          type="button"
          class="bonus-thumb-card"
          data-photo-index="${idx}"
          aria-label="${escapeHtml(photo.title)} 사진 크게 보기"
        >
          <span class="bonus-thumb-img-wrap">
            <img
              src="${escapeHtml(photo.src)}"
              alt="${escapeHtml(photo.alt)}"
              class="bonus-thumb-img"
              loading="eager"
            />
            <span class="bonus-zoom-pill" aria-hidden="true">🔍 크게 보기</span>
          </span>
          <span class="bonus-thumb-caption">
            <span class="bonus-thumb-title">${escapeHtml(photo.title)}</span>
            <span class="bonus-thumb-en">${escapeHtml(photo.subtitle)}</span>
          </span>
        </button>
      `
      )
      .join('');

    dom.pageCard.innerHTML = `
      <div class="page-top-meta">
        <span class="intro-badge">
          <span aria-hidden="true">🎬</span>
          <span>${escapeHtml(pageData.badge)}</span>
        </span>
        <span class="page-hint-badge">🗽 이야기를 읽기 전 뉴욕 현장을 먼저 만나보세요!</span>
      </div>

      <div class="intro-header">
        <h2 class="intro-title">${escapeHtml(pageData.title)}</h2>
        <p class="intro-subtitle">선생님이 직접 찍은 뉴욕 타임스퀘어 영상을 보고 아래 퀴즈를 맞혀 보세요!</p>
      </div>

      <div class="intro-main">
        <div class="intro-video-card">
          <div class="intro-video-wrap">
            <video
              id="intro-video"
              class="intro-video"
              src="${escapeHtml(pageData.video)}"
              autoplay
              muted
              loop
              playsinline
              controls
              preload="metadata"
            ></video>
          </div>
          <p class="intro-video-tip">🔊 영상 하단의 스피커 버튼을 누르면 뉴욕 현장 소리를 들을 수 있고, 전체화면으로도 볼 수 있어요!</p>
        </div>

        <div class="intro-talk-box">
          <span class="talk-label">💬 Warm-Up Talk &amp; Quiz</span>

          <div class="intro-question-row">
            <div>
              <p class="intro-question-en">${escapeHtml(pageData.questionEn)}</p>
              <p class="intro-question-ko">${escapeHtml(pageData.questionKo)}</p>
            </div>
            <button
              type="button"
              id="intro-q-audio-btn"
              class="intro-audio-btn"
              aria-label="질문 원어민 음성으로 듣기"
              title="질문 듣기"
            >
              🔊
            </button>
          </div>

          <button
            type="button"
            id="toggle-hint-btn"
            class="hint-toggle-btn"
            aria-expanded="false"
            aria-controls="intro-answer-drawer"
          >
            <span aria-hidden="true">💡</span>
            <span>힌트 및 정답 보기</span>
          </button>

          <div id="intro-answer-drawer" class="intro-answer-drawer" aria-hidden="true">
            <div class="intro-answer-inner">
              <div class="intro-answer-card">
                <div class="intro-answer-en-row">
                  <p id="intro-answer-en" class="intro-answer-en">${escapeHtml(pageData.answerEn)}</p>
                  <button
                    type="button"
                    id="intro-a-audio-btn"
                    class="intro-audio-btn"
                    aria-label="정답 영어 문장 원어민 음성으로 듣기"
                    title="정답 문장 듣기"
                  >
                    🔊
                  </button>
                </div>
                <p class="intro-answer-ko">${escapeHtml(pageData.answerKo)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="bonus-photos-section" aria-label="보너스 뉴욕 사진 미리보기">
        <div class="vocab-header">
          <h3 class="vocab-title">
            <span aria-hidden="true">📸</span>
            <span>Bonus NYC Photos (뉴욕 현장 사진 3컷)</span>
          </h3>
          <span class="vocab-sub">사진을 누르면 크게 확대돼요</span>
        </div>
        <div class="bonus-photos-grid">
          ${thumbsHtml}
        </div>
      </section>
    `;

    bindIntroPageEvents(pageData);
  }

  function bindIntroPageEvents(pageData) {
    const qAudioBtn = dom.pageCard.querySelector('#intro-q-audio-btn');
    const aAudioBtn = dom.pageCard.querySelector('#intro-a-audio-btn');
    const answerEnEl = dom.pageCard.querySelector('#intro-answer-en');
    const toggleHintBtn = dom.pageCard.querySelector('#toggle-hint-btn');
    const answerDrawer = dom.pageCard.querySelector('#intro-answer-drawer');

    if (qAudioBtn) {
      qAudioBtn.addEventListener('click', () => {
        speakIntroClip(pageData.questionAudio, pageData.questionEn, [qAudioBtn]);
      });
    }

    if (aAudioBtn) {
      aAudioBtn.addEventListener('click', () => {
        speakIntroClip(pageData.answerAudio, pageData.answerEn, [aAudioBtn, answerEnEl]);
      });
    }

    if (toggleHintBtn && answerDrawer) {
      toggleHintBtn.addEventListener('click', () => {
        state.introHintVisible = !state.introHintVisible;
        answerDrawer.classList.toggle('is-open', state.introHintVisible);
        answerDrawer.setAttribute('aria-hidden', String(!state.introHintVisible));
        toggleHintBtn.setAttribute('aria-expanded', String(state.introHintVisible));
        toggleHintBtn.innerHTML = state.introHintVisible
          ? '<span aria-hidden="true">💡</span><span>힌트 및 정답 숨기기</span>'
          : '<span aria-hidden="true">💡</span><span>힌트 및 정답 보기</span>';
      });
    }

    dom.pageCard.querySelectorAll('.bonus-thumb-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.photoIndex);
        openLightbox(pageData.bonusPhotos, idx);
      });
    });
  }

  /* Photo Lightbox Modal Helpers */
  function renderLightboxPhoto() {
    const photo = state.lightboxPhotos[state.lightboxIndex];
    if (!photo) return;
    dom.lightboxImg.src = photo.src;
    dom.lightboxImg.alt = photo.alt;
    dom.lightboxCaption.textContent = photo.title;
    dom.lightboxSubcaption.textContent = photo.subtitle;
    dom.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.lightboxPhotos.length}`;
  }

  function openLightbox(photos, index) {
    if (!photos || !photos.length) return;
    state.lightboxPhotos = photos;
    state.lightboxIndex = index;
    state.lightboxOpen = true;
    renderLightboxPhoto();
    dom.lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    dom.lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!state.lightboxOpen) return;
    state.lightboxOpen = false;
    dom.lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function stepLightbox(delta) {
    if (!state.lightboxOpen || !state.lightboxPhotos.length) return;
    const len = state.lightboxPhotos.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    renderLightboxPhoto();
  }
  function buildMediaMarkup(pageData) {
    if (pageData.mediaType === 'polaroid') {
      return `
        <div class="polaroid-stage">
          <figure class="polaroid-frame" style="margin:0;">
            <span class="polaroid-tape" aria-hidden="true"></span>
            <img
              src="${escapeHtml(pageData.image)}"
              alt="${escapeHtml(pageData.imageAlt)}"
              class="polaroid-img"
              loading="eager"
            />
            <figcaption class="polaroid-caption">${escapeHtml(pageData.caption)}</figcaption>
          </figure>
        </div>
      `;
    }

    if (pageData.mediaType === 'collage') {
      const cardsHtml = pageData.images
        .map(
          (img) => `
          <figure class="collage-card" style="margin:0;">
            <span class="collage-tape" aria-hidden="true"></span>
            <img
              src="${escapeHtml(img.src)}"
              alt="${escapeHtml(img.alt)}"
              class="collage-img"
              loading="eager"
            />
            <figcaption class="collage-caption">${escapeHtml(img.caption)}</figcaption>
          </figure>
        `
        )
        .join('');

      return `
        <div class="collage-stage">
          <div class="collage-grid">${cardsHtml}</div>
        </div>
      `;
    }

    return `
      <div class="illust-frame">
        <img
          src="${escapeHtml(pageData.image)}"
          alt="${escapeHtml(pageData.imageAlt)}"
          class="illust-img"
          loading="eager"
        />
      </div>
    `;
  }

  function renderStoryPage(pageData) {
    const sentencesHtml = pageData.sentences
      .map((sentence, idx) => {
        const highlighted = highlightVocabInSentence(sentence, pageData.vocab);
        return `
          <button
            type="button"
            class="sentence-line"
            data-index="${idx}"
            aria-label="문장 듣기: ${escapeHtml(sentence)}"
          >
            <span class="sentence-speaker" aria-hidden="true">🔊</span>
            <span class="sentence-text">${highlighted}</span>
          </button>
        `;
      })
      .join('');

    const vocabHtml = pageData.vocab
      .map(
        (item, idx) => `
        <button
          type="button"
          class="vocab-card"
          data-vocab-index="${idx}"
          data-word="${escapeHtml(item.word)}"
          aria-label="${escapeHtml(item.word)} 발음 듣기 (${escapeHtml(item.meaning)})"
        >
          <span class="vocab-info">
            <span class="vocab-word">${escapeHtml(item.word)}</span>
            <span class="vocab-meaning">${escapeHtml(item.meaning)}</span>
          </span>
          <span class="vocab-speaker-icon" aria-hidden="true">🔊</span>
        </button>
      `
      )
      .join('');

    dom.pageCard.innerHTML = `
      <div class="page-top-meta">
        <span class="page-number-badge">
          <span class="dot" aria-hidden="true"></span>
          <span>Page ${pageData.id}</span>
        </span>
        <span class="page-hint-badge">💡 문장을 누르면 한 문장씩 따라 읽을 수 있어요!</span>
      </div>

      <div class="story-main">
        <div class="story-media">
          ${buildMediaMarkup(pageData)}
          <button
            type="button"
            class="media-tap-zone media-tap-prev"
            aria-label="${pageData.id === 1 ? 'Intro 페이지로 이동' : '이전 페이지로 이동'}"
            title="${pageData.id === 1 ? 'Intro로 이동' : '이전 페이지'}"
          >
            <span class="media-tap-indicator" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </span>
          </button>
          <button
            type="button"
            class="media-tap-zone media-tap-next"
            aria-label="${pageData.id === 8 ? '퀴즈 페이지로 이동' : '다음 페이지로 이동'}"
            title="${pageData.id === 8 ? '퀴즈 풀기' : '다음 페이지'}"
          >
            <span class="media-tap-indicator" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </span>
          </button>
        </div>

        <div class="story-body">
          <div class="audio-toolbar">
            <button type="button" id="play-all-btn" class="play-all-btn">
              <span aria-hidden="true">▶</span>
              <span>전체 듣기</span>
            </button>
            <button type="button" id="stop-audio-btn" class="stop-btn hidden" aria-label="음성 정지">
              <span aria-hidden="true">⏹</span>
              <span>정지</span>
            </button>
            <button
              type="button"
              id="toggle-korean-btn"
              class="translate-btn"
              aria-expanded="false"
              aria-controls="korean-drawer"
            >
              <span aria-hidden="true">🇰🇷</span>
              <span>한글 뜻 보기</span>
            </button>
          </div>

          <div class="sentences-box" role="region" aria-label="영어 본문 문장 목록">
            ${sentencesHtml}
          </div>

          <div id="korean-drawer" class="korean-drawer" aria-hidden="true">
            <div class="korean-drawer-inner">
              <div class="korean-box">
                <span class="korean-label">한글 해석</span>
                <p>${escapeHtml(pageData.korean)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section class="vocab-section" aria-label="페이지 미니 단어장">
        <div class="vocab-header">
          <h2 class="vocab-title">
            <span aria-hidden="true">✨</span>
            <span>Mini Word Book (핵심 단어 ${pageData.vocab.length}개)</span>
          </h2>
          <span class="vocab-sub">카드를 눌러 발음을 들어보세요</span>
        </div>
        <div class="vocab-grid">
          ${vocabHtml}
        </div>
      </section>
    `;

    bindStoryPageEvents();
  }

  function bindStoryPageEvents() {
    const playAllBtn = dom.pageCard.querySelector('#play-all-btn');
    const stopBtn = dom.pageCard.querySelector('#stop-audio-btn');
    const toggleKoreanBtn = dom.pageCard.querySelector('#toggle-korean-btn');
    const koreanDrawer = dom.pageCard.querySelector('#korean-drawer');
    const mediaPrevBtn = dom.pageCard.querySelector('.media-tap-prev');
    const mediaNextBtn = dom.pageCard.querySelector('.media-tap-next');

    if (mediaPrevBtn) {
      mediaPrevBtn.addEventListener('click', goPrev);
    }

    if (mediaNextBtn) {
      mediaNextBtn.addEventListener('click', goNext);
    }

    if (playAllBtn) {
      playAllBtn.addEventListener('click', handlePlayAllToggle);
    }

    if (stopBtn) {
      stopBtn.addEventListener('click', stopSpeech);
    }

    if (toggleKoreanBtn && koreanDrawer) {
      toggleKoreanBtn.addEventListener('click', () => {
        state.koreanVisible = !state.koreanVisible;
        koreanDrawer.classList.toggle('is-open', state.koreanVisible);
        koreanDrawer.setAttribute('aria-hidden', String(!state.koreanVisible));
        toggleKoreanBtn.setAttribute('aria-expanded', String(state.koreanVisible));
        toggleKoreanBtn.innerHTML = state.koreanVisible
          ? '<span aria-hidden="true">🇰🇷</span><span>한글 뜻 숨기기</span>'
          : '<span aria-hidden="true">🇰🇷</span><span>한글 뜻 보기</span>';
      });
    }

    // Individual sentence shadowing click
    dom.pageCard.querySelectorAll('.sentence-line').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.index);
        speakSingleSentence(index);
      });
    });

    // Mini vocab card click
    dom.pageCard.querySelectorAll('.vocab-card').forEach((card) => {
      card.addEventListener('click', () => {
        const vocabIndex = Number(card.dataset.vocabIndex);
        const word = card.dataset.word;
        speakVocabWord(vocabIndex, word, card);
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. PAGE 9: INTERACTIVE QUIZ RENDERING & FEEDBACK
     ------------------------------------------------------------------------ */
  function renderQuizPage(pageData) {
    const questionsHtml = pageData.questions
      .map((q, idx) => {
        const selectedKey = state.quizSelections[q.id];
        let itemStateClass = '';
        let feedbackHtml = '';

        if (state.quizSubmitted) {
          const isCorrect = selectedKey === q.answer;
          itemStateClass = isCorrect ? 'is-correct' : 'is-wrong';
          feedbackHtml = isCorrect
            ? `<div class="quiz-item-feedback ok">🎉 정답이에요! ${escapeHtml(q.explanation)}</div>`
            : `<div class="quiz-item-feedback no">💡 아쉬워요! 정답은 <strong>${q.answer}</strong>번이에요. ${escapeHtml(q.explanation)}</div>`;
        }

        const optionsHtml = q.options
          .map((opt) => {
            const classes = ['quiz-option'];
            if (!state.quizSubmitted && selectedKey === opt.key) {
              classes.push('selected');
            }
            if (state.quizSubmitted) {
              if (opt.key === q.answer) {
                classes.push('correct-choice');
              } else if (selectedKey === opt.key && selectedKey !== q.answer) {
                classes.push('wrong-choice');
              }
            }

            return `
              <button
                type="button"
                class="${classes.join(' ')}"
                data-qid="${q.id}"
                data-key="${opt.key}"
                ${state.quizSubmitted ? 'disabled' : ''}
              >
                <span class="quiz-option-letter">${opt.key}</span>
                <span>${escapeHtml(opt.text)}</span>
              </button>
            `;
          })
          .join('');

        return `
          <div class="quiz-item ${itemStateClass}">
            <div class="quiz-q-row">
              <h3 class="quiz-question">
                <span class="quiz-q-num">Q${idx + 1}.</span> ${escapeHtml(q.question)}
              </h3>
              <button
                type="button"
                class="quiz-audio-btn"
                data-qid="${q.id}"
                data-speak="${escapeHtml(q.question)}"
                aria-label="Q${idx + 1} 문제 영어로 듣기"
                title="문제 듣기"
              >
                🔊
              </button>
            </div>
            <div class="quiz-options">
              ${optionsHtml}
            </div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join('');

    let resultBannerHtml = '';
    if (state.quizSubmitted) {
      const score = pageData.questions.reduce(
        (acc, q) => acc + (state.quizSelections[q.id] === q.answer ? 1 : 0),
        0
      );
      const total = pageData.questions.length;
      let stars = '⭐';
      let msg = '다시 이야기를 읽어보며 한 번 더 도전해 볼까요? 화이팅!';

      if (score === total) {
        stars = '🌟🌟🌟';
        msg = '완벽해요! 엘리처럼 용감하고 멋진 영어 독서가네요! You are amazing!';
      } else if (score === 2) {
        stars = '⭐⭐';
        msg = '정말 잘했어요! 아깝게 틀린 한 문제만 확인해 볼까요? Great job!';
      }

      resultBannerHtml = `
        <div class="quiz-result-banner" role="status">
          <div class="result-stars" aria-hidden="true">${stars}</div>
          <p class="result-score">${score} / ${total} Score!</p>
          <p class="result-message">${msg}</p>
        </div>
      `;
    }

    const actionsHtml = state.quizSubmitted
      ? `
        <button type="button" id="quiz-retry-btn" class="quiz-retry-btn">🔄 퀴즈 다시 풀기</button>
        <button type="button" id="quiz-cover-btn" class="quiz-cover-btn">🏠 표지로 돌아가기</button>
      `
      : `
        <button type="button" id="quiz-submit-btn" class="quiz-submit-btn">✅ 정답 확인하기 (Check Answers)</button>
      `;

    dom.pageCard.innerHTML = `
      <div class="page-top-meta">
        <span class="page-number-badge">
          <span class="dot" aria-hidden="true"></span>
          <span>Page 9 · Story Quiz</span>
        </span>
        <span class="page-hint-badge">🏆 이야기를 잘 기억하고 있나요?</span>
      </div>

      <div class="quiz-header">
        <span class="quiz-badge">🎯 Understanding Check</span>
        <h2 class="quiz-title">Eli's New York Story Quiz!</h2>
        <p class="quiz-desc">이야기를 떠올리며 3문제의 정답을 골라보세요. 스피커를 누르면 문제를 영어로 들을 수 있어요!</p>
      </div>

      <div class="quiz-list">
        ${questionsHtml}
      </div>

      ${resultBannerHtml}

      <div class="quiz-actions">
        ${actionsHtml}
      </div>
    `;

    bindQuizEvents(pageData);
  }

  function bindQuizEvents(pageData) {
    dom.pageCard.querySelectorAll('.quiz-audio-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        speakQuizQuestion(btn.dataset.qid, btn.dataset.speak);
      });
    });

    dom.pageCard.querySelectorAll('.quiz-option').forEach((optBtn) => {
      optBtn.addEventListener('click', () => {
        if (state.quizSubmitted) return;
        const qid = optBtn.dataset.qid;
        const key = optBtn.dataset.key;
        state.quizSelections[qid] = key;

        // Update selected styling without full re-render
        dom.pageCard.querySelectorAll(`.quiz-option[data-qid="${qid}"]`).forEach((btn) => {
          btn.classList.toggle('selected', btn.dataset.key === key);
        });
      });
    });

    const submitBtn = dom.pageCard.querySelector('#quiz-submit-btn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        const unanswered = pageData.questions.filter((q) => !state.quizSelections[q.id]);
        if (unanswered.length > 0) {
          showToast('아직 고르지 않은 문제가 있어요! 3문제를 모두 선택해 주세요 😊');
          return;
        }

        state.quizSubmitted = true;
        renderQuizPage(pageData);

        const score = pageData.questions.reduce(
          (acc, q) => acc + (state.quizSelections[q.id] === q.answer ? 1 : 0),
          0
        );

        if (score >= 2) {
          launchConfetti(score === 3 ? 65 : 32);
        }

        const banner = dom.pageCard.querySelector('.quiz-result-banner');
        if (banner) {
          banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    const retryBtn = dom.pageCard.querySelector('#quiz-retry-btn');
    if (retryBtn) {
      retryBtn.addEventListener('click', () => {
        state.quizSelections = {};
        state.quizSubmitted = false;
        renderQuizPage(pageData);
      });
    }

    const coverBtn = dom.pageCard.querySelector('#quiz-cover-btn');
    if (coverBtn) {
      coverBtn.addEventListener('click', () => {
        goToPage(0, 'fade');
      });
    }
  }

  function launchConfetti(count = 55) {
    const colors = ['#F59E0B', '#FBBF24', '#1E293B', '#10B981', '#38BDF8', '#FB7185'];
    dom.confettiContainer.innerHTML = '';

    for (let i = 0; i < count; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.backgroundColor = colors[i % colors.length];
      piece.style.animationDelay = `${Math.random() * 0.45}s`;
      piece.style.setProperty('--fall-duration', `${1.9 + Math.random() * 1.2}s`);
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 160}px`);
      piece.style.width = `${7 + Math.random() * 6}px`;
      piece.style.height = `${10 + Math.random() * 8}px`;
      dom.confettiContainer.appendChild(piece);
    }

    setTimeout(() => {
      dom.confettiContainer.innerHTML = '';
    }, 3600);
  }

  /* ------------------------------------------------------------------------
     7. NAVIGATION & PAGE TRANSITIONS
     ------------------------------------------------------------------------ */
  function buildPageDots() {
    dom.pageDots.innerHTML = '';
    for (let i = 1; i <= TOTAL_PAGES; i += 1) {
      const pageData = STORY_PAGES[i - 1];
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = pageData.type === 'intro' ? 'page-dot is-intro-dot' : 'page-dot';
      dot.dataset.page = String(i);
      if (pageData.type === 'intro') {
        dot.setAttribute('aria-label', 'Intro 도입 페이지로 이동');
        dot.title = 'Intro (Warm-Up)';
      } else if (pageData.type === 'quiz') {
        dot.setAttribute('aria-label', '9페이지 퀴즈로 이동');
        dot.title = 'Page 9 (Quiz)';
      } else {
        dot.setAttribute('aria-label', `${pageData.id}페이지로 이동`);
        dot.title = `Page ${pageData.id}`;
      }
      dot.addEventListener('click', () => {
        if (i === state.currentPage) return;
        const direction = i > state.currentPage ? 'next' : 'prev';
        goToPage(i, direction);
      });
      dom.pageDots.appendChild(dot);
    }
  }

  function updateNavigationUI() {
    const pageNum = state.currentPage;

    if (pageNum === 0) {
      dom.coverView.classList.remove('hidden');
      dom.bookHeader.classList.add('hidden');
      dom.bookView.classList.add('hidden');
      dom.bottomNav.classList.add('hidden');
      return;
    }

    dom.coverView.classList.add('hidden');
    dom.bookHeader.classList.remove('hidden');
    dom.bookView.classList.remove('hidden');
    dom.bottomNav.classList.remove('hidden');

    const pageData = STORY_PAGES[pageNum - 1];
    const label = pageData.type === 'intro' ? 'Intro' : `${pageData.id} / 9`;
    dom.headerPagePill.textContent = label;
    dom.pageCounter.textContent =
      pageData.type === 'intro' ? 'Intro · Warm-Up' : `Page ${pageData.id} / 9`;
    dom.progressFill.style.width = `${(pageNum / TOTAL_PAGES) * 100}%`;

    // Prev button goes back to Cover on Intro, or Intro on Page 1
    if (pageNum === 1) {
      dom.prevBtn.innerHTML = '<span aria-hidden="true">←</span><span>표지</span>';
      dom.sidePrevBtn.setAttribute('aria-label', '표지로 이동');
    } else if (pageNum === 2) {
      dom.prevBtn.innerHTML = '<span aria-hidden="true">←</span><span>Intro</span>';
      dom.sidePrevBtn.setAttribute('aria-label', 'Intro로 이동');
    } else {
      dom.prevBtn.innerHTML = '<span aria-hidden="true">←</span><span>이전</span>';
      dom.sidePrevBtn.setAttribute('aria-label', '이전 페이지');
    }
    dom.sidePrevBtn.disabled = false;

    const isLastPage = pageNum === TOTAL_PAGES;
    dom.nextBtn.disabled = isLastPage;
    dom.sideNextBtn.disabled = isLastPage;
    if (pageData.type === 'intro') {
      dom.nextBtn.innerHTML = '<span>Page 1</span><span aria-hidden="true">→</span>';
    } else if (pageNum === TOTAL_PAGES - 1) {
      dom.nextBtn.innerHTML = '<span>퀴즈 풀기</span><span aria-hidden="true">→</span>';
    } else {
      dom.nextBtn.innerHTML = '<span>다음</span><span aria-hidden="true">→</span>';
    }

    dom.pageDots.querySelectorAll('.page-dot').forEach((dot) => {
      const dotPage = Number(dot.dataset.page);
      dot.classList.toggle('active', dotPage === pageNum);
      dot.setAttribute('aria-selected', String(dotPage === pageNum));
    });
  }

  function pauseIntroVideoIfAny() {
    const video = dom.pageCard.querySelector('#intro-video');
    if (video && typeof video.pause === 'function') {
      video.pause();
    }
  }

  function goToPage(pageNum, direction = 'fade') {
    if (pageNum < 0 || pageNum > TOTAL_PAGES) return;

    stopSpeech();
    pauseIntroVideoIfAny();
    closeLightbox();
    state.currentPage = pageNum;
    state.koreanVisible = false;
    state.introHintVisible = false;

    updateNavigationUI();

    if (pageNum === 0) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const pageData = STORY_PAGES[pageNum - 1];
    if (pageData.type === 'intro') {
      renderIntroPage(pageData);
    } else if (pageData.type === 'story') {
      renderStoryPage(pageData);
    } else {
      renderQuizPage(pageData);
    }

    // Trigger page flip entrance animation
    dom.pageCard.classList.remove('enter-next', 'enter-prev', 'enter-fade');
    void dom.pageCard.offsetWidth;
    if (direction === 'next') {
      dom.pageCard.classList.add('enter-next');
    } else if (direction === 'prev') {
      dom.pageCard.classList.add('enter-prev');
    } else {
      dom.pageCard.classList.add('enter-fade');
    }

    preloadAdjacentImages(pageNum);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function goPrev() {
    if (state.currentPage > 0) {
      goToPage(state.currentPage - 1, 'prev');
    }
  }

  function goNext() {
    if (state.currentPage < TOTAL_PAGES) {
      goToPage(state.currentPage + 1, 'next');
    }
  }

  /* ------------------------------------------------------------------------
     8. EVENT BINDINGS (Speed, Keyboard, Mobile Swipe, Notice Banner)
     ------------------------------------------------------------------------ */
  function initBrowserNotice() {
    const ua = navigator.userAgent || '';
    const isInApp = /KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line/i.test(ua);
    if (isInApp) {
      dom.browserNotice.classList.add('is-inapp');
    }

    dom.closeNoticeBtn.addEventListener('click', () => {
      dom.browserNotice.classList.add('hidden');
    });
  }

  function initSpeedControls() {
    dom.speedBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const rate = Number(btn.dataset.rate);
        if (rate === state.speechRate) return;

        state.speechRate = rate;
        dom.speedBtns.forEach((b) => {
          const active = Number(b.dataset.rate) === rate;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });

        // Apply new playback speed live without restarting natural audio!
        if (speechState.mode === 'playing_all' || speechState.mode === 'playing_single') {
          if (speechState.engine === 'audio') {
            setAudioPlaybackRate(speechState.audio, rate);
          } else if (speechState.mode === 'playing_all') {
            speakAllFromTTS(speechState.sentenceIndex);
          }
        }

        showToast(rate === 0.8 ? '🐢 천천히 듣기 (0.8x)로 설정했어요!' : '🐇 보통 속도 (1.0x)로 설정했어요!', 1800);
      });
    });
  }

  function initNavigationControls() {
    dom.startReadingBtn.addEventListener('click', () => goToPage(1, 'next'));
    dom.homeBtn.addEventListener('click', () => goToPage(0, 'fade'));
    dom.prevBtn.addEventListener('click', goPrev);
    dom.nextBtn.addEventListener('click', goNext);
    dom.sidePrevBtn.addEventListener('click', goPrev);
    dom.sideNextBtn.addEventListener('click', goNext);

    // Lightbox modal events
    if (dom.lightboxCloseBtn) {
      dom.lightboxCloseBtn.addEventListener('click', closeLightbox);
    }
    if (dom.lightboxPrevBtn) {
      dom.lightboxPrevBtn.addEventListener('click', () => stepLightbox(-1));
    }
    if (dom.lightboxNextBtn) {
      dom.lightboxNextBtn.addEventListener('click', () => stepLightbox(1));
    }
    if (dom.lightbox) {
      dom.lightbox.addEventListener('click', (e) => {
        if (e.target && e.target.hasAttribute('data-close-lightbox')) {
          closeLightbox();
        }
      });
    }

    // Keyboard Arrow Navigation (and Lightbox shortcuts)
    document.addEventListener('keydown', (e) => {
      if (state.lightboxOpen) {
        if (e.key === 'Escape') {
          closeLightbox();
        } else if (e.key === 'ArrowLeft') {
          stepLightbox(-1);
        } else if (e.key === 'ArrowRight') {
          stepLightbox(1);
        }
        return;
      }

      if (state.currentPage === 0) {
        if (e.key === 'ArrowRight') {
          goToPage(1, 'next');
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    });

    // Touch Swipe Navigation (Mobile & Tablet)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchActive = false;

    dom.pageCard.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length !== 1) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchActive = true;
      },
      { passive: true }
    );

    dom.pageCard.addEventListener(
      'touchend',
      (e) => {
        if (!touchActive || e.changedTouches.length !== 1) return;
        touchActive = false;

        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;

        // Horizontal swipe threshold (avoid interfering with vertical scrolling)
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          if (dx < 0) {
            goNext();
          } else {
            goPrev();
          }
        }
      },
      { passive: true }
    );

    // Stop speech if user leaves the tab
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        stopSpeech();
      }
    });
    window.addEventListener('beforeunload', stopSpeech);
  }

  /* ------------------------------------------------------------------------
     9. INITIALIZE APP
     ------------------------------------------------------------------------ */
  function init() {
    initBrowserNotice();
    buildPageDots();
    initSpeedControls();
    initNavigationControls();

    if (speechState.supported) {
      loadPreferredEnglishVoice();
      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = loadPreferredEnglishVoice;
      }
    }

    // Preload page 1 photo right away
    preloadAdjacentImages(0);
    updateNavigationUI();
  }

  init();
})();
