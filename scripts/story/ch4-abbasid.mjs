import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'abbasid',
  4,
  L('The Abbasids and their rivals', 'Abbâsîler ve rakipleri', 'العباسيون ومنافسوهم', 'Abasitët dhe rivalët e tyre'),
  L(
    'From 750 to 1258 the Abbasid caliphs ruled from Iraq. Over time other courts, in Córdoba and Cairo, also claimed the title, and real power moved to sultans.',
    '750’den 1258’e kadar Abbâsî halifeleri Irak’tan hüküm sürdü. Zamanla Kurtuba ve Kahire’deki başka saraylar da bu unvanı kullandı; gerçek güç sultanlara geçti.',
    'من 750 إلى 1258 حكم الخلفاء العباسيون من العراق. ومع الزمن ادّعت بلاطات أخرى في قرطبة والقاهرة اللقب أيضاً، وانتقلت القوة الفعلية إلى السلاطين.',
    'Nga 750 deri më 1258 halifët abasitë sunduan nga Iraku. Me kalimin e kohës oborre të tjera, në Kordovë dhe në Kajro, e pretenduan gjithashtu titullin, ndërsa pushteti real kaloi te sulltanët.',
  ),
  [
    at(751, L(
      'At Talas in 751 an Abbasid army defeated a Tang Chinese army in Central Asia. The region came under Muslim influence, and tradition holds that papermaking spread west from here.',
      '751’de Talas’ta Abbâsî ordusu Orta Asya’da Çin’in Tang ordusunu yendi. Bölge Müslüman etkisine girdi; gelenek kâğıt yapımının buradan batıya yayıldığını söyler.',
      'في طلاس سنة 751 هزم جيش عباسي جيشاً صينياً من أسرة تانغ في آسيا الوسطى. ودخلت المنطقة في نفوذ المسلمين، وتقول الرواية إن صناعة الورق انتقلت غرباً من هناك.',
      'Në Talas më 751 një ushtri abaside mundi një ushtri kineze Tang në Azinë Qendrore. Rajoni ra nën ndikimin musliman dhe tradita thotë se prodhimi i letrës u përhap nga këtu drejt perëndimit.',
    ), { event: 'talas', realm: 'abbasid' }),
    at(762, L(
      'In 762 al-Mansur founded Baghdad, the round city on the Tigris, as the Abbasid capital.',
      '762’de Mansur, Abbâsî başkenti olarak Dicle kıyısında yuvarlak şehir Bağdat’ı kurdu.',
      'أسس المنصور سنة 762 مدينة بغداد المدوّرة على دجلة عاصمةً للعباسيين.',
      'Më 762 Mensuri themeloi Bagdadin, qytetin e rrumbullakët mbi Tigër, si kryeqytet abasit.',
    ), { event: 'baghdad-founded', realm: 'abbasid' }),
    at(800, L(
      'Under Harun al-Rashid Baghdad grew into one of the largest cities in the world, and a centre of trade, translation and learning.',
      'Harun Reşid döneminde Bağdat dünyanın en büyük şehirlerinden biri oldu; ticaretin, tercümenin ve ilmin merkeziydi.',
      'في عهد هارون الرشيد صارت بغداد من أكبر مدن العالم، ومركزاً للتجارة والترجمة والعلم.',
      'Nën Harun er-Rreshidin Bagdadi u rrit në një nga qytetet më të mëdha të botës dhe në qendër tregtie, përkthimi dhe dijeje.',
    ), { caliph: 'harun', realm: 'abbasid', bounds: [[28, 24], [60, 40]] }),
    at(929, L(
      'In 929 Abd al-Rahman III took the title of caliph in Córdoba. For the next century al-Andalus had its own caliphate, beside the Abbasid one.',
      '929’da III. Abdurrahman Kurtuba’da halife unvanını aldı. Sonraki yüzyıl boyunca Endülüs, Abbâsî hilâfetinin yanında kendi hilâfetine sahip oldu.',
      'في سنة 929 اتخذ عبد الرحمن الثالث لقب الخليفة في قرطبة. وخلال القرن التالي كان للأندلس خلافتها الخاصة إلى جانب الخلافة العباسية.',
      'Më 929 Abdurrahmani III mori titullin e halifit në Kordovë. Për shekullin pasues Andaluzia pati hilafetin e vet, përkrah atij abasit.',
    ), { event: 'cordoba-caliphate', caliph: 'abd-al-rahman-iii', realm: 'cordoba' }),
    at(969, L(
      'The Fatimids conquered Egypt in 969 and founded Cairo. Their caliphs, who claimed descent from the Prophet’s daughter Fatima, ruled there until 1171.',
      'Fâtımîler 969’da Mısır’ı fethetti ve Kahire’yi kurdu. Hz. Fâtıma soyundan geldiğini söyleyen halifeleri 1171’e kadar burada hüküm sürdü.',
      'فتح الفاطميون مصر سنة 969 وأسسوا القاهرة. وحكم فيها خلفاؤهم، الذين ادعوا النسب إلى فاطمة بنت النبي، حتى سنة 1171.',
      'Fatimitët pushtuan Egjiptin më 969 dhe themeluan Kajron. Halifët e tyre, që pretendonin prejardhje nga Fatimja, e bija e Pejgamberit, sunduan atje deri më 1171.',
    ), { event: 'cairo-founded', caliph: 'al-muizz', realm: 'fatimid' }),
    at(1055, L(
      'In 1055 the Seljuk sultan Tughril Beg entered Baghdad and took over from the Buyids as protector of the Abbasid caliph, who kept his religious role.',
      '1055’te Selçuklu sultanı Tuğrul Bey Bağdat’a girdi ve Büveyhîler’in yerine Abbâsî halifesinin koruyucusu oldu; halife dinî rolünü korudu.',
      'في سنة 1055 دخل السلطان السلجوقي طغرل بك بغداد وحلّ محل البويهيين حامياً للخليفة العباسي، الذي بقي له دوره الديني.',
      'Më 1055 sulltani selxhuk Tugrul Beu hyri në Bagdad dhe zuri vendin e Buidëve si mbrojtës i halifit abasit, i cili e ruajti rolin e tij fetar.',
    ), { event: 'tughril-baghdad', caliph: 'tughril', realm: 'seljuk' }),
    at(1258, L(
      'In 1258 the Mongols under Hülegü sacked Baghdad and killed the caliph al-Musta’sim. The Abbasid caliphate in Iraq came to an end.',
      '1258’de Hülâgû komutasındaki Moğollar Bağdat’ı yağmaladı ve Halife Müsta’sım’ı öldürdü. Irak’taki Abbâsî hilâfeti sona erdi.',
      'في سنة 1258 اجتاح المغول بقيادة هولاكو بغداد وقتلوا الخليفة المستعصم. وانتهت الخلافة العباسية في العراق.',
      'Më 1258 mongolët nën Hulagun plaçkitën Bagdadin dhe vranë halifin Mustasim. Hilafeti abasit në Irak mori fund.',
    ), { event: 'baghdad-falls', caliph: 'al-mustasim', realm: 'abbasid' }),
    at(1260, L(
      'In 1260 the Mamluks of Egypt halted the Mongol advance at Ain Jalut in Palestine. Soon after, a descendant of the Abbasids was installed in Cairo as a ceremonial caliph.',
      '1260’ta Mısır Memlükleri Filistin’de Aynicâlût’ta Moğol ilerleyişini durdurdu. Kısa süre sonra bir Abbâsî soyundan gelen kişi Kahire’de sembolik halife olarak tahta çıkarıldı.',
      'في سنة 1260 أوقف مماليك مصر الزحف المغولي في عين جالوت بفلسطين. وبعد قليل نُصّب في القاهرة من ينتسب إلى العباسيين خليفةً رمزياً.',
      'Më 1260 mamlukët e Egjiptit ndaluan përparimin mongol në Ajn Xhalut në Palestinë. Pak më pas një pasardhës i abasitëve u vendos në Kajro si halif ceremonial.',
    ), { event: 'ain-jalut' }),
  ],
)
