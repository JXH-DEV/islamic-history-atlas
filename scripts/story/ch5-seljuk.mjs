import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'seljuk',
  5,
  L('The Seljuks', 'Selçuklular', 'السلاجقة', 'Selxhukët'),
  L(
    'Turkish dynasties rose in the eleventh century. The Great Seljuks ruled Iran and Iraq, and the Seljuks of Rum made Anatolia a Turkish homeland.',
    'On birinci yüzyılda Türk hanedanları yükseldi. Büyük Selçuklular İran ve Irak’ı yönetti; Türkiye Selçukluları Anadolu’yu bir Türk yurdu yaptı.',
    'في القرن الحادي عشر صعدت سلالات تركية. حكم السلاجقة العظام إيران والعراق، وجعل سلاجقة الروم الأناضول وطناً تركياً.',
    'Në shekullin XI u ngritën dinasti turke. Selxhukët e Mëdhenj sunduan Iranin dhe Irakun, ndërsa Selxhukët e Rumit e bënë Anadollin një atdhe turk.',
  ),
  [
    at(1040, L(
      'At Dandanaqan in 1040 the Seljuks defeated the Ghaznavids near Merv. Tughril and Chaghri Beg founded the Great Seljuk state, and the Seljuks became the leading Muslim power in the east.',
      '1040’ta Dandanakan’da Selçuklular Merv yakınında Gazneliler’i yendi. Tuğrul ve Çağrı Beyler Büyük Selçuklu Devleti’ni kurdu; Selçuklular doğunun önde gelen Müslüman gücü oldu.',
      'في دندانقان سنة 1040 هزم السلاجقة الغزنويين قرب مرو. وأسس طغرل وجغري بك دولة السلاجقة الكبرى، وصار السلاجقة القوة الإسلامية الأولى في الشرق.',
      'Në Dandanakan më 1040 selxhukët mundën gaznevidët pranë Mervit. Tugruli dhe Çagri Beu themeluan shtetin e Selxhukëve të Mëdhenj dhe selxhukët u bënë fuqia kryesore myslimane në lindje.',
    ), { event: 'dandanaqan', caliph: 'tughril', realm: 'seljuk' }),
    at(1071, L(
      'In 1071 Sultan Alp Arslan defeated the Byzantine army at Manzikert (Malazgirt) and captured the emperor. Turkish settlement in Anatolia grew from then on.',
      '1071’de Sultan Alparslan Malazgirt’te Bizans ordusunu yendi ve imparatoru esir aldı. Bundan sonra Anadolu’da Türk yerleşimi hız kazandı.',
      'في سنة 1071 هزم السلطان ألب أرسلان الجيش البيزنطي في ملاذكرد وأسر الإمبراطور. ومن بعدها نما الاستيطان التركي في الأناضول.',
      'Më 1071 sulltan Alp Arslani mundi ushtrinë bizantine në Mancikert (Malazgirt) dhe zuri rob perandorin. Prej atëherë vendosja turke në Anadoll u shtua.',
    ), { event: 'manzikert', caliph: 'alp-arslan', realm: 'seljuk' }),
    at(1077, L(
      'In 1077 Süleyman, son of Kutalmış and a member of the Seljuk house, founded the Seljuk state of Rum in Anatolia. It ruled first from İznik and then, after 1097, from Konya.',
      '1077’de Selçuklu hanedanından Kutalmış oğlu Süleyman, Anadolu’da Türkiye Selçuklu Devleti’ni kurdu. Devlet önce İznik’ten, 1097’den sonra Konya’dan yönetildi.',
      'في سنة 1077 أسس سليمان بن قتلمش، من الأسرة السلجوقية، دولة سلاجقة الروم في الأناضول. حكمت أولاً من نيقية، ثم من قونية بعد 1097.',
      'Më 1077 Sylejmani, bir i Kutalmishit dhe anëtar i shtëpisë selxhuke, themeloi shtetin selxhuk të Rumit në Anadoll. Ai sundoi fillimisht nga Nikea (Izniku) e më pas, pas vitit 1097, nga Konja.',
    ), {
      caliph: 'suleyman-rum',
      realm: 'rum',
      bounds: [[26, 35.5], [44, 42.5]],
    }),
    at(1099, L(
      'In 1099 the First Crusade took Jerusalem. The Seljuk world was divided among rival princes, which helped the Crusaders establish states on the coast of the Levant.',
      '1099’da Birinci Haçlı Seferi Kudüs’ü aldı. Selçuklu dünyası rakip beyler arasında bölünmüştü; bu durum Haçlılar’ın Doğu Akdeniz kıyısında devletler kurmasını kolaylaştırdı.',
      'في سنة 1099 استولت الحملة الصليبية الأولى على القدس. وكان العالم السلجوقي منقسماً بين أمراء متنافسين، مما سهّل على الصليبيين إقامة إمارات على ساحل الشام.',
      'Më 1099 Kryqëzata e Parë pushtoi Kudusin. Bota selxhuke ishte e ndarë mes princërve rivalë, çka i ndihmoi kryqtarët të ngrinin shtete në bregdetin e Levantit.',
    ), { event: 'crusade-jerusalem', realm: 'seljuk' }),
    at(1187, L(
      'In 1187 Saladin defeated the Crusader army at Hattin and retook Jerusalem. He ruled Egypt and Syria, not as a Seljuk, but his armies and officers came from the same Turkish and Kurdish world.',
      '1187’de Selâhaddîn Hıttîn’de Haçlı ordusunu yendi ve Kudüs’ü geri aldı. Mısır ve Suriye’yi Selçuklu olarak değil, kendi hanedanıyla yönetti; ancak ordusu ve komutanları aynı Türk ve Kürt dünyasından geliyordu.',
      'في سنة 1187 هزم صلاح الدين الجيش الصليبي في حطين واستعاد القدس. لم يحكم مصر والشام سلجوقياً، لكن جيوشه وقادته جاؤوا من العالم التركي والكردي نفسه.',
      'Më 1187 Saladini mundi ushtrinë kryqtare në Hitin dhe e rimori Kudusin. Ai sundoi Egjiptin dhe Sirinë jo si selxhuk, por ushtritë dhe oficerët e tij vinin nga e njëjta botë turke dhe kurde.',
    ), { event: 'hattin' }),
    at(1243, L(
      'At Köse Dağ in 1243 the Mongols defeated the Seljuks of Rum, who became Mongol vassals. Their state weakened and by 1308 had ended, leaving many small Turkish beyliks in Anatolia.',
      '1243’te Kösedağ’da Moğollar Türkiye Selçukluları’nı yendi; Selçuklular Moğol tâbii oldu. Devlet zayıfladı ve 1308’e kadar sona erdi; Anadolu’da çok sayıda küçük Türk beyliği kaldı.',
      'في كوسه داغ سنة 1243 هزم المغول سلاجقة الروم فصاروا تابعين لهم. ضعفت دولتهم وانتهت سنة 1308، وتركت في الأناضول إمارات تركية صغيرة كثيرة.',
      'Në Kose Dag më 1243 mongolët mundën Selxhukët e Rumit, që u bënë vasalë të tyre. Shteti i tyre u dobësua dhe mori fund më 1308, duke lënë në Anadoll shumë bejlerë të vegjël turq.',
    ), { event: 'kosedag', caliph: 'kaykhusraw-ii', realm: 'rum' }),
  ],
)
