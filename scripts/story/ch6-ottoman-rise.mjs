import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'ottoman-rise',
  6,
  L('The Ottoman rise', 'Osmanlı’nın yükselişi', 'صعود العثمانيين', 'Ngritja osmane'),
  L(
    'From a small frontier principality in 1299 the Ottomans grew into a state that crossed into Europe and, in 1453, took Constantinople.',
    '1299’da küçük bir uç beyliği olan Osmanlılar, Avrupa’ya geçen ve 1453’te İstanbul’u fetheden bir devlete dönüştü.',
    'من إمارة حدودية صغيرة سنة 1299 نما العثمانيون إلى دولة عبرت إلى أوروبا وفتحت القسطنطينية سنة 1453.',
    'Nga një principatë e vogël kufitare më 1299, osmanët u rritën në një shtet që kaloi në Evropë dhe, më 1453, pushtoi Kostandinopojën.',
  ),
  [
    at(1299, L(
      'Osman Gazi’s principality near Söğüt, on the Byzantine frontier, is the start of the Ottoman state. 1299 is the traditional date; historians treat it as approximate.',
      'Osman Gazi’nin Bizans sınırındaki Söğüt çevresindeki beyliği Osmanlı Devleti’nin başlangıcıdır. 1299 geleneksel tarihtir; tarihçiler bunu yaklaşık sayar.',
      'إمارة عثمان غازي قرب سوغوت على الحدود البيزنطية هي بداية الدولة العثمانية. و1299 هو التاريخ التقليدي، ويعدّه المؤرخون تقريبياً.',
      'Principata e Osman Gaziut pranë Sogutit, në kufirin bizantin, është fillimi i shtetit osman. 1299 është data tradicionale; historianët e shohin si të përafërt.',
    ), { event: 'ottoman-founding', caliph: 'osman-i', realm: 'ottoman-state' }),
    at(1326, L(
      'Orhan took Bursa in 1326, and it became the first Ottoman capital. He also took İznik and crossed into Thrace, so the state had a foothold in Europe.',
      'Orhan 1326’da Bursa’yı aldı ve şehir ilk Osmanlı başkenti oldu. İznik’i de aldı ve Trakya’ya geçti; devlet böylece Avrupa’da dayanak kazandı.',
      'فتح أورخان بورصة سنة 1326 فصارت أول عاصمة عثمانية. كما فتح نيقية وعبر إلى تراقيا، فصار للدولة موطئ قدم في أوروبا.',
      'Orhani mori Bursën më 1326 dhe ajo u bë kryeqyteti i parë osman. Ai mori edhe Nikenë dhe kaloi në Trakë, kështu shteti fitoi një pikëmbështetje në Evropë.',
    ), { event: 'bursa', caliph: 'orhan', realm: 'ottoman-state' }),
    at(1389, L(
      'At Kosovo in 1389 Murad I defeated a Balkan coalition but was killed on the battlefield. His son Bayezid took the throne and brought the Balkans under firm Ottoman control.',
      '1389’da Kosova’da I. Murad bir Balkan ittifakını yendi, ancak savaş meydanında şehit oldu. Oğlu Bayezid tahta geçti ve Balkanlar’ı sıkı bir Osmanlı denetimine soktu.',
      'في كوسوفو سنة 1389 هزم مراد الأول تحالفاً بلقانياً لكنه قُتل في ساحة المعركة. وتولى ابنه بايزيد العرش وأخضع البلقان لسيطرة عثمانية راسخة.',
      'Në Kosovë më 1389 Murati I mundi një koalicion ballkanik, por u vra në fushëbetejë. I biri, Bajaziti, mori fronin dhe e solli Ballkanin nën kontroll të fortë osman.',
    ), { event: 'kosovo', caliph: 'murad-i', realm: 'ottoman-state' }),
    at(1402, L(
      'In 1402 Timur defeated and captured Bayezid at Ankara. The state nearly collapsed, and Bayezid’s sons fought each other for eleven years until Mehmed I reunited it in 1413.',
      '1402’de Timur, Ankara’da Bayezid’i yenip esir aldı. Devlet çökmenin eşiğine geldi; Bayezid’in oğulları on bir yıl birbirleriyle savaştı ve 1413’te I. Mehmed devleti yeniden birleştirdi.',
      'في سنة 1402 هزم تيمور بايزيد وأسره في أنقرة. وكادت الدولة تنهار، وتقاتل أبناء بايزيد إحدى عشرة سنة حتى وحّدها محمد الأول سنة 1413.',
      'Më 1402 Timuri mundi dhe zuri rob Bajazitin në Ankara. Shteti pothuajse u shemb dhe bijtë e Bajazitit luftuan mes tyre njëmbëdhjetë vjet, deri sa Mehmedi I e ribashkoi më 1413.',
    ), { event: 'ankara', caliph: 'bayezid-i', realm: 'ottoman-state' }),
    at(1453, L(
      'On 29 May 1453 Mehmed II took Constantinople, ending the Byzantine Empire. The city, renamed Istanbul in common use, became the Ottoman capital.',
      '29 Mayıs 1453’te II. Mehmed İstanbul’u fethederek Bizans İmparatorluğu’na son verdi. Şehir Osmanlı başkenti oldu.',
      'في 29 أيار 1453 فتح محمد الثاني القسطنطينية فأنهى الإمبراطورية البيزنطية، وصارت المدينة عاصمة العثمانيين.',
      'Më 29 maj 1453 Mehmedi II mori Kostandinopojën dhe i dha fund Perandorisë Bizantine. Qyteti u bë kryeqyteti osman.',
    ), { event: 'istanbul-1453', caliph: 'mehmed-ii', realm: 'ottoman-state' }),
  ],
)
