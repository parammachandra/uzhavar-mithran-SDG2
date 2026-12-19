/* UzhavarMithran — Sample-only Prototype Data (Phase 1)
 * IMPORTANT: No real secrets, passwords, API keys, or private user data live here.
 * All farm, weather, zone, leaf, soil, and market figures are SAMPLE DATA only.
 */

window.UZHAVAR_DATA = {
  demoAccount: {
    id: 'demo-farmer-001',
    type: 'demo',
    phoneDisplay: '98765 00001',
    phoneDigits: '9876500001',
    // Prototype-only public demo value (explicitly NOT a real secret or user password)
    demoCodePrefill: 'demo1234',
    nameTa: 'மணி',
    nameEn: 'Mani',
    locationTa: 'பாபநாசம், தஞ்சாவூர் மாவட்டம் (மாதிரி இடம்)',
    locationEn: 'Papanasam, Thanjavur District (Sample location)',
    farmSizeTa: '2.5 ஏக்கர் · மாதிரி வயல்',
    farmSizeEn: '2.5 acres · Sample farm'
  },

  todayWeather: {
    tempC: 27,
    rainChance: 85,
    windKmh: 18,
    adviceTa: 'கனமழை பெய்ய வாய்ப்பு உள்ளது. வயல் வடிகால் வாய்க்கால்களைத் திறந்து வையுங்கள். இன்று தண்ணீர் பாய்ச்ச வேண்டாம்.',
    adviceEn: 'Heavy rain is expected. Open field drainage. Do not water today.',
    extraTa: 'உரமிடுவதையும் நாளை வரை ஒத்திவையுங்கள்.',
    extraEn: 'Wait until tomorrow before applying fertilizer.'
  },

  forecast3Day: [
    {
      dayTa: 'இன்று',
      dayEn: 'Today',
      icon: 'rain-heavy',
      temp: '27° / 23°',
      condTa: 'கனமழை',
      condEn: 'Heavy rain',
      rain: '85%'
    },
    {
      dayTa: 'நாளை',
      dayEn: 'Tomorrow',
      icon: 'rain-light',
      temp: '29° / 24°',
      condTa: 'லேசான மழை',
      condEn: 'Light rain',
      rain: '45%'
    },
    {
      dayTa: 'நாளை மறுநாள்',
      dayEn: 'Day 3',
      icon: 'partly-cloudy',
      temp: '31° / 24°',
      condTa: 'மேகமூட்டம்',
      condEn: 'Partly cloudy',
      rain: '20%'
    }
  ],

  fieldZones: [
    {
      id: 'zone-c',
      code: 'C',
      status: 'action', // red -> action needed
      nameTa: 'தெற்கு தாழ்வான பகுதி',
      nameEn: 'South Lowland',
      cropTa: 'நெல் (சம்பா)',
      cropEn: 'Paddy (Samba)',
      areaTa: '0.6 ஏக்கர்',
      areaEn: '0.6 acres',
      summaryTa: 'தண்ணீர் தேங்க வாய்ப்பு அதிகம்',
      summaryEn: 'Waterlogging risk before rain',
      actionTa: 'வடிகால் வாய்க்காலை உடனே திறந்து விடவும். கரையில் உள்ள அடைப்புகளை அகற்றி தண்ணீர் வெளியேற வழி செய்யவும்.',
      actionEn: 'Open the drainage outlet now and clear any blocked bund channel so rainwater can drain out.',
      updatedTa: 'மாதிரி குறிப்பு · இன்று காலை',
      updatedEn: 'Sample note · This morning'
    },
    {
      id: 'zone-b',
      code: 'B',
      status: 'watch', // yellow -> watch
      nameTa: 'கிழக்கு வாய்க்கால் ஓரம்',
      nameEn: 'East Canal Edge',
      cropTa: 'கடலை',
      cropEn: 'Groundnut',
      areaTa: '0.5 ஏக்கர்',
      areaEn: '0.5 acres',
      summaryTa: 'சில இலைகளில் மஞ்சள் நிறம்',
      summaryEn: 'Slight yellowing on edge leaves',
      actionTa: 'மழை நின்ற பிறகு இலை அடிப்பகுதியைப் பாருங்கள். 3 நாட்களில் அதிகமானால் வேளாண்மை அலுவலரிடம் காட்டுங்கள்.',
      actionEn: 'Check under the leaves after rain stops. If yellowing spreads in 3 days, show a sample to your agriculture officer.',
      updatedTa: 'மாதிரி குறிப்பு · நேற்று',
      updatedEn: 'Sample note · Yesterday'
    },
    {
      id: 'zone-a',
      code: 'A',
      status: 'healthy', // green -> healthy
      nameTa: 'வடக்கு நெல் வயல்',
      nameEn: 'North Paddy Plot',
      cropTa: 'நெல் (குறுவை)',
      cropEn: 'Paddy (Kuruvai)',
      areaTa: '0.9 ஏக்கர்',
      areaEn: '0.9 acres',
      summaryTa: 'பயிர் வளர்ச்சி சீராக உள்ளது',
      summaryEn: 'Even crop growth',
      actionTa: 'இன்று தண்ணீர் பாய்ச்ச வேண்டாம். மழைக்குப் பிறகு வழக்கமான கண்காணிப்பு போதும்.',
      actionEn: 'Do not water today. Continue normal checking after the rain passes.',
      updatedTa: 'மாதிரி குறிப்பு · இன்று காலை',
      updatedEn: 'Sample note · This morning'
    },
    {
      id: 'zone-d',
      code: 'D',
      status: 'healthy', // green -> healthy
      nameTa: 'மேற்கு வரப்பு காய்கறி',
      nameEn: 'West Bund Vegetables',
      cropTa: 'தக்காளி & மிளகாய்',
      cropEn: 'Tomato & Chilli',
      areaTa: '0.5 ஏக்கர்',
      areaEn: '0.5 acres',
      summaryTa: 'நல்ல நிலை, காற்றுக்கு பாதுகாப்பு தேவை',
      summaryEn: 'Healthy; watch wind support',
      actionTa: 'உயரமான செடிகளின் குச்சு கட்டலை மட்டும் சரிபார்க்கவும். இன்று உரம் போட வேண்டாம்.',
      actionEn: 'Check bamboo stakes supporting taller plants. Skip fertilizer today.',
      updatedTa: 'மாதிரி குறிப்பு · நேற்று',
      updatedEn: 'Sample note · Yesterday'
    }
  ],

  sampleLeafCards: [
    {
      id: 'leaf-spot',
      labelTa: 'பழுப்புப் புள்ளி (மாதிரி)',
      labelEn: 'Brown spot (Sample)',
      svgType: 'spot',
      resultTitleTa: 'மாதிரி நிலை: பழுப்புப் புள்ளி அறிகுறி (நெல்)',
      resultTitleEn: 'Sample condition: Possible brown leaf spot (Paddy)',
      severityTa: 'மாதிரி கவனம்: நடுத்தர நிலை',
      severityEn: 'Sample attention: Medium',
      explainTa: 'இது மாதிரி விளக்கம் மட்டுமே. உண்மையான புகைப்படம் ஆய்வு செய்யப்படவில்லை. இலைகளில் சிறிய பழுப்புப் புள்ளிகள் இருந்தால் ஈரப்பதம் அதிகமாக இருப்பதும் ஊட்டச்சத்துக் குறைவும் காரணமாக இருக்கலாம்.',
      explainEn: 'This is a sample explanation only — your image was not analyzed. Small brown spots on leaves can relate to high moisture or nutrient imbalance.',
      stepsTa: [
        'வயலில் தேங்கிய தண்ணீரை வடிகால் மூலம் வெளியேற்றவும்.',
        'பாதிக்கப்பட்ட சில இலைகளைச் சேகரித்து அருகிலுள்ள வேளாண்மை அலுவலரிடம் காட்டவும்.',
        'ஆலோசனையின்றி மருந்து அளவை அதிகப்படுத்த வேண்டாம்.'
      ],
      stepsEn: [
        'Drain standing water from the plot.',
        'Carry a few affected leaves to your local agriculture officer for confirmation.',
        'Do not apply extra chemical spray without advice.'
      ]
    },
    {
      id: 'leaf-yellow',
      labelTa: 'மஞ்சள் இலை (மாதிரி)',
      labelEn: 'Yellowing leaf (Sample)',
      svgType: 'yellow',
      resultTitleTa: 'மாதிரி நிலை: இலை மஞ்சள் மாற்றம் (பொது)',
      resultTitleEn: 'Sample condition: General leaf yellowing',
      severityTa: 'மாதிரி கவனம்: கண்காணிக்கவும்',
      severityEn: 'Sample attention: Watch',
      explainTa: 'இது மாதிரி விளக்கம் மட்டுமே. அதிக மழை, வேர் பகுதியில் நீர் தேக்கம் அல்லது தழைச்சத்து குறைவால் இலை மஞ்சளாக மாறலாம்.',
      explainEn: 'This is a sample explanation only. Waterlogging after rain or low nutrients can cause leaves to turn yellow.',
      stepsTa: [
        'வேர் பகுதியில் நீர் தேங்காமல் இருப்பதை உறுதி செய்யுங்கள்.',
        'மழை நின்ற 2 நாட்கள் கழித்து மீண்டும் இலை நிறத்தைப் பாருங்கள்.',
        'தொடர்ந்தால் வேளாண்மை அலுவலர் பரிந்துரைப்படி மண் பரிசோதனை செய்யவும்.'
      ],
      stepsEn: [
        'Check that water is not pooling around the roots.',
        'Recheck leaf color 2 days after the rain stops.',
        'If yellowing continues, ask your agriculture officer about a soil check.'
      ]
    },
    {
      id: 'leaf-healthy',
      labelTa: 'ஆரோக்கியமான இலை (மாதிரி)',
      labelEn: 'Healthy leaf (Sample)',
      svgType: 'healthy',
      resultTitleTa: 'மாதிரி நிலை: ஆரோக்கியமான இலை',
      resultTitleEn: 'Sample condition: Healthy-looking leaf',
      severityTa: 'மாதிரி கவனம்: நலம்',
      severityEn: 'Sample attention: Low / Healthy',
      explainTa: 'இது மாதிரி விளக்கம் மட்டுமே. சீரான பச்சை நிறமும் புள்ளிகள் இல்லாத இலையும் நல்ல வளர்ச்சியைக் குறிக்கின்றன.',
      explainEn: 'This is a sample explanation only. Even green color without spots suggests steady growth.',
      stepsTa: [
        'வழக்கமான வாரத்திற்கு ஒருமுறை வயல் சுற்றிப் பார்த்தலைத் தொடரவும்.',
        'மழை நாட்களில் வடிகால் பாதையைத் திறந்து வையுங்கள்.',
        'சந்தேகம் இருந்தால் வேளாண்மை அலுவலரை அணுகவும்.'
      ],
      stepsEn: [
        'Continue simple weekly field walks.',
        'Keep drainage paths open during heavy rain.',
        'Check with your agriculture officer if anything changes.'
      ]
    }
  ],

  soilCrops: [
    { id: 'paddy', nameTa: 'நெல்', nameEn: 'Paddy' },
    { id: 'groundnut', nameTa: 'கடலை', nameEn: 'Groundnut' },
    { id: 'tomato', nameTa: 'தக்காளி', nameEn: 'Tomato' },
    { id: 'banana', nameTa: 'வாழை', nameEn: 'Banana' }
  ],

  soilConditions: [
    { id: 'wet', nameTa: 'மிகவும் ஈரம் / நீர் தேக்கம்', nameEn: 'Very wet / waterlogged' },
    { id: 'moist', nameTa: 'சீரான ஈரம்', nameEn: 'Balanced moisture' },
    { id: 'dry', nameTa: 'வறண்ட மண் / விரிசல்', nameEn: 'Dry / cracked soil' }
  ],

  soilGuidance: {
    wet: {
      default: {
        adviceTa: [
          'இன்று தண்ணீர் பாய்ச்சுவதை நிறுத்தவும்.',
          'வயல் வடிகால் வாய்க்கால்களைத் திறந்து அதிக நீரை மெதுவாக வெளியேற்றவும்.',
          'தண்ணீர் வடியும் வரை உரம் போடுவதைத் தள்ளி வைக்கவும்.'
        ],
        avoidTa: [
          'நடவு/ஈர மண்ணில் கனமான இயந்திரம் ஓட்டுவதைத் தவிர்க்கவும்.',
          'மழைக்கு முன் பூச்சிக்கொல்லி தெளிக்க வேண்டாம்.'
        ],
        adviceEn: [
          'Pause watering today.',
          'Open drainage channels so excess water exits slowly.',
          'Delay fertilizer until standing water recedes.'
        ],
        avoidEn: [
          'Avoid driving heavy equipment on soaked soil.',
          'Do not spray pesticides right before heavy rain.'
        ]
      }
    },
    moist: {
      default: {
        adviceTa: [
          'இன்றைய வானிலை மழை வாய்ப்பு அதிகம் இருந்தால் தண்ணீர் விடத் தேவையில்லை.',
          'ஈரப்பதத்தைத் தக்க வைக்க வாய்ப்பிருந்தால் வரப்பில் மூடாக்கு (mulch) போடலாம்.',
          'இரண்டு நாட்களுக்கு ஒருமுறை மண்ணை 3 அங்குலம் ஆழத்தில் தொட்டுச் சரிபார்க்கவும்.'
        ],
        avoidTa: [
          'தேவையின்றி அதிக நீர் பாய்ச்சுவதைத் தவிர்க்கவும்.',
          'மண் பரிசோதனையின்றி அளவுக்கு அதிக உரம் போட வேண்டாம்.'
        ],
        adviceEn: [
          'If rain is expected, no extra watering is needed today.',
          'Consider organic mulch around vegetable rows to hold moisture.',
          'Check soil moisture 3 inches deep every 2 days.'
        ],
        avoidEn: [
          'Avoid over-watering when soil already feels cool and damp.',
          'Do not apply heavy fertilizer without a soil test recommendation.'
        ]
      }
    },
    dry: {
      default: {
        adviceTa: [
          'மழை இல்லாவிட்டால் காலை அல்லது மாலை வேளையில் லேசாகத் தண்ணீர் பாய்ச்சவும்.',
          'தக்காளி, வாழை போன்ற பயிர்களுக்குச் செடி அடியில் உலர் இலை/வைக்கோல் மூடாக்கு உதவும்.',
          'தொடர் வறட்சியாக இருந்தால் வேளாண்மை அலுவலரிடம் நீர் மேலாண்மை ஆலோசனை பெறுங்கள்.'
        ],
        avoidTa: [
          'உச்சி வெயிலில் தண்ணீர் பாய்ச்சுவதைத் தவிர்க்கவும் (ஆவியாகும் இழப்பு அதிகம்).',
          'வறண்ட மண்ணில் நேரடியாக உரம் இட்டு விட வேண்டாம்.'
        ],
        adviceEn: [
          'If no rain is forecast, irrigate lightly in early morning or evening.',
          'Add dry leaf/straw mulch around crops like tomato and banana to retain moisture.',
          'Consult your agriculture officer if dryness persists.'
        ],
        avoidEn: [
          'Avoid watering at peak midday heat (high evaporation loss).',
          'Do not apply fertilizer directly onto dry soil.'
        ]
      }
    }
  },

  soilCropNote: {
    paddy: {
      ta: 'நெல் குறிப்பு: தண்டு வளர்ச்சி நிலையில் லேசான ஈரம் போதும்; கதிர் வரும் முன் நீர் தேக்கத்தைத் தவிர்த்து அலுவலர் வழிகாட்டுதலைப் பின்பற்றவும்.',
      en: 'Paddy note: Thin standing film or moist soil is often enough during vegetative stage; confirm exact schedule with your agriculture officer.'
    },
    groundnut: {
      ta: 'கடலை குறிப்பு: நீர் தேங்கினால் வேர் அழுகல் வாய்ப்பு உள்ளது; நல்ல வடிகால் மிகவும் அவசியம்.',
      en: 'Groundnut note: Good drainage matters because standing water can stress roots.'
    },
    tomato: {
      ta: 'தக்காளி குறிப்பு: செடியின் வேரில் நேரடியாகச் சமமாக நீர் கொடுப்பது நல்லது; இலைகள் நனையாமல் பார்த்துக்கொள்ளுங்கள்.',
      en: 'Tomato note: Even watering at the root zone helps; try not to soak the leaves late in the evening.'
    },
    banana: {
      ta: 'வாழை குறிப்பு: காற்று மற்றும் கனமழையின் போது தாங்கு குச்சிகளைச் சரிபார்க்கவும்; வடிகால் முக்கியம்.',
      en: 'Banana note: Check propping poles during rain/wind and keep side drainage clear.'
    }
  },

  marketPrices: [
    {
      id: 'mp-1',
      cropTa: 'நெல் (சம்பா)',
      cropEn: 'Paddy (Samba)',
      marketTa: 'தஞ்சாவூர் (மாதிரி)',
      marketEn: 'Thanjavur (Sample)',
      price: '₹2,180',
      unitTa: 'குவிண்டால் (100 கி)',
      unitEn: 'per quintal (100 kg)',
      trend: 'up',
      changeTa: '+₹40',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    },
    {
      id: 'mp-2',
      cropTa: 'தக்காளி',
      cropEn: 'Tomato',
      marketTa: 'திருச்சி (மாதிரி)',
      marketEn: 'Trichy (Sample)',
      price: '₹28',
      unitTa: 'கிலோ',
      unitEn: 'per kg',
      trend: 'down',
      changeTa: '-₹3',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    },
    {
      id: 'mp-3',
      cropTa: 'கடலை (நிலக்கடலை)',
      cropEn: 'Groundnut',
      marketTa: 'கும்பகோணம் (மாதிரி)',
      marketEn: 'Kumbakonam (Sample)',
      price: '₹6,050',
      unitTa: 'குவிண்டால் (100 கி)',
      unitEn: 'per quintal (100 kg)',
      trend: 'flat',
      changeTa: '₹0',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    },
    {
      id: 'mp-4',
      cropTa: 'பச்சை மிளகாய்',
      cropEn: 'Green Chilli',
      marketTa: 'தஞ்சாவூர் (மாதிரி)',
      marketEn: 'Thanjavur (Sample)',
      price: '₹42',
      unitTa: 'கிலோ',
      unitEn: 'per kg',
      trend: 'up',
      changeTa: '+₹5',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    },
    {
      id: 'mp-5',
      cropTa: 'வாழை (பூவன்)',
      cropEn: 'Banana (Poovan)',
      marketTa: 'திருச்சி (மாதிரி)',
      marketEn: 'Trichy (Sample)',
      price: '₹260',
      unitTa: 'தார் (மாதிரி)',
      unitEn: 'per bunch (Sample)',
      trend: 'flat',
      changeTa: '₹0',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    },
    {
      id: 'mp-6',
      cropTa: 'உளுந்து',
      cropEn: 'Black Gram (Urad)',
      marketTa: 'கும்பகோணம் (மாதிரி)',
      marketEn: 'Kumbakonam (Sample)',
      price: '₹7,120',
      unitTa: 'குவிண்டால் (100 கி)',
      unitEn: 'per quintal (100 kg)',
      trend: 'up',
      changeTa: '+₹90',
      noteTa: 'மாதிரி விலை · நேரடி அல்ல'
    }
  ]
};
