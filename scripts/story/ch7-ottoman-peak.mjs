import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'ottoman-peak',
  7,
  L('The Ottoman peak', 'Osmanlı’nın zirvesi', 'ذروة العثمانيين', 'Kulmi osman'),
  L(
    'In a little over a century, from 1514 to 1683, the Ottomans took Syria, Egypt and the Hijaz, pushed into Hungary and reached the walls of Vienna.',
    '1514’ten 1683’e kadar yüz yılı biraz aşan sürede Osmanlılar Suriye, Mısır ve Hicaz’ı aldı, Macaristan’a ilerledi ve Viyana surlarına dayandı.',
    'في أكثر قليلاً من قرن، من 1514 إلى 1683، فتح العثمانيون الشام ومصر والحجاز، وتقدموا في المجر ووصلوا إلى أسوار فيينا.',
    'Në pak më shumë se një shekull, nga 1514 deri më 1683, osmanët morën Sirinë, Egjiptin dhe Hixhazin, shkuan thellë në Hungari dhe arritën te muret e Vjenës.',
  ),
  [
    at(1514, L(
      'At Chaldiran in 1514 Selim I defeated Shah Ismail of Safavid Iran and took eastern Anatolia. It secured his eastern border before he turned south.',
      '1514’te Çaldıran’da Yavuz Sultan Selim, Safevî Şahı İsmail’i yendi ve Doğu Anadolu’yu aldı. Güneye dönmeden önce doğu sınırını güvenceye aldı.',
      'في جالديران سنة 1514 هزم سليم الأول الشاه إسماعيل الصفوي وضمّ شرق الأناضول، فأمّن حدوده الشرقية قبل أن يتجه جنوباً.',
      'Në Çaldiran më 1514 Selimi I mundi shahun Ismail të Iranit safevid dhe mori Anadollin lindor. Kjo e siguroi kufirin lindor para se të kthehej nga jugu.',
    ), { event: 'chaldiran', caliph: 'selim-i-sultan', realm: 'ottoman-state' }),
    at(1516, L(
      'In 1516 the Ottomans defeated the Mamluk army at Marj Dabiq, north of Aleppo, and took Syria.',
      '1516’da Osmanlılar Halep’in kuzeyindeki Mercidâbık’ta Memlük ordusunu yendi ve Suriye’yi aldı.',
      'في سنة 1516 هزم العثمانيون الجيش المملوكي في مرج دابق شمال حلب واستولوا على الشام.',
      'Më 1516 osmanët mundën ushtrinë mamluke në Merxh Dabik, në veri të Alepit, dhe morën Sirinë.',
    ), { event: 'marj-dabiq', caliph: 'selim-i-sultan', realm: 'ottoman-state' }),
    at(1517, L(
      'At Ridaniya near Cairo in 1517 Selim I defeated the last Mamluk sultan. Egypt and, with it, the holy cities of Makkah and Madinah passed to the Ottomans.',
      '1517’de Kahire yakınındaki Ridâniye’de Yavuz Sultan Selim son Memlük sultanını yendi. Mısır ve onunla birlikte Mekke ile Medine Osmanlılar’a geçti.',
      'في الريدانية قرب القاهرة سنة 1517 هزم سليم الأول آخر سلاطين المماليك، فانتقلت مصر، ومعها الحرمان الشريفان في مكة والمدينة، إلى العثمانيين.',
      'Në Ridanije pranë Kajros më 1517 Selimi I mundi sulltanin e fundit mamluk. Egjipti dhe, me të, qytetet e shenjta Meka e Medina kaluan te osmanët.',
    ), { event: 'ridaniya', caliph: 'al-mutawakkil-iii', realm: 'ottoman', bounds: [[27, 27], [40, 38]] }),
    at(1517, L(
      'Did the last Abbasid caliph in Cairo hand the caliphate to Selim? The traditional Ottoman account says so, and the story was written down in 1787. Most modern historians find no source from 1517 that records a transfer, and note that Ottoman sultans used the title before and after.',
      'Kahire’deki son Abbâsî halifesi hilâfeti Selim’e devretti mi? Geleneksel Osmanlı anlatısı öyle der ve hikâye 1787’de yazıya geçmiştir. Modern tarihçilerin çoğu, 1517’ye ait bir devri kaydeden kaynak bulmaz; Osmanlı padişahlarının unvanı öncesinde de sonrasında da kullandığını belirtir.',
      'هل سلّم آخر الخلفاء العباسيين في القاهرة الخلافة إلى سليم؟ تقول الرواية العثمانية التقليدية ذلك، وقد دُوّنت القصة سنة 1787. ولا يجد أغلب المؤرخين المعاصرين مصدراً من سنة 1517 يسجّل انتقالاً، ويلاحظون أن السلاطين العثمانيين استعملوا اللقب قبل ذلك وبعده.',
      'A ia dorëzoi halifi i fundit abasit në Kajro hilafetin Selimit? Rrëfimi tradicional osman thotë po dhe historia u shkrua më 1787. Shumica e historianëve modernë nuk gjejnë asnjë burim të vitit 1517 që regjistron një dorëzim dhe vërejnë se sulltanët osmanë e përdorën titullin para dhe pas kësaj.',
    ), {
      title: L('The caliphate and 1517', '1517 ve hilâfet', 'الخلافة وسنة 1517', 'Hilafeti dhe viti 1517'),
      caliph: 'selim-i',
      realm: 'ottoman',
      bounds: [[27, 27], [40, 38]],
      sources: [
        { work: 'Tableau général de l’Empire othoman', author: 'Ignatius Mouradgea d’Ohsson', year: 1787 },
        { work: 'The Caliphate', author: 'Thomas W. Arnold', year: 1924 },
      ],
    }),
    at(1526, L(
      'At Mohács in 1526 Süleyman I destroyed the Hungarian army, and King Louis II died in the retreat. Much of Hungary came under Ottoman rule over the following years.',
      '1526’da Mohaç’ta Kanuni Sultan Süleyman Macar ordusunu yok etti; Kral II. Lajos geri çekilirken öldü. Macaristan’ın büyük bölümü sonraki yıllarda Osmanlı yönetimine girdi.',
      'في موهاج سنة 1526 دمّر سليمان القانوني الجيش المجري ومات الملك لويس الثاني أثناء الانسحاب. وخضع جزء كبير من المجر للحكم العثماني في السنوات التالية.',
      'Në Mohaç më 1526 Sulejmani I shkatërroi ushtrinë hungareze dhe mbreti Luigji II vdiq gjatë tërheqjes. Pjesa më e madhe e Hungarisë kaloi nën sundimin osman në vitet pasuese.',
    ), { event: 'mohacs', caliph: 'suleiman-i', realm: 'ottoman' }),
    at(1529, L(
      'In 1529 Süleyman besieged Vienna but withdrew before winter. The siege showed how far the Ottoman supply lines could be stretched.',
      '1529’da Süleyman Viyana’yı kuşattı, ancak kış gelmeden çekildi. Kuşatma, Osmanlı ikmal hatlarının ne kadar uzayabildiğini gösterdi.',
      'في سنة 1529 حاصر سليمان فيينا ثم انسحب قبل الشتاء. أظهر الحصار إلى أي مدى يمكن أن تمتد خطوط الإمداد العثمانية.',
      'Më 1529 Sulejmani rrethoi Vjenën, por u tërhoq para dimrit. Rrethimi tregoi sa larg mund të shtriheshin linjat e furnizimit osman.',
    ), { event: 'vienna-1529', caliph: 'suleiman-i', realm: 'ottoman' }),
    at(1683, L(
      'In 1683 the Ottoman army under Kara Mustafa Pasha besieged Vienna a second time and was defeated. Hungary was lost over the next sixteen years, and the long retreat began.',
      '1683’te Merzifonlu Kara Mustafa Paşa komutasındaki Osmanlı ordusu Viyana’yı ikinci kez kuşattı ve yenildi. Macaristan sonraki on altı yılda kaybedildi ve uzun geri çekilme başladı.',
      'في سنة 1683 حاصر الجيش العثماني بقيادة قره مصطفى باشا فيينا مرة ثانية فهُزم. وفُقدت المجر في السنوات الست عشرة التالية، وبدأ انحسار طويل.',
      'Më 1683 ushtria osmane nën Kara Mustafa Pashën rrethoi Vjenën për herë të dytë dhe u mund. Hungaria humbi në gjashtëmbëdhjetë vitet pasuese dhe nisi tërheqja e gjatë.',
    ), { event: 'vienna-1683', caliph: 'mehmed-iv', realm: 'ottoman' }),
  ],
)
