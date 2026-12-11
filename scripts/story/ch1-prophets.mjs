import { chapter, L, prophet } from './helpers.mjs'

export default chapter(
  'prophets',
  1,
  L('The prophets', 'Peygamberler', 'الأنبياء', 'Profetët'),
  L(
    'The Quran names twenty-five prophets. Follow some of them across the lands where the Quran and tradition place them, up to the Prophet Muhammad.',
    'Kur’an yirmi beş peygamberin adını anar. Kur’an’ın ve geleneğin onları yerleştirdiği topraklarda, Hz. Muhammed’e kadar bazılarının izini sürün.',
    'يذكر القرآن خمسة وعشرين نبياً بأسمائهم. تتبّع بعضهم في البلاد التي يضعهم فيها القرآن والتراث، حتى النبي محمد.',
    'Kurani përmend njëzet e pesë profetë. Ndiqni disa prej tyre nëpër vendet ku i vendosin Kurani dhe tradita, deri te Pejgamberi Muhamed.',
  ),
  [
    prophet(3, L(
      'Nuh called his people to worship God alone and, in the Quran, was saved from the flood in the ark. The map places him in Mesopotamia; the Quran does not name the place.',
      'Nuh kavmini yalnızca Allah’a kulluğa çağırdı ve Kur’an’a göre gemiyle tufandan kurtuldu. Harita onu Mezopotamya’ya yerleştirir; Kur’an yeri belirtmez.',
      'دعا نوح قومه إلى عبادة الله وحده، ونجا بحسب القرآن من الطوفان في السفينة. تضعه الخريطة في بلاد الرافدين، والقرآن لا يسمّي المكان.',
      'Nuhu e thirri popullin e tij të adhuronte vetëm Zotin dhe, sipas Kuranit, shpëtoi nga përmbytja në arkë. Harta e vendos në Mesopotami; Kurani nuk e emërton vendin.',
    )),
    prophet(4, L(
      'Hud was sent to the people of ʿĀd. The Quran places them at al-Aḥqāf, the sand dunes, which tradition locates in southern Arabia.',
      'Hud, Âd kavmine gönderildi. Kur’an onları “el-Ahkaf” kum tepelerinde anar; gelenek burayı Güney Arabistan’da bilir.',
      'أُرسل هود إلى قوم عاد. يذكرهم القرآن في الأحقاف، أي الكثبان الرملية، وتحدد الرواية موضعها في جنوب الجزيرة العربية.',
      'Hudi u dërgua te populli i Adit. Kurani i vendos në el-Ahkaf, në dunat e rërës, që tradita i vendos në Arabinë jugore.',
    )),
    prophet(6, L(
      'Ibrahim left his homeland and, the Quran says, reached “the land We blessed”. Tradition follows his journey through Mesopotamia and the Levant, and Muslims honour him as the friend of God.',
      'İbrahim yurdunu terk etti ve Kur’an’ın ifadesiyle “bereketlendirdiğimiz topraklara” ulaştı. Gelenek yolculuğunu Mezopotamya ve Şam üzerinden anlatır; Müslümanlar onu Allah’ın dostu olarak yüceltir.',
      'ترك إبراهيم وطنه ووصل، بنص القرآن، إلى «الأرض التي باركنا فيها». وتتبع الرواية رحلته عبر بلاد الرافدين والشام، ويجلّه المسلمون خليلاً لله.',
      'Ibrahimi e la atdheun dhe, sipas Kuranit, arriti në «tokën që e bekuam». Tradita e ndjek udhëtimin e tij nëpër Mesopotami dhe Levant, dhe myslimanët e nderojnë si mikun e Zotit.',
    )),
    prophet(8, L(
      'In the Quran Ibrahim settles part of his family in a barren valley by the Sacred House. Muslims remember Ismail there, at Makkah, where he and his father raised the Kaaba.',
      'Kur’an’da İbrahim, ailesinin bir kısmını Beyt-i Harâm yanındaki kurak bir vadiye yerleştirir. Müslümanlar İsmail’i Mekke’de, babasıyla Kâbe’yi yükselttiği yerde anar.',
      'يسكن إبراهيم في القرآن بعض ذريته بوادٍ غير ذي زرع عند البيت الحرام. ويذكر المسلمون إسماعيل في مكة، حيث رفع مع أبيه الكعبة.',
      'Në Kuran Ibrahimi vendos një pjesë të familjes në një luginë të thatë pranë Shtëpisë së Shenjtë. Myslimanët e kujtojnë Ismailin në Mekë, ku ai dhe i ati ngritën Qaben.',
    )),
    prophet(11, L(
      'Yusuf was taken to Egypt as a boy and rose to high office there. The Quran tells his story in a single surah, “the best of stories”.',
      'Yusuf çocuk yaşta Mısır’a götürüldü ve orada yüksek makamlara yükseldi. Kur’an onun kıssasını “kıssaların en güzeli” diyerek tek bir surede anlatır.',
      'أُخذ يوسف إلى مصر صغيراً وارتقى فيها إلى منصب رفيع. يروي القرآن قصته في سورة واحدة، «أحسن القصص».',
      'Jusufi u çua në Egjipt si fëmijë dhe atje arriti një detyrë të lartë. Kurani e rrëfen historinë e tij në një sure të vetme, «më të bukurën e rrëfimeve».',
    )),
    prophet(14, L(
      'Musa is named more often than any other prophet in the Quran. He confronted Pharaoh in Egypt and led the Israelites out toward the Holy Land.',
      'Musa, Kur’an’da en çok adı anılan peygamberdir. Mısır’da Firavun’la karşılaştı ve İsrailoğulları’nı Kutsal Topraklar’a doğru çıkardı.',
      'موسى أكثر الأنبياء ذكراً في القرآن. واجه فرعون في مصر وقاد بني إسرائيل خارجاً نحو الأرض المقدسة.',
      'Musai përmendet më shpesh se çdo profet tjetër në Kuran. Ai u përball me Faraonin në Egjipt dhe i nxori izraelitët drejt Tokës së Shenjtë.',
    )),
    prophet(18, L(
      'Dawud and his son Sulaiman ruled in the Levant. The Quran praises their wisdom, and Sulaiman’s command over the winds and the jinn.',
      'Davud ve oğlu Süleyman, Şam bölgesinde hüküm sürdü. Kur’an onların hikmetini ve Süleyman’ın rüzgâr ile cinler üzerindeki egemenliğini över.',
      'حكم داود وابنه سليمان في بلاد الشام. يثني القرآن على حكمتهما وعلى تسخير الريح والجن لسليمان.',
      'Davudi dhe i biri, Sulejmani, sunduan në Levant. Kurani lavdëron urtësinë e tyre dhe sundimin e Sulejmanit mbi erërat dhe xhindet.',
    )),
    prophet(24, L(
      'Isa, son of Maryam, is named in the Quran as the Messiah and a messenger to the Children of Israel. He was born and preached in the Levant.',
      'Meryem oğlu İsa, Kur’an’da Mesih ve İsrailoğulları’na gönderilen bir peygamber olarak anılır. Şam bölgesinde doğdu ve tebliğ etti.',
      'عيسى ابن مريم مذكور في القرآن بالمسيح ورسولاً إلى بني إسرائيل. وُلد ودعا في بلاد الشام.',
      'Isai, biri i Merjemes, përmendet në Kuran si Mesihu dhe i dërguar te bijtë e Izraelit. Ai lindi dhe predikoi në Levant.',
    )),
    prophet(25, L(
      'Muhammad was born in Makkah. Muslims believe he is the last prophet, and that the Quran was revealed to him over some twenty-three years, beginning around 610.',
      'Muhammed Mekke’de doğdu. Müslümanlar onun son peygamber olduğuna ve Kur’an’ın yaklaşık yirmi üç yılda ona indirildiğine inanır; vahiy yaklaşık 610’da başladı.',
      'وُلد محمد في مكة. ويؤمن المسلمون أنه خاتم الأنبياء وأن القرآن نزل عليه نحو ثلاث وعشرين سنة، بدءاً من نحو سنة 610.',
      'Muhamedi lindi në Mekë. Myslimanët besojnë se ai është profeti i fundit dhe se Kurani iu shpall rreth njëzet e tre vjet, duke filluar rreth vitit 610.',
    )),
    prophet(25, L(
      'In 622 the Prophet and the believers of Makkah migrated to Madinah. This Hijrah is year one of the Islamic calendar.',
      '622’de Peygamber ve Mekkeli müminler Medine’ye hicret etti. Bu hicret, hicrî takvimin başlangıcıdır.',
      'في سنة 622 هاجر النبي والمؤمنون من مكة إلى المدينة. وهذه الهجرة هي بداية التقويم الهجري.',
      'Më 622 Pejgamberi dhe besimtarët e Mekës u shpërngulën në Medinë. Kjo Hixhret është viti i parë i kalendarit islam.',
    ), { event: 'hijra' }),
    prophet(25, L(
      'In 630 Makkah opened to the Prophet almost without fighting, and the Kaaba was cleared of idols. Two years later, in 632, he died in Madinah.',
      '630’da Mekke neredeyse savaşsız Peygamber’e açıldı ve Kâbe putlardan temizlendi. İki yıl sonra, 632’de Medine’de vefat etti.',
      'في سنة 630 فُتحت مكة للنبي دون قتال يُذكر، وطُهّرت الكعبة من الأصنام. وبعد سنتين، سنة 632، توفي في المدينة.',
      'Më 630 Meka iu hap Pejgamberit pothuajse pa luftë dhe Qabja u pastrua nga idhujt. Dy vjet më vonë, më 632, ai vdiq në Medinë.',
    ), { event: 'makkah-conquest' }),
  ],
)
