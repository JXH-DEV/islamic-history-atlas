import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'ottoman-end',
  8,
  L('Decline and end', 'Gerileme ve son', 'الانحسار والنهاية', 'Rënia dhe fundi'),
  L(
    'From 1699 the Ottoman state lost territory, tried reform, and in 1922 and 1924 ended the sultanate and the caliphate. This is where the story stops.',
    '1699’dan itibaren Osmanlı Devleti toprak kaybetti, ıslahat denedi ve 1922 ile 1924’te saltanat ve hilâfet sona erdi. Hikâye burada biter.',
    'ابتداءً من 1699 فقدت الدولة العثمانية أراضي وحاولت الإصلاح، وفي 1922 و1924 انتهت السلطنة والخلافة. وهنا تنتهي القصة.',
    'Nga 1699 shteti osman humbi territore, provoi reforma dhe më 1922 e 1924 u shfuqizuan sulltanati dhe hilafeti. Këtu mbaron historia.',
  ),
  [
    at(1699, L(
      'By the Treaty of Karlowitz in 1699 the Ottomans gave up most of Hungary and Transylvania. It was the first great territorial loss in Europe, made by treaty rather than collapse.',
      '1699 Karlofça Antlaşması ile Osmanlılar Macaristan’ın ve Transilvanya’nın çoğunu bıraktı. Bu, Avrupa’daki ilk büyük toprak kaybıydı ve çöküşle değil antlaşmayla gerçekleşti.',
      'بمعاهدة كارلوفجة سنة 1699 تخلى العثمانيون عن معظم المجر وترانسلفانيا. كانت أول خسارة إقليمية كبرى في أوروبا، وتمت بمعاهدة لا بانهيار.',
      'Me Traktatin e Karlovicit më 1699 osmanët lëshuan pjesën më të madhe të Hungarisë dhe të Transilvanisë. Ishte humbja e parë e madhe tokësore në Evropë, e bërë me traktat e jo me shembje.',
    ), { event: 'karlowitz', caliph: 'mustafa-ii', realm: 'ottoman' }),
    at(1774, L(
      'The Treaty of Küçük Kaynarca in 1774 ended a war with Russia and made the Crimea independent. It also recognised the sultan as spiritual leader of the Crimean Muslims, the first international use of the Ottoman caliphal title.',
      '1774 Küçük Kaynarca Antlaşması Rusya ile savaşı bitirdi ve Kırım’ı bağımsız kıldı. Padişahın Kırım Müslümanları’nın manevi önderi olarak tanınması, Osmanlı halifelik unvanının ilk uluslararası kullanımıdır.',
      'أنهت معاهدة كوتشوك كاينارجا سنة 1774 الحرب مع روسيا وجعلت القرم مستقلة. كما اعتُرف بالسلطان زعيماً روحياً لمسلمي القرم، وهو أول استعمال دولي للقب الخلافة العثماني.',
      'Traktati i Kyçyk Kajnarxhës më 1774 i dha fund luftës me Rusinë dhe e bëri Krimenë të pavarur. Ai e njohu edhe sulltanin si udhëheqës shpirtëror të muslimanëve të Krimesë, përdorimi i parë ndërkombëtar i titullit osman të hilafetit.',
    ), { event: 'kucuk-kaynarca', caliph: 'abdulhamid-i', realm: 'ottoman' }),
    at(1839, L(
      'The Tanzimat edict of 1839 began decades of legal and administrative reform: new courts, new schools, and a promise of security of life and property for every subject of the empire, whatever their religion.',
      '1839 Tanzimat Fermanı on yıllarca sürecek hukuki ve idari ıslahatları başlattı: yeni mahkemeler, yeni okullar ve dinine bakılmaksızın imparatorluğun her tebaası için can ve mal güvenliği vaadi.',
      'افتتح فرمان التنظيمات سنة 1839 عقوداً من الإصلاح القانوني والإداري: محاكم جديدة ومدارس جديدة ووعد بأمان النفس والمال لكل رعايا الإمبراطورية مهما كان دينهم.',
      'Fermani i Tanzimatit më 1839 hapi dekada reformash ligjore e administrative: gjykata të reja, shkolla të reja dhe një premtim për siguri të jetës e të pronës për çdo nënshtetas të perandorisë, çfarëdo feje qoftë.',
    ), { event: 'tanzimat', caliph: 'abdulmejid-i', realm: 'ottoman', bounds: [[24, 34], [34, 44]] }),
    at(1922, L(
      'On 1 November 1922 the Grand National Assembly in Ankara abolished the Ottoman sultanate. Abdülmecid Efendi was chosen caliph, with no political power.',
      '1 Kasım 1922’de Ankara’daki Türkiye Büyük Millet Meclisi Osmanlı saltanatını kaldırdı. Abdülmecid Efendi, siyasî yetkisi olmayan halife seçildi.',
      'في 1 تشرين الثاني 1922 ألغت الجمعية الوطنية الكبرى في أنقرة السلطنة العثمانية. واختير عبد المجيد أفندي خليفةً بلا سلطة سياسية.',
      'Më 1 nëntor 1922 Kuvendi i Madh Kombëtar në Ankara shfuqizoi sulltanatin osman. Abdylmexhid Efendiu u zgjodh halif, pa pushtet politik.',
    ), { event: 'sultanate-abolished', caliph: 'abdulmejid-ii', realm: 'ottoman', bounds: [[24, 34], [36, 44]] }),
    at(1924, L(
      'On 3 March 1924 the Grand National Assembly abolished the caliphate, and the last caliph left Istanbul. It ended an office that had existed, in many forms and places, since 632.',
      '3 Mart 1924’te Türkiye Büyük Millet Meclisi hilâfeti kaldırdı ve son halife İstanbul’dan ayrıldı. Bu, 632’den beri çeşitli biçim ve yerlerde süren bir makamın sonu oldu.',
      'في 3 آذار 1924 ألغت الجمعية الوطنية الكبرى الخلافة، وغادر آخر الخلفاء إسطنبول. وانتهى بذلك منصب قام بأشكال وفي أماكن متعددة منذ سنة 632.',
      'Më 3 mars 1924 Kuvendi i Madh Kombëtar shfuqizoi hilafetin dhe halifi i fundit u largua nga Stambolli. Kjo i dha fund një detyre që kishte ekzistuar, në forma e vende të ndryshme, që nga viti 632.',
    ), { event: 'caliphate-abolished', caliph: 'abdulmejid-ii', realm: 'ottoman', bounds: [[24, 34], [36, 44]] }),
  ],
)
