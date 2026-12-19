/* ==========================================================================
   TRANSLATIONS MODULE — English (en), Urdu (ur - RTL), Telugu (te)
   Nikah Ceremony Only — Pure Vanilla JS (ES6+)
   ========================================================================== */

window.WeddingTranslations = (function () {
  'use strict';

  const DICTIONARY = {
    en: {
      dir: 'ltr',
      locale: 'en-IN',
      curtainSubtitle: 'THE MOHAMMAD FAMILY · VISAKHAPATNAM',
      ribbonHint: 'Pull down the seal or tap to open',
      curtainDates: 'Sunday, 17 January 2027 · Simhachalam',
      openDirectly: 'Open Invitation',

      navBlessing: 'Blessing',
      navCountdown: 'Countdown',
      navEvents: 'Nikah',
      navVenue: 'Venue',
      navDuas: 'Duas',

      bismillahMeaning: 'In the name of Allah, the Most Gracious, the Most Merciful',
      hostKicker: 'With the Blessings of Almighty Allah',
      heroLead: 'The <strong>MOHAMMAD Family</strong> of Visakhapatnam cordially invites you and your family to grace the auspicious Nikah ceremony of',
      brideLabel: 'Bride',
      groomLabel: 'Groom',
      brideParentsSubtle: 'Daughter of Mohammad Ali Pasha & Haseena Sultana',
      groomParentsSubtle: 'Son of Mr. Saleha (Aabid) & Mrs. Safia Khanam',
      heroDates: 'Sunday, 17 January 2027 · 11:00 AM IST',
      heroVenueShort: 'Simhachalam, Visakhapatnam',
      ctaEvents: 'Nikah Details',
      ctaKeepsake: 'Save Keepsake Card',
      scrollLabel: 'Scroll',

      blessingEyebrow: 'Sacred Blessing',
      verseTranslation: '“And of His signs is that He created for you from yourselves mates that you may find tranquillity in them; and He placed between you affection and mercy.”',
      verseRef: '— Surah Ar-Rum (30:21)',
      welcomeNote: 'Your presence and sincere duas will be our greatest gift and blessing as two hearts begin a sacred journey together, surrounded by love, faith, and gratitude.',
      welcomeSignature: 'With Warm Regards — The MOHAMMAD Family, Visakhapatnam',

      countdownEyebrow: 'Counting Every Moment',
      countdownTitle: 'Until the Nikah Ceremony',
      unitDays: 'Days',
      unitHours: 'Hours',
      unitMinutes: 'Minutes',
      unitSeconds: 'Seconds',
      saveAllCalendar: 'Add Nikah to Calendar',

      eventsEyebrow: 'The Sacred Ceremony',
      eventsTitle: 'Nikah Ceremony Details',
      eventsLead: 'We warmly invite you and your family to join us for the auspicious Nikah ceremony at Maruthi Inn Function Hall, Simhachalam.',
      themeLabel: 'Theme & Palette',
      venueNameInline: 'Maruthi Inn Function Hall, Simhachalam',
      addCalendar: 'Add to Calendar',

      nikahFeatured: 'Auspicious Union',
      nikahTag: 'The Sacred Covenant',
      nikahTitle: 'Nikah Ceremony',
      nikahDate: 'Sunday, 17 January 2027',
      nikahTime: '11:00 AM IST onwards',
      nikahTheme: 'Rich maroon, warm ivory, champagne gold & Islamic geometric patterns.',

      familyEyebrow: 'With Love & Warmth',
      familyHostHeading: 'MOHAMMAD Family',
      familyHostCity: 'Visakhapatnam',
      familyHostSub: 'Solicit your gracious presence and blessings on this joyous occasion.',
      brideFamilyLabel: 'Bride’s Family',
      fatherLabel: 'Father',
      motherLabel: 'Mother',
      brotherLabel: 'Brother',

      venueEyebrow: 'Where We Celebrate',
      venueTitle: 'The Nikah Venue',
      venueAllEvents: 'Nikah Ceremony Hosted At',
      nikahShort: 'Nikah Ceremony',
      openMaps: 'Open in Google Maps',
      copyAddress: 'Copy Address',
      shareInvite: 'Share invitation',
      loadMap: 'View Interactive Map',

      keepsakeEyebrow: 'Digital Keepsake & Sharing',
      keepsakeTitle: 'Save or Share the Invitation Card',
      keepsakeDesc: 'Keep a timeless reminder of the Nikah ceremony. Save the vertical Instagram Story card to upload yourself, download a keepsake PNG, or print a clean PDF directly from your browser.',
      downloadPng: 'Download Card (PNG)',
      saveStoryCard: 'Save Instagram Story Card',
      shareWhatsApp: 'Share on WhatsApp',
      storyUploadNote: 'Tip: The 1080 × 1920 Story card leaves space at the top and bottom so you can upload it directly to Instagram Stories and place your own link sticker to iamkaif.in.',
      printPdf: 'Print / Save as PDF',

      duasEyebrow: 'Heartfelt Wishes',
      duasTitle: 'Duas & Blessings',
      duasLead: 'Leave a prayer or warm wish for the bride and groom as they step into this blessed chapter.',
      duaFormTitle: 'Send Your Dua',
      guestNameLabel: 'Your Name',
      guestMsgLabel: 'Your Blessing or Dua',
      submitDua: 'Offer Blessing',
      duaStorageNote: 'Blessings are saved privately in your browser for this keepsake view.',

      footerDua: '“May Allah bless you both, shower His blessings upon you, and unite you together in goodness.”',
      footerHost: 'Hosted with Love by the MOHAMMAD Family · Visakhapatnam',
      replayOpening: 'Replay Opening Ribbon',
      backToTop: 'Back to Top',

      toastAddressCopied: 'Venue address copied to clipboard',
      toastLinkCopied: 'Public invitation link copied (iamkaif.in)',
      toastCardSaved: 'Keepsake PNG card downloaded',
      toastStorySaved: 'Instagram Story card download started',
      toastCalendarSaved: 'Nikah calendar invite (.ics) downloaded',
      toastDuaAdded: 'JazakAllah Khair — your blessing has been added',
      musicPlay: 'Play Music',
      musicPause: 'Pause Music',
      toastAudioUnavailable: 'Audio file could not be loaded: assets/audio/Jashne Bahara Hai Instrumental.mp3',
      countdownStarted: 'Alhamdulillah — the blessed Nikah ceremony has begun!',
      countdownPassed: 'May Allah continue to bless the couple forever. Ameen.'
    },

    ur: {
      dir: 'rtl',
      locale: 'ur-PK',
      curtainSubtitle: 'محمد خاندان · وشاکھاپٹنم',
      ribbonHint: 'مہر نیچے کھینچیں یا کھولنے کے لیے کلک کریں',
      curtainDates: 'اتوار، 17 جنوری 2027 · سمہاچلم',
      openDirectly: 'دعوت نامہ کھولیں',

      navBlessing: 'برکت',
      navCountdown: 'الٹی گنتی',
      navEvents: 'نکاح',
      navVenue: 'مقام',
      navDuas: 'دعائیں',

      bismillahMeaning: 'اللہ کے نام سے جو بڑا مہربان اور نہایت رحم والا ہے',
      hostKicker: 'اللہ تعالیٰ کے فضل و کرم سے',
      heroLead: '<strong>محمد خاندان</strong>، وشاکھاپٹنم، آپ کو اور آپ کے اہلِ خانہ کو اس بابرکت تقریبِ نکاح میں شرکت کی پُر خلوص دعوت دیتا ہے',
      brideLabel: 'دلہن',
      groomLabel: 'دولہا',
      brideParentsSubtle: 'دخترِ محمد علی پاشاہ و حسینہ سلطانہ',
      groomParentsSubtle: 'فرزندِ جناب صالحہ (عابد) و محترمہ صفیہ خانم',
      heroDates: 'اتوار، 17 جنوری 2027 · صبح 11:00 بجے',
      heroVenueShort: 'سمہاچلم، وشاکھاپٹنم',
      ctaEvents: 'تفصیلاتِ نکاح',
      ctaKeepsake: 'یادگاری کارڈ محفوظ کریں',
      scrollLabel: 'نیچے جائیں',

      blessingEyebrow: 'قرآنی بشارت',
      verseTranslation: '”اور اس کی نشانیوں میں سے یہ ہے کہ اس نے تمہارے لیے تمہاری ہی جنس سے جوڑے پیدا کیے تاکہ تم ان سے سکون حاصل کرو اور تمہارے درمیان محبت اور رحمت پیدا کی۔“',
      verseRef: '— سورۃ الروم (30:21)',
      welcomeNote: 'آپ کی تشریف آوری اور مخلصانہ دعائیں ہمارے لیے سب سے بڑا تحفہ اور باعثِ برکت ہوں گی، جب دو دل محبت، ایمان اور شکر گزاری کے ساتھ ایک بابرکت سفر کا آغاز کریں گے۔',
      welcomeSignature: 'خیر اندیش — محمد خاندان، وشاکھاپٹنم',

      countdownEyebrow: 'ہر لمحہ شمار میں',
      countdownTitle: 'تقریبِ نکاح تک',
      unitDays: 'دن',
      unitHours: 'گھنٹے',
      unitMinutes: 'منٹ',
      unitSeconds: 'سیکنڈ',
      saveAllCalendar: 'نکاح کیلنڈر میں محفوظ کریں',

      eventsEyebrow: 'بابرکت تقریب',
      eventsTitle: 'تفصیلاتِ تقریبِ نکاح',
      eventsLead: 'آپ تمام احباب کو ماروتی اِن فنکشن ہال، سمہاچلم میں اس مبارک تقریبِ نکاح میں شرکت کی دعوت دی جاتی ہے۔',
      themeLabel: 'رنگ اور سجاوٹ',
      venueNameInline: 'ماروتی اِن فنکشن ہال، سمہاچلم',
      addCalendar: 'کیلنڈر میں شامل کریں',

      nikahFeatured: 'مبارک بندھن',
      nikahTag: 'مقدس عہد و پیماں',
      nikahTitle: 'تقریبِ نکاح',
      nikahDate: 'اتوار، 17 جنوری 2027',
      nikahTime: 'صبح 11:00 بجے سے',
      nikahTheme: 'گہرا میرون، گرم آئیوری، شیمپین گولڈ اور اسلامی جیومیٹرک نقوش۔',

      familyEyebrow: 'محبت و خلوص کے ساتھ',
      familyHostHeading: 'محمد خاندان',
      familyHostCity: 'وشاکھاپٹنم',
      familyHostSub: 'اس پُر مسرت موقع پر آپ کی تشریف آوری اور دعاؤں کے طالب ہیں۔',
      brideFamilyLabel: 'دلہن کا خاندان',
      fatherLabel: 'والد',
      motherLabel: 'والدہ',
      brotherLabel: 'بھائی',

      venueEyebrow: 'مقامِ تقریب',
      venueTitle: 'نکاح کا مقام',
      venueAllEvents: 'تقریبِ نکاح کا مقام',
      nikahShort: 'تقریبِ نکاح',
      openMaps: 'گوگل میپس پر دیکھیں',
      copyAddress: 'پتہ کاپی کریں',
      shareInvite: 'دعوت نامہ شیئر کریں',
      loadMap: 'نقشہ لوڈ کریں',

      keepsakeEyebrow: 'ڈیجیٹل یادگار',
      keepsakeTitle: 'دعوت نامہ محفوظ یا شیئر کریں',
      keepsakeDesc: 'اس بابرکت نکاح کی خوبصورت یادگار محفوظ کریں۔ انسٹاگرام اسٹوری کارڈ ڈاؤن لوڈ کریں، یادگاری PNG محفوظ کریں، یا پی ڈی ایف پرنٹ کریں۔',
      downloadPng: 'کارڈ ڈاؤن لوڈ (PNG)',
      saveStoryCard: 'انسٹاگرام اسٹوری کارڈ محفوظ کریں',
      shareWhatsApp: 'واٹس ایپ پر شیئر کریں',
      storyUploadNote: '1080 × 1920 اسٹوری کارڈ میں اوپر اور نیچے جگہ رکھی گئی ہے تاکہ آپ اسے خود انسٹاگرام اسٹوری پر اپ لوڈ کر کے iamkaif.in کا لنک اسٹیکر لگا سکیں۔',
      printPdf: 'پرنٹ / پی ڈی ایف محفوظ کریں',

      duasEyebrow: 'نیک تمنائیں',
      duasTitle: 'دعائیں اور مبارکباد',
      duasLead: 'دلہن اور دولہا کے نئے بابرکت سفر کے لیے اپنی دعا یا نیک تمنا تحریر فرمائیں۔',
      duaFormTitle: 'اپنی دعا لکھیں',
      guestNameLabel: 'آپ کا نام',
      guestMsgLabel: 'آپ کی دعا یا پیغام',
      submitDua: 'دعا شامل کریں',
      duaStorageNote: 'دعائیں آپ کے براؤزر میں نجی طور پر محفوظ کی جاتی ہیں۔',

      footerDua: '”اللہ تم دونوں کو برکت عطا فرمائے، تم پر اپنی رحمتیں نازل کرے اور تم دونوں کو خیر میں یکجا رکھے۔“',
      footerHost: 'محمد خاندان، وشاکھاپٹنم کی جانب سے پُر خلوص دعوت',
      replayOpening: 'ربن دوبارہ کھولیں',
      backToTop: 'اوپر جائیں',

      toastAddressCopied: 'پتہ کاپی ہو گیا',
      toastLinkCopied: 'عوامی دعوت نامے کا لنک کاپی ہو گیا',
      toastCardSaved: 'یادگاری کارڈ ڈاؤن لوڈ ہو گیا',
      toastStorySaved: 'انسٹاگرام اسٹوری کارڈ ڈاؤن لوڈ ہو رہا ہے',
      toastCalendarSaved: 'نکاح کی کیلنڈر دعوت محفوظ ہو گئی',
      toastDuaAdded: 'جزاک اللہ خیر — آپ کی دعا شامل کر دی گئی',
      musicPlay: 'موسیقی چلائیں',
      musicPause: 'موسیقی روکیں',
      toastAudioUnavailable: 'آڈیو فائل لوڈ نہیں ہو سکی: assets/audio/Jashne Bahara Hai Instrumental.mp3',
      countdownStarted: 'الحمد للہ — یہ بابرکت تقریبِ نکاح شروع ہو چکی ہے!',
      countdownPassed: 'اللہ تعالیٰ اس جوڑے کو ہمیشہ خوش و آباد رکھے۔ آمین۔'
    },

    te: {
      dir: 'ltr',
      locale: 'te-IN',
      curtainSubtitle: 'మొహమ్మద్ కుటుంబం · విశాఖపట్నం',
      ribbonHint: 'రిబ్బన్‌ను క్రిందికి లాగండి లేదా నొక్కి తెరవండి',
      curtainDates: 'ఆదివారం, 17 జనవరి 2027 · సింహాచలం',
      openDirectly: 'ఆహ్వానం తెరవండి',

      navBlessing: 'ఆశీర్వాదం',
      navCountdown: 'కౌంట్‌డౌన్',
      navEvents: 'నికాహ్',
      navVenue: 'వేదిక',
      navDuas: 'ప్రార్థనలు',

      bismillahMeaning: 'పరమ కరుణామయుడు, అపార దయాశీలుడైన అల్లాహ్ నామంతో',
      hostKicker: 'సర్వశక్తిమంతుడైన అల్లాహ్ ఆశీస్సులతో',
      heroLead: 'విశాఖపట్నంకు చెందిన <strong>మొహమ్మద్ కుటుంబం</strong>, ఈ శుభ నికాహ్ వేడుకలో పాల్గొని ఆశీర్వదించవలసిందిగా మిమ్మల్ని మరియు మీ కుటుంబాన్ని ఆత్మీయంగా ఆహ్వానిస్తోంది',
      brideLabel: 'వధువు',
      groomLabel: 'వరుడు',
      brideParentsSubtle: 'మొహమ్మద్ అలీ పాషా & హసీనా సుల్తానా గార్ల కుమార్తె',
      groomParentsSubtle: 'మిస్టర్ సాలెహా (ఆబిద్) & శ్రీమతి సఫియా ఖానమ్ గార్ల కుమారుడు',
      heroDates: 'ఆదివారం, 17 జనవరి 2027 · ఉదయం 11:00 IST',
      heroVenueShort: 'సింహాచలం, విశాఖపట్నం',
      ctaEvents: 'నికాహ్ వివరాలు',
      ctaKeepsake: 'ఆహ్వాన కార్డ్ సేవ్ చేయండి',
      scrollLabel: 'క్రిందికి',

      blessingEyebrow: 'పవిత్ర సందేశం',
      verseTranslation: '“మీరు ప్రశాంతత పొందేలా మీ నుండే మీకు జీవిత భాగస్వాములను సృష్టించి, మీ మధ్య ప్రేమను మరియు దయను ఉంచడం ఆయన సూచనలలో ఒకటి.”',
      verseRef: '— సూరా అర్-రూమ్ (30:21)',
      welcomeNote: 'ప్రేమ, విశ్వాసం మరియు కృతజ్ఞతలతో ఒక పవిత్ర ప్రయాణాన్ని ప్రారంభిస్తున్న ఈ జంటకు మీ రాక మరియు హృదయపూర్వక దుఆలు మాకు అత్యంత విలువైన ఆశీర్వాదాలు.',
      welcomeSignature: 'ఆత్మీయ శుభాకాంక్షలతో — మొహమ్మద్ కుటుంబం, విశాఖపట్నం',

      countdownEyebrow: 'ప్రతి క్షణం ఎదురుచూపు',
      countdownTitle: 'నికాహ్ వేడుక ప్రారంభం వరకు',
      unitDays: 'రోజులు',
      unitHours: 'గంటలు',
      unitMinutes: 'నిమిషాలు',
      unitSeconds: 'సెకన్లు',
      saveAllCalendar: 'నికాహ్‌ను క్యాలెండర్‌లో చేర్చండి',

      eventsEyebrow: 'పవిత్ర వేడుక',
      eventsTitle: 'నికాహ్ వేడుక వివరాలు',
      eventsLead: 'సింహాచలంలోని మారుతి ఇన్ ఫంక్షన్ హాల్‌లో జరిగే శుభ నికాహ్ వేడుకలో మీరంతా పాల్గొనాలని మనస్పూర్తిగా కోరుకుంటున్నాము.',
      themeLabel: 'థీమ్ & అలంకరణ',
      venueNameInline: 'మారుతి ఇన్ ఫంక్షన్ హాల్, సింహాచలం',
      addCalendar: 'క్యాలెండర్‌లో జోడించండి',

      nikahFeatured: 'శుభ కలయిక',
      nikahTag: 'పవిత్ర బంధం',
      nikahTitle: 'నికాహ్ వేడుక',
      nikahDate: 'ఆదివారం, 17 జనవరి 2027',
      nikahTime: 'ఉదయం 11:00 IST నుండి',
      nikahTheme: 'రిచ్ మెరూన్, వెచ్చని ఐవరీ, షాంపైన్ గోల్డ్ మరియు ఇస్లామిక్ జ్యామితీయ నమూనాలు.',

      familyEyebrow: 'ప్రేమ మరియు ఆప్యాయతలతో',
      familyHostHeading: 'మొహమ్మద్ కుటుంబం',
      familyHostCity: 'విశాఖపట్నం',
      familyHostSub: 'ఈ శుభ సందర్భంగా మీ రాకను మరియు ఆశీస్సులను కోరుతున్నాము.',
      brideFamilyLabel: 'వధువు కుటుంబం',
      fatherLabel: 'తండ్రి',
      motherLabel: 'తల్లి',
      brotherLabel: 'సోదరుడు',

      venueEyebrow: 'వేడుక స్థలం',
      venueTitle: 'నికాహ్ వేదిక',
      venueAllEvents: 'నికాహ్ జరిగే వేదిక',
      nikahShort: 'నికాహ్ వేడుక',
      openMaps: 'గూగుల్ మ్యాప్స్‌లో తెరవండి',
      copyAddress: 'చిరునామా కాపీ చేయండి',
      shareInvite: 'ఆహ్వానాన్ని షేర్ చేయండి',
      loadMap: 'మ్యాప్ చూడండి',

      keepsakeEyebrow: 'డిజిటల్ జ్ఞాపకం',
      keepsakeTitle: 'ఆహ్వాన కార్డ్ సేవ్ లేదా షేర్ చేయండి',
      keepsakeDesc: 'ఈ శుభ నికాహ్ వేడుక యొక్క జ్ఞాపకాన్ని భద్రపరచండి. ఇన్‌స్టాగ్రామ్ స్టోరీ కార్డ్‌ను సేవ్ చేయండి, PNG డౌన్‌లోడ్ చేయండి లేదా PDF గా ప్రింట్ చేయండి.',
      downloadPng: 'కార్డ్ డౌన్‌లోడ్ (PNG)',
      saveStoryCard: 'ఇన్‌స్టాగ్రామ్ స్టోరీ కార్డ్ సేవ్ చేయండి',
      shareWhatsApp: 'వాట్సాప్‌లో షేర్ చేయండి',
      storyUploadNote: '1080 × 1920 స్టోరీ కార్డ్‌లో పైన మరియు క్రింద ఖాళీ స్థలం ఉంచబడింది, తద్వారా మీరు దానిని ఇన్‌స్టాగ్రామ్ స్టోరీస్‌లో అప్‌లోడ్ చేసి iamkaif.in లింక్ స్టిక్కర్‌ను జోడించవచ్చు.',
      printPdf: 'ప్రింట్ / PDF సేవ్',

      duasEyebrow: 'హృదయపూర్వక శుభాకాంక్షలు',
      duasTitle: 'దుఆలు & ఆశీర్వాదాలు',
      duasLead: 'నూతన జీవితంలోకి అడుగుపెడుతున్న వధూవరులకు మీ ప్రార్థనలు లేదా శుభాకాంక్షలు తెలియజేయండి.',
      duaFormTitle: 'మీ దుఆ పంపండి',
      guestNameLabel: 'మీ పేరు',
      guestMsgLabel: 'మీ ఆశీర్వాదం లేదా దుఆ',
      submitDua: 'ఆశీర్వాదం జోడించండి',
      duaStorageNote: 'ఈ శుభాకాంక్షలు మీ బ్రౌజర్‌లో ప్రైవేట్‌గా సేవ్ అవుతాయి.',

      footerDua: '“అల్లాహ్ మీ ఇద్దరినీ ఆశీర్వదించుగాక, తన కృపను కురిపించుగాక, మీ ఇద్దరినీ మంచిలో ఏకం చేయుగాక.”',
      footerHost: 'మొహమ్మద్ కుటుంబం, విశాఖపట్నం ఆత్మీయ ఆహ్వానం',
      replayOpening: 'రిబ్బన్‌ను మళ్లీ చూడండి',
      backToTop: 'పైకి వెళ్ళండి',

      toastAddressCopied: 'చిరునామా కాపీ చేయబడింది',
      toastLinkCopied: 'ఆహ్వాన లింక్ కాపీ చేయబడింది (iamkaif.in)',
      toastCardSaved: 'ఆహ్వాన కార్డ్ డౌన్‌లోడ్ అయింది',
      toastStorySaved: 'ఇన్‌స్టాగ్రామ్ స్టోరీ కార్డ్ డౌన్‌లోడ్ ప్రారంభమైంది',
      toastCalendarSaved: 'నికాహ్ క్యాలెండర్ ఆహ్వానం డౌన్‌లోడ్ అయింది',
      toastDuaAdded: 'జజాకల్లాహ్ ఖైర్ — మీ దుఆ జోడించబడింది',
      musicPlay: 'సంగీతం ప్లే',
      musicPause: 'సంగీతం ఆపు',
      toastAudioUnavailable: 'ఆడియో ఫైల్ లోడ్ కాలేదు: assets/audio/Jashne Bahara Hai Instrumental.mp3',
      countdownStarted: 'అల్హమ్దులిల్లాహ్ — ఈ శుభ నికాహ్ వేడుక ప్రారంభమైంది!',
      countdownPassed: 'అల్లాహ్ ఈ జంటను ఎల్లప్పుడూ ఆశీర్వదించుగాక. ఆమీన్.'
    }
  };

  let currentLang = 'en';

  function get(key) {
    const dict = DICTIONARY[currentLang] || DICTIONARY.en;
    return dict[key] !== undefined ? dict[key] : DICTIONARY.en[key] || key;
  }

  function getLocale() {
    return (DICTIONARY[currentLang] || DICTIONARY.en).locale;
  }

  function getLanguage() {
    return currentLang;
  }

  function applyLanguage(lang) {
    if (!DICTIONARY[lang]) lang = 'en';
    currentLang = lang;

    const dict = DICTIONARY[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = dict.dir;
    document.documentElement.setAttribute('data-lang', lang);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (key === 'heroLead') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isMatch = btn.getAttribute('data-lang-btn') === lang;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-pressed', String(isMatch));
    });

    try {
      localStorage.setItem('wedding_lang', lang);
    } catch (_) {
      /* ignore storage restrictions */
    }

    document.dispatchEvent(new CustomEvent('wedding:langchange', { detail: { lang, locale: dict.locale } }));
  }

  function init() {
    let saved = 'en';
    try {
      saved = localStorage.getItem('wedding_lang') || 'en';
    } catch (_) {
      saved = 'en';
    }

    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        applyLanguage(btn.getAttribute('data-lang-btn'));
      });
    });

    applyLanguage(saved);
  }

  return { init, applyLanguage, get, getLocale, getLanguage };
})();
