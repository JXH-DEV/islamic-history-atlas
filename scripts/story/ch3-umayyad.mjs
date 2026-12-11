import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'umayyad',
  3,
  L('The Umayyads', 'Emeviler', 'الأمويون', 'Emevitët'),
  L(
    'From 661 to 750 the caliphs ruled from Damascus. Their realm stretched from Spain to the edge of India, and the community’s first great divisions took shape.',
    '661’den 750’ye kadar halifeler Şam’dan hüküm sürdü. Devletin sınırları İspanya’dan Hindistan kapılarına uzandı ve toplumun ilk büyük ayrılıkları belirdi.',
    'من 661 إلى 750 حكم الخلفاء من دمشق. امتدت دولتهم من الأندلس إلى حدود الهند، وتشكلت أولى الانقسامات الكبرى في الأمة.',
    'Nga 661 deri më 750 halifët sunduan nga Damasku. Shtetit i shtrihej nga Spanja deri në skajin e Indisë dhe u formuan ndarjet e para të mëdha të bashkësisë.',
  ),
  [
    at(661, L(
      'Muawiya took the caliphate in 661 and ruled from Damascus, founding the Umayyad dynasty. Rule now passed within one family.',
      'Muaviye 661’de hilâfeti aldı ve Şam’dan yönetti; Emevî hanedanını kurdu. Yönetim artık tek bir aile içinde el değiştirdi.',
      'تولى معاوية الخلافة سنة 661 وحكم من دمشق، فأسس الدولة الأموية. وصار الحكم يتوارث داخل أسرة واحدة.',
      'Muavia mori hilafetin më 661 dhe sundoi nga Damasku, duke themeluar dinastinë emevite. Pushteti tani kalonte brenda një familjeje.',
    ), { caliph: 'muawiya', realm: 'umayyad', bounds: [[30, 27], [48, 40]] }),
    at(680, L(
      'In 680 Husayn, the Prophet’s grandson, was killed with his small company at Karbala by Umayyad forces. The event is mourned by Muslims, and remembered with particular grief by Shia Muslims.',
      '680’de Peygamber’in torunu Hüseyin, küçük topluluğuyla birlikte Kerbelâ’da Emevî kuvvetlerince şehit edildi. Olay bütün Müslümanlarca yasla anılır; Şiîler için ayrı bir önem taşır.',
      'في سنة 680 قُتل الحسين، سبط النبي، مع أصحابه القليلين في كربلاء على يد قوات أموية. يحزن المسلمون لهذه الحادثة، ويحييها الشيعة بحزن خاص.',
      'Më 680 Husejni, nipi i Pejgamberit, u vra me grupin e tij të vogël në Qerbela nga forcat emevite. Ngjarja përmendet me hidhërim nga myslimanët dhe me dhimbje të veçantë nga shiitët.',
    ), { event: 'karbala', realm: 'umayyad' }),
    at(691, L(
      'Abd al-Malik completed the Dome of the Rock in Jerusalem in 691. It is the oldest surviving major Islamic monument.',
      'Abdülmelik, 691’de Kudüs’te Kubbetüssahra’yı tamamladı. Bu yapı, ayakta kalan en eski büyük İslâm eseridir.',
      'أتمّ عبد الملك قبة الصخرة في القدس سنة 691، وهي أقدم أثر إسلامي كبير قائم.',
      'Abdulmeliku e përfundoi Kubenë e Shkëmbit në Kudus më 691. Është monumenti më i vjetër i madh islam që ka mbijetuar.',
    ), { event: 'dome-of-the-rock', caliph: 'abd-al-malik', realm: 'umayyad' }),
    at(711, L(
      'In 711 Tariq ibn Ziyad crossed from North Africa into Iberia and defeated the Visigothic king. Most of the peninsula followed within a few years, and Muslims called it al-Andalus.',
      '711’de Tarık bin Ziyad Kuzey Afrika’dan İber Yarımadası’na geçti ve Vizigot kralını yendi. Yarımadanın çoğu birkaç yılda alındı; Müslümanlar buraya Endülüs dedi.',
      'في سنة 711 عبر طارق بن زياد من شمال أفريقيا إلى شبه الجزيرة الإيبيرية وهزم ملك القوط الغربيين. ثم فُتح معظمها في سنوات قليلة، وسمّاها المسلمون الأندلس.',
      'Më 711 Tarik ibn Zijadi kaloi nga Afrika e Veriut në Iberi dhe mundi mbretin vizigot. Pjesa më e madhe e gadishullit pasoi brenda pak vitesh dhe myslimanët e quajtën Andaluzi.',
    ), { event: 'guadalete', realm: 'umayyad' }),
    at(732, L(
      'A raid from al-Andalus was turned back by Charles Martel near Tours in 732. Historians now see it as one clash in a long frontier rather than a single turning point.',
      '732’de Endülüs’ten gelen bir akın, Tours yakınında Charles Martel tarafından durduruldu. Tarihçiler bugün bunu tek bir dönüm noktasından çok, uzun bir sınırdaki çatışmalardan biri sayar.',
      'ردّ شارل مارتل غارة قادمة من الأندلس قرب تور سنة 732. ويراها المؤرخون اليوم اشتباكاً واحداً على حدود طويلة، لا نقطة تحول وحيدة.',
      'Një sulm nga Andaluzia u zmbrapsë nga Karl Marteli pranë Turit më 732. Historianët sot e shohin si një përplasje në një kufi të gjatë, jo si një pikë kthese të vetme.',
    ), { event: 'tours', realm: 'umayyad' }),
    at(750, L(
      'In 750 the Abbasids overthrew the last Umayyad caliph, Marwan II. One Umayyad prince escaped to Iberia, where his line ruled for centuries.',
      '750’de Abbâsîler son Emevî halifesi II. Mervan’ı devirdi. Bir Emevî prensi İber Yarımadası’na kaçtı ve soyu orada yüzyıllarca hüküm sürdü.',
      'في سنة 750 أسقط العباسيون آخر خلفاء بني أمية، مروان الثاني. ونجا أمير أموي إلى الأندلس، فحكم نسله هناك قروناً.',
      'Më 750 abasitët rrëzuan halifin e fundit emevit, Mervanin II. Një princ emevit shpëtoi në Iberi, ku vija e tij sundoi për shekuj.',
    ), { caliph: 'al-saffah', realm: 'abbasid', bounds: [[28, 22], [62, 42]] }),
  ],
)
