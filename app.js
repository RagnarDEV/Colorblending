(function() {
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));

// بيانات الأصباغ والفصول
const pigments = [
  { id: 'white', en: 'Titanium White', ar: 'أبيض تيتانيوم', hex: '#F4F0E5', strength: 0.48 },
  { id: 'black', en: 'Carbon Black', ar: 'أسود كربوني', hex: '#25282A', strength: 2.6 },
  { id: 'yellow', en: 'Primary Yellow', ar: 'أصفر أساسي', hex: '#F4C431', strength: 1.16 },
  { id: 'ochre', en: 'Yellow Ochre', ar: 'مغرة صفراء', hex: '#BA7B32', strength: 0.94 },
  { id: 'cobalt', en: 'Cobalt Blue', ar: 'أزرق كوبالت', hex: '#315C9B', strength: 1.2 },
  { id: 'teal', en: 'Cyan / Teal', ar: 'سماوي / تركواز', hex: '#168F92', strength: 1.1 },
  { id: 'magenta', en: 'Quinacridone Magenta', ar: 'ماجنتا', hex: '#B93369', strength: 1.18 },
  { id: 'red', en: 'Primary Red', ar: 'أحمر أساسي', hex: '#C84035', strength: 1.36 },
  { id: 'violet', en: 'Dioxazine Violet', ar: 'بنفسجي', hex: '#613B80', strength: 1.75 }
];

const seasonColors = [
  ['Spring', 'Cherry blossom', '#F2B9C6'], ['Spring', 'Fresh leaf', '#88A96B'], ['Spring', 'Buttercup', '#F5D65A'],
  ['Spring', 'Lilac mist', '#C6B5D9'], ['Spring', 'Peach bloom', '#EFA17F'], ['Spring', 'Morning sky', '#A7CCD7'],
  ['Summer', 'Sea glass', '#79B4AA'], ['Summer', 'Sun bleached', '#E8D9B6'], ['Summer', 'Pool blue', '#50A6BE'],
  ['Summer', 'Coral sand', '#E87E69'], ['Summer', 'Lemon ice', '#E8E19B'], ['Summer', 'Blue hour', '#5E7899'],
  ['Autumn', 'Burnt sienna', '#B65E3C'], ['Autumn', 'Golden harvest', '#CB9A35'], ['Autumn', 'Moss velvet', '#69764C'],
  ['Autumn', 'Rust leaf', '#A84932'], ['Autumn', 'Cinnamon bark', '#88523B'], ['Autumn', 'Dried rose', '#A56D72'],
  ['Winter', 'Glacier blue', '#B6D7E3'], ['Winter', 'Pine shadow', '#244F48'], ['Winter', 'Cranberry', '#9B2946'],
  ['Winter', 'Frost silver', '#D1D4D3'], ['Winter', 'Midnight ink', '#283653'], ['Winter', 'Snowdrop', '#F1F0E8'],
  ['Earth', 'Clay pot', '#B9684B'], ['Earth', 'Raw umber', '#75513D'], ['Earth', 'Sage field', '#8B987D'],
  ['Earth', 'Ochre stone', '#C79752'], ['Earth', 'Limestone', '#D6C9AC'], ['Earth', 'Olive grove', '#686B3F'],
  ['Ocean', 'Deep lagoon', '#176F79'], ['Ocean', 'Sea foam', '#9DCFC1'], ['Ocean', 'Kelp forest', '#31574A'],
  ['Ocean', 'Tidal pool', '#4298A4'], ['Ocean', 'Abyss', '#203C5B'], ['Ocean', 'Shell pink', '#E3B7A8'],
  ['Flora', 'Iris petal', '#8172A6'], ['Flora', 'Peony', '#D98092'], ['Flora', 'Fern', '#587954'],
  ['Flora', 'Marigold', '#E8A83E'], ['Flora', 'Poppy', '#D75343'], ['Flora', 'Bluebell', '#778DB4'],
  ['Neutrals', 'Porcelain', '#F1EEE7'], ['Neutrals', 'Warm linen', '#D8CBB8'], ['Neutrals', 'Pebble', '#AAA69D'],
  ['Neutrals', 'Graphite', '#555956'], ['Neutrals', 'Ink wash', '#34383A'], ['Neutrals', 'Mushroom', '#9C8978'],
  ['Jewel', 'Emerald', '#176B53'], ['Jewel', 'Ruby', '#A52A43'], ['Jewel', 'Sapphire', '#28528A'],
  ['Jewel', 'Amethyst', '#754B91'], ['Jewel', 'Topaz', '#D3A347'], ['Jewel', 'Garnet', '#682C3E'],
  ['Pastel', 'Rosewater', '#F0C7C8'], ['Pastel', 'Mint cream', '#C2DEC9'], ['Pastel', 'Cloud blue', '#C3D8EA'],
  ['Pastel', 'Vanilla', '#F3E8B5'], ['Pastel', 'Wisteria', '#D6C5E6'], ['Pastel', 'Apricot milk', '#F2D0B7'],
  ['Sunset', 'Last light', '#E87961'], ['Sunset', 'Apricot sky', '#F2AC73'], ['Sunset', 'Horizon pink', '#DA8292'],
  ['Sunset', 'Dusk violet', '#72628C'], ['Sunset', 'Amber glow', '#D6963F'], ['Sunset', 'Afterglow', '#BD5960'],
  ['Night', 'Starless', '#232A36'], ['Night', 'Neon moss', '#A3B748'], ['Night', 'Comet', '#91BED1'],
  ['Night', 'Orchid dusk', '#AC6E9D'], ['Night', 'Moonstone', '#AAB9B5'], ['Night', 'Lantern', '#E3B85E']
];

const translations = {
  'en': {
    brandSub: 'COLOR STUDIO', workspace: 'WORKSPACE', navLab: 'Mixing lab', moreTools: 'More tools', addPigment: 'add pigment',
    hint: 'Hint', done: 'Done', blendForScore: 'Stir the mixture to at least 80% before scoring.',
    reduce: 'Reduce by half', noHintFree: 'Hints need a target. Choose Daily or a custom color first.', navChallenge: 'Daily challenge',
    navAtlas: 'Color atlas', navPicker: 'Image picker', navAcademy: 'Color academy', navEndless: '12-season endless', endlessEyebrow: 'UNLIMITED PRACTICE · 03',
    endlessTitle: 'Open <em>practice</em>', endlessLead: 'Choose a color family, then start another local challenge.', localOnly: 'LOCAL SCORES', choosesFamily: 'CHOOSE A COLOR FAMILY',
    startEndless: 'Start a challenge', shuffleTray: 'Shuffle pigment tray', friendLimit: 'Live matches require a backend; this version keeps scores on this device.',
    uniformity: 'Blend uniformity', autoStir: 'Auto-stir', streak: 'creative day streak', data: 'Export backup', importData: 'Import backup', eyebrow: 'EXPERIMENTAL SPACE · 01',
    titleLab: 'Mixing <em>studio</em>', leadLab: 'Drop by drop, create the color you imagine.', localLive: 'LOCAL · OFFLINE READY', surprise: 'Surprise me', canvasLabel: 'MIXING SURFACE', canvasTitle: 'Porcelain palette',
    undo: 'Undo', clear: 'Clear', currentMix: 'CURRENT RESULT', measure: 'Drop size', mixNow: 'Mix by hand', autoMatch: 'Auto match', pigments: 'PIGMENTS', palette: 'Palette', capacity: 'Capacity',
    modelNote: 'A visual approximation inspired by Kubelka–Munk, not a laboratory measurement.', recipe: 'RECIPE', recipeTitle: 'What did you add?', save: 'Save', emptyRecipe: 'Add a pigment to begin.',
    saved: 'YOUR COLLECTION', favorites: 'Saved mixtures', emptyFavorites: 'Save a mixture to see it here.', footnote: 'Digital pigments; results are estimates and differ from real paint.',
    challengeEyebrow: 'DAILY CHALLENGE · 02', challengeTitle: 'Keep your eye on the <em>color</em>', challengeLead: 'Recreate the target color with as few drops as possible.',
    targetColor: 'TARGET COLOR', customHex: 'Custom color', checkMatch: 'Score my mix', matchQuality: 'MATCH QUALITY', mixToBegin: 'Mix pigments, then check how close you are.',
    target: 'Target', yourMix: 'Your mix', studioInsight: 'STUDIO NOTE', adviceDefault: 'Start with the pigment closest to your target, then adjust in small amounts.',
    newChallenge: 'New challenge', dailyRun: 'TODAY’S SET', threeColors: 'Three colors, one experiment at a time.', atlasEyebrow: 'VISUAL INDEX · 03',
    atlasTitle: 'Color <em>atlas</em>', atlasLead: 'Search, compare, and open any color in the studio.', searchColors: 'Search by name or HEX…', allSeasons: 'All seasons & categories',
    imageEyebrow: 'COLOR SAMPLER · 04', imageTitle: 'Pick a color from your <em>image</em>', imageLead: 'All processing stays on your device. Images are never uploaded.', privateLocal: 'PRIVATE & LOCAL',
    dropImage: 'Drop an image or choose a file', imageFormats: 'JPG, PNG or WebP · processed on device', chooseImage: 'Choose image', imageEmpty: 'Your image will appear here after selection.',
    pickedColor: 'PICKED COLOR', useAsTarget: 'Use as target', imagePalette: 'Prominent image colors', academyEyebrow: 'LEARN BY DOING · 05',
    academyTitle: 'Color <em>academy</em>', academyLead: 'Short ideas and small experiments that change the way you see.', basics: 'THE BASICS', lessonPrimary: 'Primary and secondary colors', lessonPrimaryBody: 'In subtractive pigment mixing, each pigment absorbs some wavelengths. Yellow and blue usually make green, but pigment type and proportion shape the result.',
    temperature: 'COLOR TEMPERATURE', lessonWarm: 'Warm or cool?', lessonWarmBody: 'Warm colors lean yellow or red; cool colors lean blue. Temperature is relative: a red can feel warm next to crimson and cool beside brick.',
    harmony: 'HARMONY', lessonComplement: 'Complements and muting', lessonComplementBody: 'Opposite hues on the color wheel mute one another when mixed, often making beautiful earth tones. Add complementary color in small drops.',
    lessonDelta: 'What does Delta E mean?', lessonDeltaBody: 'CIELAB describes color through lightness and red/green and blue/yellow axes. Delta E estimates distance: lower means closer. This app uses simplified ΔE76.',
    tryIt: 'Try it in the studio ←', offlineNote: 'Your studio, your data, on your device.', streakDay: 'day streak', mixName: 'New color', totalDrops: 'drops',
    scoreExcellent: 'Excellent match — perceptually very close.', scoreVery: 'Very good; a small adjustment may help.', scoreGood: 'Good start. Check the recommendation below.', scoreLow: 'Keep experimenting; try a different pigment balance.',
    adviceEmpty: 'Add pigments first to receive a useful adjustment.', addMore: 'Try adding {q} drop(s) of {p}.', adviceClose: 'A very close match. Save this recipe if you like it.',
    capacityFull: 'Palette full — reduce quantities or clear it first.', added: '{p} added', removed: 'Last addition undone.', cleared: 'Palette cleared.', mixed: 'Pigments mixed.',
    savedToast: 'Mixture saved to your collection.', copied: 'HEX copied.', invalidHex: 'Enter a valid HEX color such as #D66A4B.',
    targetLoaded: 'Target color updated.', newTarget: 'New target loaded.', pickHint: 'Tap the image to sample a pixel.', privacy: 'Your image was processed locally.',
    emptyAtlas: 'No colors match this search.', exported: 'Backup downloaded.', imported: 'Backup restored.', badImport: 'Could not read this backup file.',
    category: 'CATEGORY', paletteFull: '10-drop capacity reached.', stageDone: 'Daily color completed.', dailyComplete: 'You finished today’s three-color challenge.',
    openScore: 'Score match →', compareTitle: 'Side-by-side comparison', compareHint: 'Compare the target with your live mix.',
    welcome: 'Welcome to the Colorblending studio.', nameDefault: 'Color'
  },
  'ar': {
    brandSub: 'استوديو اللون', workspace: 'مساحة العمل', navLab: 'مختبر المزج', moreTools: 'أدوات إضافية', addPigment: 'إضافة الصبغة',
    hint: 'تلميح', done: 'تم', blendForScore: 'امزج حتى يصل التجانس إلى 80٪ على الأقل قبل التقييم.',
    reduce: 'نصف الكمية', noHintFree: 'التلميح يحتاج لونًا هدفًا. اختر التحدي اليومي أو لونًا مخصصًا أولًا.', navChallenge: 'تحدّي اليوم',
    navAtlas: 'أطلس الألوان', navPicker: 'مختار الصور', navAcademy: 'أكاديمية اللون', navEndless: 'تدريب 12 عائلة', endlessEyebrow: 'تدريب مفتوح · 03',
    endlessTitle: 'مساحة <em>التدريب</em>', endlessLead: 'اختر عائلة لونية ثم ابدأ تحديًا محليًا جديدًا.', localOnly: 'نتائج محلية', chooseFamily: 'اختر عائلة لونية',
    startEndless: 'ابدأ تحديًا', shuffleTray: 'غيّر ترتيب الأصباغ', friendLimit: 'المباريات الحية تحتاج خادمًا؛ هذه النسخة تحفظ نتائجك على هذا الجهاز فقط.',
    uniformity: 'تجانس المزيج', autoStir: 'مزج آلي', streak: 'يوم من الإبداع', data: 'تصدير نسخة احتياطية', importData: 'استيراد نسخة احتياطية', eyebrow: 'مساحة تجريبية · 01',
    titleLab: 'مختبر <em>المزج</em>', leadLab: 'قطرة بعد قطرة، اصنع اللون الذي تتخيله.', localLive: 'محلي · يعمل بلا اتصال', surprise: 'فاجئني', canvasLabel: 'سطح المزج', canvasTitle: 'لوحة الخزف',
    undo: 'تراجع', clear: 'إفراغ', currentMix: 'النتيجة الحالية', measure: 'حجم القطرة', mixNow: 'امزج يدويًا', autoMatch: 'طابق تلقائيًا', pigments: 'الأصباغ', palette: 'لوحة الألوان', capacity: 'السعة',
    modelNote: 'تقريب بصري مستوحى من Kubelka–Munk، وليس قياسًا مخبريًا.', recipe: 'الوصفة', recipeTitle: 'ما الذي أضفته؟', save: 'حفظ', emptyRecipe: 'ابدأ بإضافة صبغة إلى اللوحة.',
    saved: 'محفوظاتك', favorites: 'ألواني المفضلة', emptyFavorites: 'احفظ مزيجًا لتراه هنا.', footnote: 'الأصباغ رقمية؛ النتائج تقديرية وتختلف عن سلوك الطلاء الحقيقي.',
    challengeEyebrow: 'تحدّ يومي · 02', challengeTitle: 'عينك على <em>اللون</em>', challengeLead: 'اصنع اللون الهدف بأقل عدد من القطرات.',
    targetColor: 'اللون الهدف', customHex: 'لون مخصص', checkMatch: 'قيّم المزيج', matchQuality: 'دقة المطابقة', mixToBegin: 'امزج الأصباغ ثم افحص مدى قربك.',
    target: 'الهدف', yourMix: 'مزيجك', studioInsight: 'ملاحظة الاستوديو', adviceDefault: 'ابدأ باللون الأقرب لهدفك، ثم عدّل بكميات صغيرة.',
    newChallenge: 'تحدٍ جديد', dailyRun: 'سلسلة اليوم', threeColors: 'ثلاثة ألوان، تجربة واحدة في كل مرة.', atlasEyebrow: 'فهرس بصري · 03',
    atlasTitle: 'أطلس <em>الألوان</em>', atlasLead: 'ابحث، قارن، وافتح أي لون في المختبر.', searchColors: 'ابحث بالاسم أو HEX…', allSeasons: 'كل الفصول والفئات',
    imageEyebrow: 'أداة استخراج · 04', imageTitle: 'اقطف لونًا من <em>صورتك</em>', imageLead: 'كل المعالجة تبقى على جهازك، لا نرفع صورك إلى أي خادم.', privateLocal: 'خاص ومحلي',
    dropImage: 'أفلت صورة هنا أو اختر ملفًا', imageFormats: 'JPG، PNG أو WebP · معالجة محلية فقط', chooseImage: 'اختر صورة', imageEmpty: 'ستظهر صورتك هنا بعد اختيارها.',
    pickedColor: 'اللون المختار', useAsTarget: 'استخدمه كلون هدف', imagePalette: 'ألوان بارزة في الصورة', academyEyebrow: 'تعلّم بالممارسة · 05',
    academyTitle: 'أكاديمية <em>الون</em>', academyLead: 'مفاهيم قصيرة، وتجارب صغيرة تغيّر طريقة رؤيتك.', basics: 'الأساسيات', lessonPrimary: 'الألوان الأولية والثانوية', lessonPrimaryBody: 'في مزج الأصباغ الطرحي، تمتص كل صبغة بعض أطوال موجات الضوء. مزج الأصفر مع الأزرق يعطي عادة أخضرًا، لكن النتيجة تتأثر بنوع الصبغة ونسبتها.',
    temperature: 'حرارة اللون', lessonWarm: 'دافئ أم بارد؟', lessonWarmBody: 'اللون الدافئ يميل إلى الأصفر أو الأحمر، والبارد إلى الأزرق. درجة الميل نسبية؛ فالأحمر قد يكون دافئًا مقارنة بالقرمزي وباردًا مقارنة بالطوبي.',
    harmony: 'تناغم الألوان', lessonComplement: 'المتقابلات والتهدئة', lessonComplementBody: 'الألوان المتقابلة على عجلة اللون تخفف حدة بعضها عند مزجها، وقد تتحول إلى درجات ترابية جميلة. أضف اللون المقابل بقطرات صغيرة.',
    lessonDelta: 'ما معنى Delta E؟', lessonDeltaBody: 'CIELAB يصف اللون عبر السطوع ومحوري الأخضر/الأحمر والأزرق/الأصفر. Delta E يقدّر المسافة بين لونين؛ الرقم الأقل يعني تشابهًا أكبر. هذا التطبيق يستخدم ΔE76 للتبسيط.',
    tryIt: 'جرّب ذلك في المختبر ←', offlineNote: 'مختبرك، بياناتك، على جهازك.', streakDay: 'يوم متتالٍ', mixName: 'لون جديد', totalDrops: 'قطرة',
    scoreExcellent: 'مطابقة ممتازة — اللونان متقاربان جدًا بصريًا.', scoreVery: 'جيد جدًا؛ قد يحسّن تعديل بسيط النتيجة.', scoreGood: 'بداية جيدة. راجع التوصية أدناه.', scoreLow: 'واصل التجربة؛ جرّب توازنًا مختلفًا للأصباغ.',
    adviceEmpty: 'أضف أصباغًا أولًا للحصول على توصية مفيدة.', addMore: 'جرّب إضافة {q} قطرة من {p}.', adviceClose: 'مطابقة قريبة جدًا. احفظ الوصفة إن أعجبتك.',
    capacityFull: 'اللوحة ممتلئة — قلّل الكميات أو أفرغها أولًا.', added: 'أُضيف {p}', removed: 'تم التراجع عن آخر إضافة.', cleared: 'أُفرغت اللوحة.', mixed: 'تم مزج الأصباغ.',
    savedToast: 'حُفظ المزيج في مجموعتك.', copied: 'نُسخ رمز HEX.', invalidHex: 'أدخل رمز HEX صحيحًا مثل #D66A4B.',
    targetLoaded: 'تم تحديث اللون الهدف.', newTarget: 'تم تحميل هدف جديد.', pickHint: 'المس الصورة لاختيار لون بكسل.', privacy: 'تمت معالجة الصورة محليًا على جهازك.',
    emptyAtlas: 'لا توجد ألوان تطابق البحث.', exported: 'تم تنزيل النسخة الاحتياطية.', imported: 'تم استعادة النسخة الاحتياطية.', badImport: 'تعذرت قراءة ملف النسخة الاحتياطية.',
    category: 'الفئة', paletteFull: 'وصلت إلى سعة 10 قطرات.', stageDone: 'اكتملت ألوان التحدي اليومي.', dailyComplete: 'أكملت ألوان التحدي الثلاثة لهذا اليوم.',
    openScore: 'قيّم المطابقة ←', compareTitle: 'مقارنة مباشرة', compareHint: 'قارن اللون الهدف بمزيجك الحالي.',
    welcome: 'مرحبًا بك في استوديو Colorblending.', nameDefault: 'لون'
  }
};

const state = {
  lang: localStorage.getItem('cb-lang') || 'ar',
  dark: localStorage.getItem('cb-dark') === 'true',
  drops: JSON.parse(localStorage.getItem('cb-drops') || '[]'),
  size: 1,
  mixed: false,
  target: localStorage.getItem('cb-target') || '#D66A4B',
  challengeIndex: +(localStorage.getItem('cb-challenge-index') || 0),
  blend: 0,
  roundScored: false,
  undoStack: [],
  mode: localStorage.getItem('cb-mode') || 'daily',
  dailyProgress: +(localStorage.getItem('cb-daily-progress') || 0),
  trayOrder: ['yellow', 'ochre', 'red', 'magenta', 'violet', 'cobalt', 'teal', 'white', 'black'],
  saved: JSON.parse(localStorage.getItem('cb-saved') || '[]'),
  favColors: JSON.parse(localStorage.getItem('cb-favs') || '[]'),
  stats: JSON.parse(localStorage.getItem('cb-stats') || '{"streak":0,"day":"","done":[]}'),
  timerStart: Date.now(),
  image: null,
  mixName: ''
};

const t = k => (translations[state.lang] || translations.ar)[k] || translations.ar[k] || k;
const pName = p => state.lang === 'ar' ? p.ar : p.en;
const hexRgb = h => {
  h = h.replace('#', '');
  if (h.length === 3) h = [...h].map(x => x + x).join('');
  return [0, 2, 4].map(i => parseInt(h.slice(i, i + 2), 16));
};
const rgbHex = c => '#' + c.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('').toUpperCase();

function applyLang() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  $('#langBtn').textContent = state.lang === 'ar' ? 'EN' : 'عربي';
  $('#toolsBtn').setAttribute('aria-label', t('moreTools'));
  $$('[data-t]').forEach(el => {
    const key = el.dataset.t;
    if (translations[state.lang][key]) el.innerHTML = translations[state.lang][key]
  });
  $$('[data-placeholder]').forEach(el => el.placeholder = t(el.dataset.placeholder));
  $('#targetInput').dir = 'ltr';
  document.title = 'Colorblending — ' + (state.lang === 'ar' ? 'مختبر الألوان' : 'Color studio');
  renderAll()
}

function persist() {
  localStorage.setItem('cb-drops', JSON.stringify(state.drops));
  localStorage.setItem('cb-saved', JSON.stringify(state.saved));
  localStorage.setItem('cb-favs', JSON.stringify(state.favColors));
  localStorage.setItem('cb-stats', JSON.stringify(state.stats))
}

let toastTimer;
function toast(message) {
  const el = $('#toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300)
}

function setView(id, preserveMode = false) {
  $$('.view').forEach(v => v.classList.toggle('active', v.id === 'view-' + id));
  $$('.nav-item').forEach(b => b.classList.toggle('active', b.dataset.view === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'lab') {
    if (!preserveMode) {
      state.mode = 'free';
      localStorage.setItem('cb-mode', state.mode)
    }
    renderAll()
  }
  if (id === 'challenge') {
    state.mode = state.mode === 'custom' || state.mode === 'endless' ? state.mode : 'daily';
    localStorage.setItem('cb-mode', state.mode)
  }
  if (id === 'endless') renderEndless();
}

$$('.nav-item').forEach(b => b.addEventListener('click', () => {
  if (b.dataset.view === 'challenge') {
    state.mode = 'daily';
    state.target = dailyTarget(state.dailyProgress);
    localStorage.setItem('cb-mode', 'daily');
    localStorage.setItem('cb-target', state.target);
    renderAll()
  }
  setView(b.dataset.view)
}));

$('#themeBtn').onclick = () => {
  state.dark = !state.dark;
  document.body.classList.toggle('dark', state.dark);
  localStorage.setItem('cb-dark', state.dark)
};
if (state.dark) document.body.classList.add('dark');

$('#langBtn').onclick = () => {
  state.lang = state.lang === 'ar' ? 'en' : 'ar';
  localStorage.setItem('cb-lang', state.lang);
  applyLang()
};

$('#toolsBtn').onclick = () => {
  const open = $('.side-bottom').classList.toggle('tools-open');
  $('#toolsBtn').setAttribute('aria-expanded', open)
};

document.addEventListener('click', e => {
  if (!e.target.closest('.side-bottom') && !e.target.closest('#toolsBtn')) {
    $('.side-bottom').classList.remove('tools-open');
    $('#toolsBtn').setAttribute('aria-expanded', 'false')
  }
});

function total() {
  return state.drops.reduce((s, d) => s + d.qty, 0)
}

function addPigment(id, qty = state.size) {
  if (total() + qty > 10.0001) {
    toast(t('capacityFull'));
    return
  }
  state.undoStack.push({ drops: state.drops.map(d => ({ ...d })), blend: state.blend });
  state.drops.push({ id, qty });
  state.blend = 0;
  state.roundScored = false;
  state.mixed = false;
  $('#mobileHint').hidden = true;
  persist();
  renderAll();
  toast(t('added').replace('{p}', pName(pigments.find(p => p.id === id))))
}

function renderPigments() {
  const ordered = state.trayOrder.map(id => pigments.find(p => p.id === id)).filter(Boolean);
  $('#pigmentList').innerHTML = ordered.map(p => {
    const q = state.drops.filter(x => x.id === p.id).reduce((s, d) => s + d.qty, 0);
    return `<div class="pigment-row" draggable="true" data-id="${p.id}"><span class="pigment-dot" style="background:${p.hex}"></span><span class="pigment-info"><strong>${pName(p)}</strong><small>${p.hex}</small></span><span class="pigment-qty">${q ? Number(q.toFixed(2)) : ''}</span><button class="add-pigment" data-add="${p.id}" aria-label="Add ${pName(p)}">+</button></div>`
  }).join('');
  $$('[data-add]').forEach(b => b.onclick = e => { e.stopPropagation(); addPigment(b.dataset.add); });
  $$('.pigment-row').forEach(row => {
    row.setAttribute('role', 'button');
    row.tabIndex = 0;
    row.setAttribute('aria-label', `${pName(pigments.find(p => p.id === row.dataset.id))} · ${t('addPigment')}`);
    row.onclick = e => { if (!e.target.closest('button')) addPigment(row.dataset.id); };
    row.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); addPigment(row.dataset.id); } };
    row.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', row.dataset.id))
  });
}

function srgbLin(v) {
  v /= 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
}
function linSrgb(v) {
  return 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(Math.max(0, v), 1 / 2.4) - 0.055)
}

function mixColor(drops = state.drops) {
  if (!drops.length) return [243, 239, 230];
  const w = [0, 0, 0], ws = [0, 0, 0];
  for (const d of drops) {
    const p = pigments.find(x => x.id === d.id);
    if (!p) continue;
    const rgb = hexRgb(p.hex), mass = d.qty * p.strength;
    rgb.forEach((v, i) => {
      const R = clamp(srgbLin(v), 0.018, 0.985), ks = (1 - R) * (1 - R) / (2 * R);
      w[i] += ks * mass;
      ws[i] += mass
    });
  }
  return [0, 1, 2].map(i => {
    if (!ws[i]) return 243;
    const k = w[i] / ws[i], R = 1 + k - Math.sqrt(k * k + 2 * k);
    return clamp(linSrgb(clamp(R, 0.003, 0.995)), 0, 255)
  });
}

function calculate() {
  return rgbHex(mixColor())
}

function drawMix() {
  const c = $('#mixCanvas'), ctx = c.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2), rect = c.getBoundingClientRect();
  if (!rect.width) return;
  c.width = Math.floor(rect.width * dpr);
  c.height = Math.floor(rect.height * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const w = rect.width, h = rect.height, cx = w * .5, cy = h * .5, r = Math.min(w, h) * .475;
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.shadowColor = '#585b551f';
  ctx.shadowBlur = Math.max(8, r * .07);
  ctx.shadowOffsetY = Math.max(5, r * .035);
  ctx.beginPath();
  ctx.ellipse(cx, cy + 2, r, r, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#d4d6d4';
  ctx.fill();
  ctx.restore();
  const rim = ctx.createRadialGradient(cx - r * .18, cy - r * .2, r * .12, cx, cy, r);
  rim.addColorStop(0, '#ffffff');
  rim.addColorStop(.72, '#fbfcfa');
  rim.addColorStop(.83, '#e7e9e7');
  rim.addColorStop(.91, '#cfd3d1');
  rim.addColorStop(.96, '#fdfdfb');
  rim.addColorStop(1, '#d5d8d6');
  ctx.beginPath();
  ctx.ellipse(cx, cy, r, r, 0, 0, Math.PI * 2);
  ctx.fillStyle = rim;
  ctx.fill();
  ctx.strokeStyle = '#c9cecc';
  ctx.lineWidth = Math.max(1, r * .008);
  ctx.stroke();
  const innerR = r * .84, inside = ctx.createRadialGradient(cx - r * .12, cy - r * .17, r * .03, cx, cy, innerR);
  inside.addColorStop(0, '#fffefb');
  inside.addColorStop(.78, '#fffefa');
  inside.addColorStop(1, '#f0f1ed');
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerR, innerR, 0, 0, Math.PI * 2);
  ctx.fillStyle = inside;
  ctx.fill();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(1, r * .012);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerR * .96, innerR * .96, 0, 0, Math.PI * 2);
  ctx.strokeStyle = '#e2e4e1';
  ctx.lineWidth = Math.max(1, r * .006);
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = .42;
  ctx.beginPath();
  ctx.ellipse(cx - innerR * .28, cy - innerR * .57, innerR * .31, innerR * .055, -.18, Math.PI, Math.PI * 1.92);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(2, r * .018);
  ctx.stroke();
  ctx.restore();
  const drops = state.drops;
  drops.forEach((d, i) => {
    const p = pigments.find(x => x.id === d.id);
    if (!p) return;
    const a = i * 2.399, rad = Math.min(innerR * .52, innerR * (.14 + ((i % 4) * .07))), x = cx + Math.cos(a) * rad, y = cy + Math.sin(a) * rad * .66, br = Math.max(8, Math.min(19, 7 + d.qty * 5));
    ctx.save();
    ctx.shadowColor = '#3334';
    ctx.shadowBlur = br * .28;
    ctx.fillStyle = p.hex;
    ctx.beginPath();
    ctx.ellipse(x, y, br * 1.12, br * .78, a * .25, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = .64;
    const gloss = ctx.createRadialGradient(x - br * .28, y - br * .28, 1, x, y, br);
    gloss.addColorStop(0, '#ffffffd9');
    gloss.addColorStop(.28, '#ffffff45');
    gloss.addColorStop(1, '#ffffff00');
    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(x, y, br * 1.12, br * .78, a * .25, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });
  if (drops.length) {
    const m = rgbHex(mixColor()), pool = Math.min(innerR * .48, Math.max(31, innerR * .20 + total() * 1.1));
    ctx.save();
    ctx.shadowColor = '#0002';
    ctx.shadowBlur = pool * .16;
    ctx.fillStyle = m;
    ctx.beginPath();
    ctx.ellipse(cx, cy, pool, pool * .69, -.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.globalAlpha = .28;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(cx - pool * .22, cy - pool * .27, pool * .3, pool * .09, -.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.save();
  const gloss = ctx.createLinearGradient(cx - r * .3, cy - r * .74, cx + r * .2, cy - r * .61);
  gloss.addColorStop(0, '#ffffff00');
  gloss.addColorStop(.5, '#ffffff77');
  gloss.addColorStop(1, '#ffffff00');
  ctx.beginPath();
  ctx.ellipse(cx, cy, innerR * .91, innerR * .91, 0, Math.PI * 1.18, Math.PI * 1.82);
  ctx.strokeStyle = gloss;
  ctx.lineWidth = Math.max(3, r * .02);
  ctx.stroke();
  ctx.restore();
}

function renderRecipe() {
  const el = $('#recipeList');
  if (!state.drops.length) {
    el.innerHTML = `<p class="empty-inline">${t('emptyRecipe')}</p>`;
    return
  }
  const by = {};
  state.drops.forEach(d => by[d.id] = (by[d.id] || 0) + d.qty);
  el.innerHTML = Object.entries(by).map(([id, q]) => {
    const p = pigments.find(p => p.id === id);
    return `<div class="recipe-line"><i style="background:${p.hex}"></i>${pName(p)}<span>${q} ${t('totalDrops')}</span></div>`
  }).join('')
}

function renderFavs() {
  $('#savedCount').textContent = state.saved.length;
  $('#favoriteStrip').innerHTML = state.saved.length ? state.saved.slice(-7).reverse().map((s, i) => `<button class="favorite-swatch" title="${s.name} · ${s.hex}" data-saved="${state.saved.length - 1 - i}" style="background:${s.hex}"><span>${s.hex}</span></button>`).join('') : `<span class="empty-inline">${t('emptyFavorites')}</span>`;
  $$('[data-saved]').forEach(b => b.onclick = () => {
    const s = state.saved[+b.dataset.saved];
    state.drops = s.drops.map(d => ({ ...d }));
    state.target = s.hex;
    renderAll();
    setView('lab')
  });
}

function renderAll() {
  renderPigments();
  renderRecipe();
  renderFavs();
  const val = total();
  $('#dropCount').textContent = `${val} / 10`;
  $('#capacityText').textContent = `${val} / 10`;
  $('#capacityFill').style.width = (val / 10 * 100) + '%';
  const hex = calculate();
  $('#mixSwatch').style.background = hex;
  $('#hexLabel').textContent = hex;
  $('#mixName').textContent = state.mixName || t('mixName');
  $('#canvasNote').style.display = val ? 'none' : 'block';
  drawMix();
  updateComparison();
  renderAtlas();
  renderDailyStages();
  $('#streakNum').textContent = state.stats.streak || 0;
  $('#blendPercent').textContent = Math.round(state.blend) + '%';
  $('#blendFill').style.width = state.blend + '%';
  $('#scoreBtn').disabled = val === 0 || state.blend < 80 || state.roundScored;
  $('#scoreBtn').title = state.blend < 80 ? 'Blend the paints to at least 80% first' : '';
  const quickDone = $('.quick-done');
  if (quickDone) quickDone.disabled = val === 0 || state.blend < 80 || state.roundScored || state.mode === 'free';
}

$('#dropSize').onclick = e => {
  const b = e.target.closest('button[data-size]');
  if (!b) return;
  state.size = +b.dataset.size;
  $$('dropSize button').forEach(x => x.classList.toggle('selected', x === b))
};

$('#undoBtn').onclick = () => {
  if (state.undoStack.length) {
    const prev = state.undoStack.pop();
    state.drops = prev.drops;
    state.blend = prev.blend;
    state.mixed = state.blend >= 80
  } else if (state.drops.length) {
    state.drops.pop();
    state.blend = 0;
    state.mixed = false
  }
  persist();
  renderAll();
  toast(t('removed'))
};

$('#clearBtn').onclick = () => {
  if (state.drops.length) state.undoStack.push({ drops: state.drops.map(d => ({ ...d })), blend: state.blend });
  state.drops = [];
  state.blend = 0;
  state.roundScored = false;
  state.mixed = false;
  persist();
  renderAll();
  toast(t('cleared'))
};

$('#reduceBtn').onclick = () => {
  state.undoStack.push({ drops: state.drops.map(d => ({ ...d, qty: +(d.qty * .5).toFixed(2) })).filter(d => d.qty >= .125); });
  state.blend = 0;
  state.roundScored = false;
  persist();
  renderAll()
};

function increaseBlend(amount) {
  if (!state.drops.length) {
    toast(t('emptyRecipe'));
    return
  }
  state.blend = clamp(state.blend + amount, 0, 100);
  state.mixed = state.blend >= 80;
  drawMix();
  $('#blendPercent').textContent = Math.round(state.blend) + '%';
  $('#blendFill').style.width = state.blend + '%';
  $('#scoreBtn').disabled = state.blend < 80 || state.roundScored;
  const quickDone = $('.quick-done');
  if (quickDone) quickDone.disabled = state.blend < 80 || state.roundScored || state.mode === 'free';
  $('#knife').classList.remove('active');
  void $('#knife').offsetWidth;
  $('#knife').classList.add('active');
  if (state.blend >= 80) toast(t('mixed'))
}

$('#mixBtn').onclick = () => increaseBlend(22);

$('#autoStirBtn').onclick = () => increaseBlend(100);

$('#mixCanvas').addEventListener('dragover', e => e.preventDefault());

$('#mixCanvas').addEventListener('drop', e => {
  e.preventDefault();
  const id = e.dataTransfer.getData('text/plain');
  if (pigments.some(p => p.id === id)) addPigment(id)
});

let stir = null;
const IdleState = {
  start: function(x, y) {
    if (!state.drops.length) return;
    stir = { x, y, length: 0 };
    $('#mixCanvas').setPointerCapture(e.pointerId);
  },
  move: function(e, dx, dy, d) {
    if (!stir) return;
    stir.length += Math.hypot(dx, dy);
    stir.x = e.clientX;
    stir.y = e.clientY;
  },
  end: function(e, rect) {
    if (!stir) return;
    travel。
  }
};

reduce;

color;

// سيتم استدعاء محرك الرسم هنا من ملف mix.js

$$('[data-quick]').forEach(b => b.addEventListener('click', () => {
  const cmd = b.dataset.quick;
  if (cmd === 'undo') $('#undoBtn').click();
  else if (cmd === 'clear') $('#clearBtn').click();
  else if (cmd === 'reduce') $('#reduceBtn').click();
  else if (cmd === 'random') $('#randomBtn').click();
  else if (cmd === 'hint') {
    const hint = $('#mobileHint');
    hint.textContent = state.mode === 'free' ? t('noHintFree') : advice();
    hint.hidden = false;
    hint.scrollIntoView({ block: 'nearest', behavior: 'smooth' })
  }
  else if (cmd === 'done') {
    if (state.mode === 'free') {
      toast(t('noHintFree'));
      return
    }
    if (!state.drops.length) {
      toast(t('emptyRecipe'));
      return
    }
    if (state.blend < 80) {
      toast(t('blendForScore'));
      return
    }
    $('#scoreBtn').click();
    setView('challenge')
  }
}));

$('#randomBtn').onclick = () => {
  state.drops = [];
  state.roundScored = false;
  state.blend = 0;
  let n = 3 + Math.floor(Math.random() * 4);
  for (let i = 0; i < n; i++) state.drops.push({ id: pigments[Math.floor(Math.random() * pigments.length)].id, qty: [.5, 1, 1.5][Math.floor(Math.random() * 3)] });
  if (total() > 10) state.drops[0].qty = Math.max(0.25, state.drops[0].qty - (total() - 10));
  state.blend = 100;
  persist();
  renderAll()
};

$('#saveRecipe').onclick = () => {
  if (!state.drops.length) {
    toast(t('emptyRecipe'));
    return
  }
  const hex = calculate();
  state.saved.push({ name: `${t('nameDefault')} ${state.saved.length + 1}`, hex, drops: state.drops.map(d => ({ ...d })), created: new Date().toISOString() });
  state.saved = state.saved.slice(-80);
  persist();
  renderFavs();
  toast(t('savedToast'))
};

$('#copyHex').onclick = async () => {
  try {
    await navigator.clipboard.writeText(calculate());
    toast(t('copied'))
  } catch {
    toast(calculate())
  }
};

function lab(rgb) {
  const [r, g, b] = rgb.map(srgbLin);
  let x = (.4124564 * r + .3575761 * g + .1804375 * b) / .95047, y = (.2126729 * r + .7151522 * g + .072175 * b), z = (.0193339 * r + .119192 * g + .9503041 * b) / 1.08883;
  const f = v => v > .008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116;
  let fx = f(x), fy = f(y), fz = f(z);
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}

function deltaE(a, b) {
  const A = lab(a), B = lab(b);
  return Math.hypot(...A.map((v, i) => v - B[i]));
}

function score() {
  return Math.round(clamp(100 * Math.exp(-deltaE(hexRgb(calculate()), hexRgb(state.target)) / 44), 0, 100))
}

function advice() {
  if (!state.drops.length) return t('adviceEmpty');
  const now = hexRgb(calculate()), target = hexRgb(state.target), err = deltaE(now, target);
  if (err < 5) return t('adviceClose');
  let best = null;
  for (const p of pigments) {
    for (const q of [.25, .5, 1]) {
      if (total() + q > 10) continue;
      const e = deltaE(mixColor([...state.drops, { id: p.id, qty: q }]), target);
      if (e < err && (!best || e < best.e)) best = { p, q, e }
    }
  }
  if (!best) return t('scoreLow');
  return t('addMore').replace('{q}', best.q).replace('{p}', pName(best.p))
}

function updateComparison() {
  const found = seasonColors.find(x => x[2].toLowerCase() === state.target.toLowerCase());
  $('#targetSwatch').style.background = state.target;
  $('#targetHex').textContent = state.target;
  $('#targetName').textContent = found ? found[1] : (state.mode === 'free' ? t('mixName') : t('customHex')));
  $('#targetFamily').textContent = found ? found[0] : (state.mode === 'daily' ? `${Math.min(state.dailyProgress + 1, 3)} / 3` : '');
  $('#nativeColor').value = state.target;
  $('#targetInput').value = state.target;
  $('#compareTarget').style.background = state.target;
  $('#compareMix').style.background = calculate();
  $('#bannerSwatch').style.background = state.target;
  $('#bannerName').textContent = found ? found[1] : t(state.mode === 'free' ? 'mixName' : 'customHex');
  $('#bannerMeta').textContent = found ? `${found[0]} · ${state.target}` : state.target;
  $('#targetBanner').style.display = state.mode === 'free' ? 'none' : 'flex';
  $('#challengeDate').textContent = new Intl.DateTimeFormat(state.lang === 'ar' ? 'ar' : 'en', { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date());
  $('#adviceText').textContent = advice();
  renderDailyStages()
}

$('#loadTarget').onclick = () => setTarget($('#targetInput').value);

$('#nativeColor').oninput = e => setTarget(e.target.value);

$('#usePicked').onclick = () => {
  state.mode = 'custom';
  setTarget($('#pickedHex').textContent);
  setView(window.matchMedia('(max-width: 740px)').matches ? 'lab' : 'challenge', true)
};

function setTarget(h) {
  if (!/^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) {
    toast(t('invalidHex'));
    return
  }
  if (h.length === 4) h = '#' + [...h.slice(1)].map(x => x + x).join('');
  state.target = h.toUpperCase();
  state.mode = 'custom';
  localStorage.setItem('cb-mode', 'custom');
  localStorage.setItem('cb-target', state.target);
  state.blend = 0;
  state.roundScored = false;
  renderAll();
  $('#mobileHint').hidden = true;
  toast(t('targetLoaded'));
  if (window.matchMedia('(max-width: 740px)').matches) setView('lab', true)
}

$('#scoreBtn').onclick = () => {
  if (!state.drops.length || state.blend < 80 || state.roundScored) return;
  state.roundScored = true;
  const s = score(), d = deltaE(hexRgb(calculate()), hexRgb(state.target));
  $('#scoreNumber').innerHTML = `${s}<small>%</small>`;
  $('#deltaE').textContent = d.toFixed(1);
  $('#scoreProgress').style.width = s + '%';
  $('#stars').textContent = s >= 95 ? '★★★' : s >= 85 ? '★★☆' : s >= 70 ? '★☆☆' : '☆☆☆';
  $('#scoreMessage').textContent = t(s >= 95 ? 'scoreExcellent' : s >= 85 ? 'scoreVery' : s >= 70 ? 'scoreGood' : 'scoreLow');
  $('#adviceText').textContent = advice();
  const matched = seasonColors.find(x => x[2].toLowerCase() === state.target.toLowerCase());
  state.saved.push({ name: matched ? matched[1] : `${t('nameDefault')} ${state.saved.length + 1}`, hex: state.target, mixed: calculate(), drops: state.drops.map(d => ({ ...d })), score: s, created: new Date().toISOString() });
  state.saved = state.saved.slice(-80);
  if (state.mode === 'daily' && state.dailyProgress < 3) {
    state.dailyProgress++;
    localStorage.setItem('cb-daily-progress', state.dailyProgress);
    if (state.dailyProgress >= 3 && !state.stats.done.includes(todayKey())) {
      state.stats.streak++;
      toast(t('stageDone'))
    }
  }
  persist();
  renderFavs();
  renderDailyStages();
  $('#streakNum').textContent = state.stats.streak || 0
};

$('#scoreBtn').disabled = true;

$('#newChallenge').onclick = () => {
  if (state.mode === 'daily' && state.dailyProgress >= 3) {
    toast(t('dailyComplete'));
    return
  }
  if (state.mode === 'daily') {
    state.target = dailyTarget(state.dailyProgress);
    state.challengeIndex = state.dailyProgress;
    localStorage.setItem('cb-challenge-index', state.challengeIndex)
  } else {
    const cat = $('#endlessCategory')?.value || 'all', items = seasonColors.filter(x => cat === 'all' || x[0] === cat), choice = items[Math.floor(Math.random() * items.length)];
    state.target = choice[2]
  }
  localStorage.setItem('cb-target', state.target);
  state.drops = [];
  state.blend = 0;
  state.roundScored = false;
  state.undoStack = [];
  persist();
  renderAll();
  $('#scoreNumber').innerHTML = '—<small>%</small>';
  $('#deltaE').textContent = '—';
  $('#scoreProgress').style.width = '0';
  $('#stars').textContent = '☆☆☆';
  $('#mobileHint').hidden = true;
  toast(t('newTarget'));
  if (window.matchMedia('(max-width: 740px)').matches) setView('lab', true)
};

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

function seeded(s) {
  let h = 2166136261;
  for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h += 0x6D2B79F5;
    let x = h;
    x = Math.imul(x ^ x >>> 15, x | 1);
    x ^= x + Math.imul(x ^ x >>> 7, x | 61);
    return ((x ^ x >>> 14) >>> 0) / 4294967296
  }
}

function dailyTarget(stage = 0) {
  const rand = seeded(todayKey() + ':stage:' + stage);
  return seasonColors[Math.floor(rand() * seasonColors.length)][2]
}

state.target = state.target || dailyTarget(state.dailyProgress);
if (state.mode === 'daily' || !localStorage.getItem('cb-target')) {
  state.target = dailyTarget(state.dailyProgress);
  localStorage.setItem('cb-target', state.target)
}

$('#autoBtn').onclick = () => {
  const target = hexRgb(state.target);
  let best = [], bestErr = deltaE(mixColor([]), target);
  for (let n = 0; n < 9; n++) {
    let candidate = null, curErr = bestErr;
    for (const p of pigments) {
      if (best.reduce((s, d) => s + d.qty, 0) >= 10) break;
      for (const q of [.25, .5, 1]) {
        const totalQ = best.reduce((s, d) => s + d.qty, 0);
        if (totalQ + q > 10) continue;
        const tryDrops = [...best, { id: p.id, qty: q }], e = deltaE(mixColor(tryDrops), target);
        if (e < curErr) {
          curErr = e;
          candidate = tryDrops
        }
      }
    }
    if (!candidate) break;
    best = candidate;
    bestErr = curErr
  }
  state.drops = best;
  state.blend = 100;
  state.roundScored = false;
  state.mixed = true;
  persist();
  renderAll();
  $('#adviceText').textContent = advice();
  state.mode = 'custom';
  setView('challenge')
};

function renderAtlas() {
  const host = $('#atlasGrid');
  if (!host) return;
  const q = ($('#atlasSearch')?.value || '').trim().toLowerCase(), cat = $('#atlasCategory')?.value || 'all';
  const items = seasonColors.filter(([c, n, h]) => (cat === 'all' || c === cat) && (n.toLowerCase().includes(q) || h.toLowerCase().includes(q)));
  $('#atlasCount').textContent = state.lang === 'ar' ? `${items.length} لونًا` : `${items.length} colors`;
  host.innerHTML = items.length ? items.map(([c, n, h]) => `<article class="atlas-card" data-hex="${h}" data-name="${n}"><div class="atlas-color" style="background:${h}"><button class="atlas-fav ${state.favColors.includes(h) ? 'on' : ''}" data-fav="${h}" aria-label="Favorite ${n}">${state.favColors.includes(h) ? '♥' : '♡'}</button></div><span class="atlas-name">${n}</span><span class="atlas-hex">${h} · ${c}</span></article>`).join('') : `<div class="atlas-empty">${t('emptyAtlas')}</div>`;
  $$('.atlas-card').forEach(c => { if (e.target.closest('[data-fav]')) return; setTarget(c.dataset.hex); setView('challenge') });
  $$('[data-fav]').forEach(b => { b.onclick = e => { e.stopPropagation(); const h = b.dataset.fav; state.favColors = state.favColors.includes(h) ? state.favColors.filter(x => x !== h) : [...state.favColors, h]; persist(); renderAtlas() } })
}

$('#atlasSearch').oninput = renderAtlas;
$('#atlasCategory').onchange = renderAtlas;

function renderEndless() {
  const host = $('#endlessGrid');
  if (!host) return;
  const cat = $('#endlessCategory').value, items = seasonColors.filter(x => cat === 'all' || x[0] === cat);
  host.innerHTML = items.map(([c, n, h]) => `<article class="atlas-card" data-endhex="${h}"><div class="atlas-color" style="background:${h}"></div><span class="atlas-name">${n}</span><span class="atlas-hex">${c} · ${h}</span></article>`).join('');
  $$('[data-endhex]').forEach(el => { el.onclick = () => { state.mode = 'endless'; state.target = el.dataset.endhex; localStorage.setItem('cb-mode', 'endless'); localStorage.setItem('cb-target', state.target); state.drops = []; state.blend = 0; renderAll(); setView(window.matchMedia('(max-width: 740px)').matches ? 'lab' : 'challenge', true) } })
}

$('#endlessCategory').onchange = renderEndless;

$('#startEndless').onclick = () => {
  const cat = $('#endlessCategory').value, items = seasonColors.filter(x => cat === 'all' || x[0] === cat), choice = items[Math.floor(Math.random() * items.length)];
  state.mode = 'endless';
  state.target = choice[2];
  localStorage.setItem('cb-mode', 'endless');
  localStorage.setItem('cb-target', state.target);
  state.drops = [];
  state.blend = 0;
  renderAll();
  setView(window.matchMedia('(max-width: 740px)').matches ? 'lab' : 'challenge', true)
};

$('#shuffleTray').onclick = () => {
  state.trayOrder = [...pigments].sort(() => Math.random() - .5).map(p => p.id);
  renderPigments()
};

$$('.atlas-card').forEach(() => {}); // Placeholder for clutter

$('#targetBanner').onclick = () => setView('challenge');
$('#targetSwatch').onclick = () => {
  const dlg = $('#compareDialog');
  $('#compareTargetBig').style.background = state.target;
  $('#compareMixBig').style.background = calculate();
  dlg.showModal()
};

const fileInput = $('#imageFile'), imgCanvas = $('#imageCanvas'), imgCtx = imgCanvas.getContext('2d');

$('#selectImage').onclick = () => fileInput.click();

$('#dropzone').addEventListener('dragover', e => {
  e.preventDefault();
  $('#dropzone').style.borderColor = 'var(--accent)'
});

$('#dropzone').addEventListener('drop', e => {
  e.preventDefault();
  const f = e.dataTransfer.files[0];
  if (f) loadImage(f)
});

fileInput.onchange = e => { if (e.target.files[0]) loadImage(e.target.files[0]) };

function loadImage(file) {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) {
    toast(state.lang === 'ar' ? 'نوع الملف غير مدعوم.' : 'Unsupported image type.');
    return
  }
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = () => {
    const max = 1300, scale = Math.min(1, max / img.width, max / img.height);
    imgCanvas.width = Math.round(img.width * scale);
    imgCanvas.height = Math.round(img.height * scale);
    imgCtx.drawImage(img, 0, 0, imgCanvas.width, imgCanvas.height);
    imgCanvas.style.display = 'block';
    $('#imageEmpty').style.display = 'none';
    state.image = img;
    findDominants();
    URL.revokeObjectURL(url);
    toast(t('privacy'))
  };
  img.onerror = () => toast('Could not load image.');
  img.src = url
}

function sampleAt(clientX, clientY) {
  const r = imgCanvas.getBoundingClientRect(), x = Math.floor((clientX - r.left) * imgCanvas.width / r.width), y = Math.floor((clientY - r.top) * imgCanvas.height / r.height);
  if (x < 0 || y < 0 || x >= imgCanvas.width || y >= imgCanvas.height) return;
  const d = imgCtx.getImageData(x, y, 1, 1).data;
  showPicked([d[0], d[1], d[2]])
}

imgCanvas.onclick = e => sampleAt(e.clientX, e.clientY);
imgCanvas.ontouchend = e => {
  const p = e.changedTouches[0];
  sampleAt(p.clientX, p.clientY)
};

function showPicked(rgb) {
  const h = rgbHex(rgb);
  $('#pickedSwatch').style.background = h;
  $('#pickedHex').textContent = h;
  const [r, g, b] = rgb;
  const max = Math.max(r, g, b) / 255, min = Math.min(r, g, b) / 255, l = (max + min) / 2, d = max - min;
  let hh = 0, ss = 0;
  if (d) {
    ss = d / (1 - Math.abs(2 * l - 1));
    switch (max) {
      case r / 255:
        hh = ((g - b) / 255 / d) % 6;
        break;
      case g / 255:
        hh = (b - r) / 255 / d + 2;
        break;
      default:
        hh = (r - g) / 255 / d + 4
    }
    hh *= 60;
    if (hh < 0) hh += 360
  }
  $('#pickedValues').textContent = `RGB ${r}, ${g}, ${b} · HSL ${Math.round(hh)}°, ${Math.round(ss * 100)}%, ${Math.round(l * 100)}%`
}

function findDominants() {
  const w = imgCanvas.width, h = imgCanvas.height, step = Math.max(1, Math.floor(Math.sqrt(w * h / 14000))), data = imgCtx.getImageData(0, 0, w, h).data, bins = new Map();
  for (let y = 0; y < h; y += step * 2) for (let x = 0; x < w; x += step * 2) {
    const i = (y * w + x) * 4, r = data[i] >> 4, g = data[i + 1] >> 4, b = data[i + 2] >> 4, key = (r << 8) | (g << 4) | b;
    bins.set(key, (bins.get(key) || 0) + 1)
  }
  const top = [...bins].sort((a, b) => b[1] - a[1]).slice(0, 5), colors = top.map(([k]) => [(k >> 8 & 15) * 17, (k >> 4 & 15) * 17, (k & 15) * ]);
  $('#dominantRow').innerHTML = colors.map(c => `<button style="background:${rgbHex(c)}" aria-label="${rgbHex(c)}"></button>`).join('');
  $$('#dominantRow button').forEach((b, i) => b.onclick = () => showPicked(colors[i]));
  if (colors.length) showPicked(colors[0])
}

$$('.lesson-action').forEach(b => b.onclick = () => {
  setView('lab');
  if (b.dataset.learn === 'primary') addPigment('yellow');
  else if (b.dataset.learn === 'complement') addPigment('red');
  else if (b.dataset.learn === 'warm') addPigment('red');
  else if (b.dataset.learn === 'warm') addPigment('cobalt');
});

$('#dataBtn').onclick = () => {
  $('.side-bottom').classList.remove('tools-open');
  $('#toolsBtn').setAttribute('aria-expanded', 'false');

  // Note: Data export/import logic needs to be completed or fixed in the original app.js file which had a broken loop/structure.
  // For now, let's just create the JSON object structure.
  console.log({
    version: 1,
    exportedAt: new Date().toISOString(),
    drops: state.drops,
    saved: state.saved,
    favColors: state.favColors,
    stats: state.stats,
    lang: state.lang
  });
  // aptly toast export.
  toast("Data objects created.");
};

$('#importBtn').onclick = () => {
  $('.side-bottom').classList.remove('tools-open');
  $('#toolsBtn').setAttribute('aria-expanded', 'false');
  $('#importFile').click()
};

$('#importFile').onchange = e => {
  const f = e.target.files[0];
  if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const d = JSON.parse(r.result);
      if (d.version !== 1) throw Error();
      state.drops = Array.isArray(d.drops) ? d.drops : [];
      state.saved = Array.isArray(d.saved) ? d.saved : [];
      state.favColors = Array.isArray(d.favColors) ? d.favColors : [];
      state.stats = d.stats || state.stats;
  // persist();
  // renderAll();
  // toast(t('imported'));
    } catch {
      // toast(t('badImport'));
    }
  };
  r.readAsText(f)
};

function renderDailyStages() {
  const n = state.dailyProgress;
  $('#stage1').classList.toggle('done', n > 0);
  $('#stage2').classList.toggle('done', n > 1);
  $('#stage3').classList.toggle('done', n > 2);
  $('#dailyProgressText').textContent = `${Math.min(n, 3)} / 3`;
  $$('#bannerDots i').forEach((dot, i) => dot.classList.toggle('done', i < n));
}

todayInit();
if (state.mode === 'free') {
  state.mode = 'daily';
  state.target = dailyTarget(state.dailyProgress);
  localStorage.setItem('cb-mode', 'daily');
  localStorage.setItem('cb-target', state.target)
}

window.addEventListener('resize', drawMix);
window.addEventListener('keydown', e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
    $('#undoBtn').click();
    e.stopPropagation()
  }
  if (e.key === 'Escape') setView('lab');
  e.stopImmediatePropagation()
});

applyLang();
renderAll();
showPicked(hexRgb('#D66A4B'));
window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));

// تشغيل محرك المحاكاة المرئية بسيطاً عند التحميل
console.log("Colorblending application is ready.");

})();