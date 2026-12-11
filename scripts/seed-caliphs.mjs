import { readFileSync, writeFileSync } from 'node:fs'

const L = (en, tr, ar, sq) => ({ en, tr, ar, sq })
const CAP = {
  madinah: L('Madinah', 'Medine', 'المدينة', 'Medina'),
  kufa: L('Kufa', 'Kufe', 'الكوفة', 'Kufe'),
  damascus: L('Damascus', 'Şam', 'دمشق', 'Damasku'),
  baghdad: L('Baghdad', 'Bağdat', 'بغداد', 'Bagdadi'),
  samarra: L('Samarra', 'Samarra', 'سامراء', 'Samarra'),
  cairo: L('Cairo', 'Kahire', 'القاهرة', 'Kajro'),
  istanbul: L('Istanbul', 'İstanbul', 'إسطنبول', 'Stambolli'),
  cordoba: L('Córdoba', 'Kurtuba', 'قرطبة', 'Kordova'),
  mahdia: L('Mahdia', 'Mehdiye', 'المهدية', 'Mehdija'),
  marrakesh: L('Marrakesh', 'Merrakeş', 'مراكش', 'Marakeşi'),
  harran: L('Harran', 'Harran', 'حرّان', 'Harrani'),
  mansuriyya: L('al-Mansuriyya', 'Mansuriye', 'المنصورية', 'Mansurija'),
  rayy: L('Rayy', 'Rey', 'الري', 'Rei'),
  isfahan: L('Isfahan', 'İsfahan', 'أصفهان', 'Isfahani'),
  merv: L('Merv', 'Merv', 'مرو', 'Mervi'),
  iznik: L('Nicaea (İznik)', 'İznik', 'نيقية', 'Nikea (Izniku)'),
  konya: L('Konya', 'Konya', 'قونية', 'Konja'),
  sogut: L('Söğüt', 'Söğüt', 'سوغوت', 'Sogyti'),
  bursa: L('Bursa', 'Bursa', 'بورصة', 'Bursa'),
  edirne: L('Edirne', 'Edirne', 'أدرنة', 'Edreneja'),
}
const REALM = {
  rashidun: L('Rashidun', 'Hulefa-i Raşidin', 'الخلافة الراشدة', 'Hilafeti Rashidun'),
  umayyad: L('Umayyad', 'Emeviler', 'الخلافة الأموية', 'Emevitët'),
  abbasid: L('Abbasid', 'Abbasiler', 'الخلافة العباسية', 'Abasitët'),
  cairo: L('Abbasid Cairo', 'Kahire Abbasileri', 'خلافة القاهرة', 'Abasitët e Kajros'),
  ottoman: L('Ottoman caliphate', 'Osmanlı hilafeti', 'الخلافة العثمانية', 'Hilafeti osman'),
  cordoba: L('Córdoba', 'Kurtuba', 'خلافة قرطبة', 'Kordova'),
  fatimid: L('Fatimid', 'Fatımiler', 'الخلافة الفاطمية', 'Fatimitët'),
  almohad: L('Almohad', 'Muvahhidler', 'الموحدون', 'Muvahhidët'),
  vacant: L('Vacant seat', 'Boş makam', 'مقعد خالٍ', 'Selia e zbrazët'),
  seljuk: L('Great Seljuks', 'Büyük Selçuklular', 'السلاجقة العظام', 'Selxhukët e Mëdhenj'),
  rum: L('Seljuks of Rum', 'Türkiye Selçukluları', 'سلاجقة الروم', 'Selxhukët e Rumit'),
  'ottoman-state': L('Ottoman state', 'Osmanlı Devleti', 'الدولة العثمانية', 'Shteti osman'),
}

// What each ruler's one-line note says they were. Seljuk and early Ottoman
// rulers were sultans or beys, not caliphs; they sit beside the caliphs.
const OFFICE = {
  caliph: L('caliph', 'halife', 'خليفة', 'halife'),
  sultan: L('sultan', 'sultan', 'سلطان', 'sulltan'),
  bey: L('bey', 'bey', 'بك', 'bej'),
}

// Turkish copula follows vowel harmony: halifedir, beydir, but sultandır.
const TR_IS = { caliph: 'dir', sultan: 'dır', bey: 'dir' }

function noteFor(role, name, start, end, capital) {
  const office = OFFICE[role]
  const is = TR_IS[role]
  if (start === end) {
    return {
      en: `${name.en} was ${office.en} in ${start}, seated at ${capital.en}.`,
      tr: `${name.tr}, ${start} yılında ${capital.tr} merkezli ${office.tr}${is}.`,
      ar: `${name.ar} ${office.ar} سنة ${start}، ومركزه ${capital.ar}.`,
      sq: `${name.sq} qe ${office.sq} më ${start}, me qendër në ${capital.sq}.`,
    }
  }
  return {
    en: `${name.en} was ${office.en} from ${start} to ${end}, seated at ${capital.en}.`,
    tr: `${name.tr}, ${start}–${end} yıllarında ${capital.tr} merkezli ${office.tr}${is}.`,
    ar: `${name.ar} ${office.ar} بين ${start} و${end}، ومركزه ${capital.ar}.`,
    sq: `${name.sq} qe ${office.sq} nga ${start} deri në ${end}, me qendër në ${capital.sq}.`,
  }
}

function row(id, line, realm, start, end, en, tr, ar, sq, cap, role = 'caliph') {
  const name = L(en, tr, ar, sq)
  const capital = CAP[cap]
  if (!capital) throw new Error(`${id}: unknown capital ${cap}`)
  return { id, line, role, realm, start, end, name, capital, note: noteFor(role, name, start, end, capital), long: null }
}
const main = (id, realm, start, end, en, tr, ar, sq, cap) =>
  row(id, 'main', realm, start, end, en, tr, ar, sq, cap)
const other = (id, realm, start, end, en, tr, ar, sq, cap) =>
  row(id, 'contemporary', realm, start, end, en, tr, ar, sq, cap)
const sultan = (id, realm, start, end, en, tr, ar, sq, cap) =>
  row(id, 'contemporary', realm, start, end, en, tr, ar, sq, cap, 'sultan')
const bey = (id, realm, start, end, en, tr, ar, sq, cap) =>
  row(id, 'contemporary', realm, start, end, en, tr, ar, sq, cap, 'bey')

const caliphs = [
  main('abu-bakr', 'rashidun', 632, 634, 'Abu Bakr', 'Ebubekir', 'أبو بكر', 'Ebu Bekri', 'madinah'),
  main('umar', 'rashidun', 634, 644, 'Umar', 'Ömer', 'عمر', 'Omeri', 'madinah'),
  main('uthman', 'rashidun', 644, 656, 'Uthman', 'Osman', 'عثمان', 'Othmani', 'madinah'),
  main('ali', 'rashidun', 656, 661, 'Ali', 'Ali', 'علي', 'Aliu', 'kufa'),
  main('hasan', 'rashidun', 661, 661, 'Hasan ibn Ali', 'Hasan bin Ali', 'الحسن بن علي', 'Hasan ibn Aliu', 'kufa'),
  main('muawiya', 'umayyad', 661, 680, 'Muawiya I', 'Muaviye', 'معاوية', 'Muaviu', 'damascus'),
  main('yazid-i', 'umayyad', 680, 683, 'Yazid I', 'I. Yezid', 'يزيد', 'Jezidi I', 'damascus'),
  main('muawiya-ii', 'umayyad', 683, 684, 'Muawiya II', 'II. Muaviye', 'معاوية الثاني', 'Muaviu II', 'damascus'),
  main('marwan-i', 'umayyad', 684, 685, 'Marwan I', 'I. Mervan', 'مروان', 'Mervani I', 'damascus'),
  main('abd-al-malik', 'umayyad', 685, 705, 'Abd al-Malik', 'Abdülmelik', 'عبد الملك', 'Abdulmeliku', 'damascus'),
  main('al-walid', 'umayyad', 705, 715, 'al-Walid I', 'I. Velid', 'الوليد', 'Velidi I', 'damascus'),
  main('sulayman', 'umayyad', 715, 717, 'Sulayman', 'Süleyman bin Abdülmelik', 'سليمان', 'Sulejmani', 'damascus'),
  main('umar-ii', 'umayyad', 717, 720, 'Umar II', 'Ömer bin Abdülaziz', 'عمر بن عبد العزيز', 'Omeri II', 'damascus'),
  main('yazid-ii', 'umayyad', 720, 724, 'Yazid II', 'II. Yezid', 'يزيد الثاني', 'Jezidi II', 'damascus'),
  main('hisham', 'umayyad', 724, 743, 'Hisham', 'Hişam', 'هشام', 'Hishami', 'damascus'),
  main('al-walid-ii', 'umayyad', 743, 744, 'al-Walid II', 'II. Velid', 'الوليد الثاني', 'Velidi II', 'damascus'),
  main('yazid-iii', 'umayyad', 744, 744, 'Yazid III', 'III. Yezid', 'يزيد الثالث', 'Jezidi III', 'damascus'),
  main('ibrahim-umayyad', 'umayyad', 744, 744, 'Ibrahim', 'İbrahim bin Velid', 'إبراهيم', 'Ibrahimi', 'damascus'),
  main('marwan-ii', 'umayyad', 744, 750, 'Marwan II', 'II. Mervan', 'مروان الثاني', 'Mervani II', 'harran'),
  main('al-saffah', 'abbasid', 750, 754, 'al-Saffah', 'Seffah', 'السفاح', 'Seffahu', 'kufa'),
  main('al-mansur', 'abbasid', 754, 775, 'al-Mansur', 'Mansur', 'المنصور', 'Mensuri', 'baghdad'),
  main('al-mahdi', 'abbasid', 775, 785, 'al-Mahdi', 'Mehdi', 'المهدي', 'Mehdiu', 'baghdad'),
  main('al-hadi', 'abbasid', 785, 786, 'al-Hadi', 'Hadi', 'الهادي', 'Hadiu', 'baghdad'),
  main('harun', 'abbasid', 786, 809, 'Harun al-Rashid', 'Harun Reşid', 'هارون الرشيد', 'Harun er-Rreshidi', 'baghdad'),
  main('al-amin', 'abbasid', 809, 813, 'al-Amin', 'Emin', 'الأمين', 'Emini', 'baghdad'),
  main('al-mamun', 'abbasid', 813, 833, "al-Ma'mun", 'Me’mun', 'المأمون', "Me'muni", 'baghdad'),
  main('al-mutasim', 'abbasid', 833, 842, "al-Mu'tasim", 'Mutasım', 'المعتصم', 'Mutasimi', 'samarra'),
  main('al-wathiq', 'abbasid', 842, 847, 'al-Wathiq', 'Vasık', 'الواثق', 'Vathiku', 'samarra'),
  main('al-mutawakkil', 'abbasid', 847, 861, 'al-Mutawakkil', 'Mütevekkil', 'المتوكل', 'Mutevekkili', 'samarra'),
  main('al-muntasir', 'abbasid', 861, 862, 'al-Muntasir', 'Muntasır', 'المنتصر', 'Muntasiri', 'samarra'),
  main('al-mustain', 'abbasid', 862, 866, "al-Musta'in", 'Müstain', 'المستعين', 'Mustaini', 'samarra'),
  main('al-mutazz', 'abbasid', 866, 869, "al-Mu'tazz", 'Mutazz', 'المعتز', 'Mutazzi', 'samarra'),
  main('al-muhtadi', 'abbasid', 869, 870, 'al-Muhtadi', 'Mühtedi', 'المهتدي', 'Muhtediu', 'samarra'),
  main('al-mutamid', 'abbasid', 870, 892, "al-Mu'tamid", 'Mutemid', 'المعتمد', 'Mutemidi', 'samarra'),
  main('al-mutadid', 'abbasid', 892, 902, "al-Mu'tadid", 'Mutazıd', 'المعتضد', 'Mutadidi', 'baghdad'),
  main('al-muktafi', 'abbasid', 902, 908, 'al-Muktafi', 'Müktedi', 'المكتفي', 'Muktafiu', 'baghdad'),
  main('al-muqtadir', 'abbasid', 908, 932, 'al-Muqtadir', 'Muktedir', 'المقتدر', 'Muktediri', 'baghdad'),
  main('al-qahir', 'abbasid', 932, 934, 'al-Qahir', 'Kahir', 'القاهر', 'Kahiri', 'baghdad'),
  main('al-radi', 'abbasid', 934, 940, "al-Radi", 'Razi', 'الراضي', 'Radiu', 'baghdad'),
  main('al-muttaqi', 'abbasid', 940, 944, 'al-Muttaqi', 'Müttaki', 'المتقي', 'Muttakiu', 'baghdad'),
  main('al-mustakfi', 'abbasid', 944, 946, 'al-Mustakfi', 'Müstekfi', 'المستكفي', 'Mustekfiu', 'baghdad'),
  main('al-muti', 'abbasid', 946, 974, "al-Muti", 'Muti', 'المطيع', 'Mutiu', 'baghdad'),
  main('al-tai', 'abbasid', 974, 991, "al-Ta'i", 'Tai', 'الطائع', 'Taiu', 'baghdad'),
  main('al-qadir', 'abbasid', 991, 1031, "al-Qadir", 'Kadir', 'القادر', 'Kadiri', 'baghdad'),
  main('al-qaim', 'abbasid', 1031, 1075, "al-Qa'im", 'Kaim', 'القائم', 'Kaimi', 'baghdad'),
  main('al-muqtadi', 'abbasid', 1075, 1094, 'al-Muqtadi', 'Muktedi', 'المقتدي', 'Muktediu', 'baghdad'),
  main('al-mustazhir', 'abbasid', 1094, 1118, 'al-Mustazhir', 'Müstazhir', 'المستظهر', 'Mustazhiri', 'baghdad'),
  main('al-mustarshid', 'abbasid', 1118, 1135, 'al-Mustarshid', 'Müsterşid', 'المسترشد', 'Mustershidi', 'baghdad'),
  main('al-rashid-abbasid', 'abbasid', 1135, 1136, 'al-Rashid', 'Raşid', 'الراشد', 'Rashidi', 'baghdad'),
  main('al-muqtafi', 'abbasid', 1136, 1160, 'al-Muqtafi', 'Muktefi', 'المقتفي', 'Muktefiu', 'baghdad'),
  main('al-mustanjid', 'abbasid', 1160, 1170, 'al-Mustanjid', 'Müstenjid', 'المستنجد', 'Mustenxhidi', 'baghdad'),
  main('al-mustadi', 'abbasid', 1170, 1180, 'al-Mustadi', 'Müstazı', 'المستضيء', 'Mustadiu', 'baghdad'),
  main('al-nasir', 'abbasid', 1180, 1225, 'al-Nasir', 'Nasır', 'الناصر', 'Nasiri', 'baghdad'),
  main('al-zahir', 'abbasid', 1225, 1226, 'al-Zahir', 'Zahir', 'الظاهر', 'Dhahiri', 'baghdad'),
  main('al-mustansir', 'abbasid', 1226, 1242, 'al-Mustansir', 'Müstansır', 'المستنصر', 'Mustansiri', 'baghdad'),
  main('al-mustasim', 'abbasid', 1242, 1258, "al-Musta'sim", 'Mustasım', 'المستعصم', 'Mustasimi', 'baghdad'),
  main('al-mustansir-ii', 'cairo', 1261, 1262, 'al-Mustansir II', 'II. Müstansır', 'المستنصر الثاني', 'Mustansiri II', 'cairo'),
  main('al-hakim-i', 'cairo', 1262, 1302, 'al-Hakim I', 'I. Hakim', 'الحاكم', 'Hakimi I', 'cairo'),
  main('al-mustakfi-i', 'cairo', 1302, 1340, 'al-Mustakfi I', 'I. Müstekfi', 'المستكفي', 'Mustekfiu I', 'cairo'),
  main('al-wathiq-i', 'cairo', 1340, 1341, 'al-Wathiq I', 'I. Vasık', 'الواثق', 'Vathiku I', 'cairo'),
  main('al-hakim-ii', 'cairo', 1341, 1352, 'al-Hakim II', 'II. Hakim', 'الحاكم الثاني', 'Hakimi II', 'cairo'),
  main('al-mutadid-i', 'cairo', 1352, 1362, "al-Mu'tadid I", 'I. Mutazıd', 'المعتضد', 'Mutadidi I', 'cairo'),
  main('al-mutawakkil-i', 'cairo', 1362, 1383, 'al-Mutawakkil I', 'I. Mütevekkil', 'المتوكل', 'Mutevekkili I', 'cairo'),
  main('al-wathiq-ii', 'cairo', 1383, 1386, 'al-Wathiq II', 'II. Vasık', 'الواثق الثاني', 'Vathiku II', 'cairo'),
  main('al-mutasim-cairo', 'cairo', 1386, 1389, "al-Mu'tasim", 'Mutasım', 'المعتصم', 'Mutasimi', 'cairo'),
  main('al-mutawakkil-restored', 'cairo', 1389, 1406, 'al-Mutawakkil I', 'I. Mütevekkil', 'المتوكل', 'Mutevekkili I', 'cairo'),
  main('al-mustain-cairo', 'cairo', 1406, 1414, "al-Musta'in", 'Müstain', 'المستعين', 'Mustaini', 'cairo'),
  main('al-mutadid-ii', 'cairo', 1414, 1441, "al-Mu'tadid II", 'II. Mutazıd', 'المعتضد الثاني', 'Mutadidi II', 'cairo'),
  main('al-mustakfi-ii', 'cairo', 1441, 1451, 'al-Mustakfi II', 'II. Müstekfi', 'المستكفي الثاني', 'Mustekfiu II', 'cairo'),
  main('al-qaim-cairo', 'cairo', 1451, 1455, "al-Qa'im", 'Kaim', 'القائم', 'Kaimi', 'cairo'),
  main('al-mustanjid-cairo', 'cairo', 1455, 1479, 'al-Mustanjid', 'Müstenjid', 'المستنجد', 'Mustenxhidi', 'cairo'),
  main('al-mutawakkil-ii', 'cairo', 1479, 1497, 'al-Mutawakkil II', 'II. Mütevekkil', 'المتوكل الثاني', 'Mutevekkili II', 'cairo'),
  main('al-mustamsik', 'cairo', 1497, 1508, 'al-Mustamsik', 'Müstamsık', 'المستمسك', 'Mustemsiku', 'cairo'),
  main('al-mutawakkil-iii', 'cairo', 1508, 1517, 'al-Mutawakkil III', 'III. Mütevekkil', 'المتوكل الثالث', 'Mutevekkili III', 'cairo'),
  main('selim-i', 'ottoman', 1517, 1520, 'Selim I', 'Yavuz Sultan Selim', 'سليم الأول', 'Selimi I', 'istanbul'),
  main('suleiman-i', 'ottoman', 1520, 1566, 'Süleyman I', 'Kanuni Sultan Süleyman', 'سليمان القانوني', 'Sulejmani', 'istanbul'),
  main('selim-ii', 'ottoman', 1566, 1574, 'Selim II', 'II. Selim', 'سليم الثاني', 'Selimi II', 'istanbul'),
  main('murad-iii', 'ottoman', 1574, 1595, 'Murad III', 'III. Murad', 'مراد الثالث', 'Muradi III', 'istanbul'),
  main('mehmed-iii', 'ottoman', 1595, 1603, 'Mehmed III', 'III. Mehmed', 'محمد الثالث', 'Mehmedi III', 'istanbul'),
  main('ahmed-i', 'ottoman', 1603, 1617, 'Ahmed I', 'I. Ahmed', 'أحمد الأول', 'Ahmedi I', 'istanbul'),
  main('mustafa-i', 'ottoman', 1617, 1618, 'Mustafa I', 'I. Mustafa', 'مصطفى الأول', 'Mustafai I', 'istanbul'),
  main('osman-ii', 'ottoman', 1618, 1622, 'Osman II', 'II. Osman', 'عثمان الثاني', 'Osmani II', 'istanbul'),
  main('mustafa-i-restored', 'ottoman', 1622, 1623, 'Mustafa I', 'I. Mustafa', 'مصطفى الأول', 'Mustafai I', 'istanbul'),
  main('murad-iv', 'ottoman', 1623, 1640, 'Murad IV', 'IV. Murad', 'مراد الرابع', 'Muradi IV', 'istanbul'),
  main('ibrahim-ottoman', 'ottoman', 1640, 1648, 'Ibrahim', 'Sultan İbrahim', 'إبراهيم', 'Sulltan Ibrahimi', 'istanbul'),
  main('mehmed-iv', 'ottoman', 1648, 1687, 'Mehmed IV', 'IV. Mehmed', 'محمد الرابع', 'Mehmedi IV', 'istanbul'),
  main('suleiman-ii', 'ottoman', 1687, 1691, 'Süleyman II', 'II. Süleyman', 'سليمان الثاني', 'Sulejmani II', 'istanbul'),
  main('ahmed-ii', 'ottoman', 1691, 1695, 'Ahmed II', 'II. Ahmed', 'أحمد الثاني', 'Ahmedi II', 'istanbul'),
  main('mustafa-ii', 'ottoman', 1695, 1703, 'Mustafa II', 'II. Mustafa', 'مصطفى الثاني', 'Mustafai II', 'istanbul'),
  main('ahmed-iii', 'ottoman', 1703, 1730, 'Ahmed III', 'III. Ahmed', 'أحمد الثالث', 'Ahmedi III', 'istanbul'),
  main('mahmud-i', 'ottoman', 1730, 1754, 'Mahmud I', 'I. Mahmud', 'محمود الأول', 'Mahmudi I', 'istanbul'),
  main('osman-iii', 'ottoman', 1754, 1757, 'Osman III', 'III. Osman', 'عثمان الثالث', 'Osmani III', 'istanbul'),
  main('mustafa-iii', 'ottoman', 1757, 1774, 'Mustafa III', 'III. Mustafa', 'مصطفى الثالث', 'Mustafai III', 'istanbul'),
  main('abdulhamid-i', 'ottoman', 1774, 1789, 'Abdülhamid I', 'I. Abdülhamid', 'عبد الحميد الأول', 'Abdylhamidi I', 'istanbul'),
  main('selim-iii', 'ottoman', 1789, 1807, 'Selim III', 'III. Selim', 'سليم الثالث', 'Selimi III', 'istanbul'),
  main('mustafa-iv', 'ottoman', 1807, 1808, 'Mustafa IV', 'IV. Mustafa', 'مصطفى الرابع', 'Mustafai IV', 'istanbul'),
  main('mahmud-ii', 'ottoman', 1808, 1839, 'Mahmud II', 'II. Mahmud', 'محمود الثاني', 'Mahmudi II', 'istanbul'),
  main('abdulmejid-i', 'ottoman', 1839, 1861, 'Abdülmecid I', 'Sultan Abdülmecid', 'عبد المجيد الأول', 'Abdylmexhidi I', 'istanbul'),
  main('abdulaziz', 'ottoman', 1861, 1876, 'Abdülaziz', 'Abdülaziz', 'عبد العزيز', 'Abdulazizi', 'istanbul'),
  main('murad-v', 'ottoman', 1876, 1876, 'Murad V', 'V. Murad', 'مراد الخامس', 'Muradi V', 'istanbul'),
  main('abdulhamid-ii', 'ottoman', 1876, 1909, 'Abdülhamid II', 'II. Abdülhamid', 'عبد الحميد الثاني', 'Abdylhamidi II', 'istanbul'),
  main('mehmed-v', 'ottoman', 1909, 1918, 'Mehmed V', 'V. Mehmed', 'محمد الخامس', 'Mehmedi V', 'istanbul'),
  main('mehmed-vi', 'ottoman', 1918, 1922, 'Mehmed VI', 'VI. Mehmed Vahdettin', 'محمد السادس', 'Mehmedi VI', 'istanbul'),
  main('abdulmejid-ii', 'ottoman', 1922, 1924, 'Abdülmecid II', 'Halife Abdülmecid Efendi', 'عبد المجيد الثاني', 'Abdylmexhidi II', 'istanbul'),
  other('abd-al-rahman-iii', 'cordoba', 929, 961, 'Abd al-Rahman III', 'III. Abdurrahman', 'عبد الرحمن الثالث', 'Abdurrahmani III', 'cordoba'),
  other('al-hakam-ii', 'cordoba', 961, 976, 'al-Hakam II', 'II. Hakem', 'الحكم الثاني', 'Hakemi II', 'cordoba'),
  other('hisham-ii', 'cordoba', 976, 1009, 'Hisham II', 'II. Hişam', 'هشام الثاني', 'Hishami II', 'cordoba'),
  other('hisham-iii', 'cordoba', 1027, 1031, 'Hisham III', 'III. Hişam', 'هشام الثالث', 'Hishami III', 'cordoba'),
  other('al-mahdi-fatimid', 'fatimid', 909, 934, 'al-Mahdi', 'Ubeydullah el-Mehdi', 'المهدي', 'Mehdiu', 'mahdia'),
  other('al-qaim-fatimid', 'fatimid', 934, 946, "al-Qa'im", 'Kaim', 'القائم', 'Kaimi', 'mahdia'),
  other('al-mansur-fatimid', 'fatimid', 946, 953, 'al-Mansur', 'Mansur', 'المنصور', 'Mensuri', 'mansuriyya'),
  other('al-muizz', 'fatimid', 953, 975, "al-Mu'izz", 'Muiz', 'المعز', 'Muizzi', 'cairo'),
  other('al-aziz', 'fatimid', 975, 996, 'al-Aziz', 'Aziz', 'العزيز', 'Azizi', 'cairo'),
  other('al-hakim-fatimid', 'fatimid', 996, 1021, 'al-Hakim', 'Hakim', 'الحاكم', 'Hakimi', 'cairo'),
  other('al-zahir-fatimid', 'fatimid', 1021, 1036, 'al-Zahir', 'Zahir', 'الظاهر', 'Dhahiri', 'cairo'),
  other('al-mustansir-fatimid', 'fatimid', 1036, 1094, 'al-Mustansir', 'Müstansır', 'المستنصر', 'Mustansiri', 'cairo'),
  other('al-mustali', 'fatimid', 1094, 1101, "al-Musta'li", 'Müstali', 'المستعلي', 'Mustaliu', 'cairo'),
  other('al-amir', 'fatimid', 1101, 1130, 'al-Amir', 'Amir', 'الآمر', 'Amiri', 'cairo'),
  other('al-hafiz', 'fatimid', 1130, 1149, 'al-Hafiz', 'Hafız', 'الحافظ', 'Hafizi', 'cairo'),
  other('al-zafir', 'fatimid', 1149, 1154, 'al-Zafir', 'Zafir', 'الظافر', 'Dhafiri', 'cairo'),
  other('al-faiz', 'fatimid', 1154, 1160, "al-Fa'iz", 'Faiz', 'الفائز', 'Faizi', 'cairo'),
  other('al-adid', 'fatimid', 1160, 1171, 'al-Adid', 'Adid', 'العاضد', 'Adidi', 'cairo'),
  other('abd-al-mumin', 'almohad', 1147, 1163, "Abd al-Mu'min", 'Abdülmümin', 'عبد المؤمن', 'Abdulmu’mini', 'marrakesh'),
  other('abu-yaqub-yusuf', 'almohad', 1163, 1184, 'Abu Yaqub Yusuf', 'Ebu Yakub Yusuf', 'أبو يعقوب يوسف', 'Ebu Jakub Jusufi', 'marrakesh'),
  other('yaqub-al-mansur', 'almohad', 1184, 1199, 'Yaqub al-Mansur', 'Yakub el-Mansur', 'يعقوب المنصور', 'Jakub el-Mansuri', 'marrakesh'),
  other('al-nasir-almohad', 'almohad', 1199, 1213, 'al-Nasir', 'Nasır', 'الناصر', 'Nasiri', 'marrakesh'),
  other('yusuf-ii-almohad', 'almohad', 1213, 1224, 'Yusuf II al-Mustansir', 'II. Yusuf Müstansır', 'يوسف المستنصر', 'Jusufi II', 'marrakesh'),
  other('al-adil-almohad', 'almohad', 1224, 1227, 'al-Adil', 'Adil', 'العادل', 'Adili', 'marrakesh'),
  other('al-mamun-almohad', 'almohad', 1227, 1232, "al-Ma'mun", 'Me’mun', 'المأمون', "Me'muni", 'marrakesh'),
  other('al-rashid-almohad', 'almohad', 1232, 1242, 'al-Rashid', 'Reşid', 'الرشيد', 'Rreshidi', 'marrakesh'),
  other('al-said-almohad', 'almohad', 1242, 1248, 'al-Said', 'Said', 'السعيد', 'Saidi', 'marrakesh'),
  other('al-murtada-almohad', 'almohad', 1248, 1266, 'al-Murtada', 'Murtaza', 'المرتضى', 'Murtadaja', 'marrakesh'),
  other('al-wathiq-almohad', 'almohad', 1266, 1269, 'al-Wathiq', 'Vasık', 'الواثق', 'Vathiku', 'marrakesh'),
  // Great Seljuks (Büyük Selçuklu Devleti), 1040-1157.
  sultan('tughril', 'seljuk', 1040, 1063, 'Tughril Beg', 'Tuğrul Bey', 'طغرل بك', 'Tugrul Beu', 'rayy'),
  sultan('alp-arslan', 'seljuk', 1063, 1072, 'Alp Arslan', 'Alparslan', 'ألب أرسلان', 'Alp Arslani', 'rayy'),
  sultan('malik-shah-i', 'seljuk', 1072, 1092, 'Malik-Shah I', 'Melikşah', 'ملكشاه', 'Melikshahu', 'isfahan'),
  sultan('mahmud-seljuk', 'seljuk', 1092, 1094, 'Mahmud I', 'I. Mahmud', 'محمود الأول', 'Mahmudi I', 'isfahan'),
  sultan('barkiyaruq', 'seljuk', 1094, 1105, 'Barkiyaruq', 'Berkyaruk', 'بركياروق', 'Berkjaruku', 'rayy'),
  sultan('muhammad-tapar', 'seljuk', 1105, 1118, 'Muhammad I Tapar', 'Muhammed Tapar', 'محمد تبر', 'Muhamed Tapari', 'isfahan'),
  sultan('sanjar', 'seljuk', 1118, 1157, 'Ahmad Sanjar', 'Sultan Sencer', 'أحمد سنجر', 'Ahmed Senxheri', 'merv'),
  // Seljuks of Rum (Türkiye Selçukluları), 1077-1308.
  sultan('suleyman-rum', 'rum', 1077, 1086, 'Suleiman ibn Qutalmish', 'Kutalmışoğlu Süleyman Şah', 'سليمان بن قتلمش', 'Sulejman ibn Kutalmishi', 'iznik'),
  sultan('kilij-arslan-i', 'rum', 1092, 1107, 'Kilij Arslan I', 'I. Kılıç Arslan', 'قلج أرسلان الأول', 'Kiliç Arslani I', 'iznik'),
  sultan('malik-shah-rum', 'rum', 1110, 1116, 'Malik Shah', 'Melikşah', 'ملكشاه', 'Melikshahu', 'konya'),
  sultan('masud-i', 'rum', 1116, 1156, 'Masud I', 'I. Mesud', 'مسعود الأول', 'Mesudi I', 'konya'),
  sultan('kilij-arslan-ii', 'rum', 1156, 1192, 'Kilij Arslan II', 'II. Kılıç Arslan', 'قلج أرسلان الثاني', 'Kiliç Arslani II', 'konya'),
  sultan('kaykhusraw-i', 'rum', 1192, 1196, 'Kaykhusraw I', 'I. Gıyaseddin Keyhüsrev', 'كيخسرو الأول', 'Kejhusrevi I', 'konya'),
  sultan('suleyman-ii-rum', 'rum', 1196, 1204, 'Suleiman II', 'II. Süleyman Şah', 'سليمان الثاني', 'Sulejmani II', 'konya'),
  sultan('kilij-arslan-iii', 'rum', 1204, 1205, 'Kilij Arslan III', 'III. Kılıç Arslan', 'قلج أرسلان الثالث', 'Kiliç Arslani III', 'konya'),
  sultan('kaykhusraw-i-restored', 'rum', 1205, 1211, 'Kaykhusraw I', 'I. Gıyaseddin Keyhüsrev', 'كيخسرو الأول', 'Kejhusrevi I', 'konya'),
  sultan('kaykawus-i', 'rum', 1211, 1220, 'Kaykawus I', 'I. İzzeddin Keykâvus', 'كيكاوس الأول', 'Kejkavusi I', 'konya'),
  sultan('kayqubad-i', 'rum', 1220, 1237, 'Kayqubad I', 'I. Alâeddin Keykubad', 'كيقباد الأول', 'Kejkubadi I', 'konya'),
  sultan('kaykhusraw-ii', 'rum', 1237, 1246, 'Kaykhusraw II', 'II. Gıyaseddin Keyhüsrev', 'كيخسرو الثاني', 'Kejhusrevi II', 'konya'),
  sultan('kaykawus-ii', 'rum', 1246, 1262, 'Kaykawus II', 'II. İzzeddin Keykâvus', 'كيكاوس الثاني', 'Kejkavusi II', 'konya'),
  sultan('kilij-arslan-iv', 'rum', 1262, 1265, 'Kilij Arslan IV', 'IV. Kılıç Arslan', 'قلج أرسلان الرابع', 'Kiliç Arslani IV', 'konya'),
  sultan('kaykhusraw-iii', 'rum', 1265, 1284, 'Kaykhusraw III', 'III. Gıyaseddin Keyhüsrev', 'كيخسرو الثالث', 'Kejhusrevi III', 'konya'),
  sultan('masud-ii', 'rum', 1284, 1297, 'Masud II', 'II. Mesud', 'مسعود الثاني', 'Mesudi II', 'konya'),
  sultan('kayqubad-iii', 'rum', 1298, 1302, 'Kayqubad III', 'III. Alâeddin Keykubad', 'كيقباد الثالث', 'Kejkubadi III', 'konya'),
  sultan('masud-ii-restored', 'rum', 1303, 1308, 'Masud II', 'II. Mesud', 'مسعود الثاني', 'Mesudi II', 'konya'),
  // The Ottoman state before the caliphate passed to it, 1299-1516.
  bey('osman-i', 'ottoman-state', 1299, 1324, 'Osman I', 'Osman Gazi', 'عثمان الأول', 'Osmani I', 'sogut'),
  bey('orhan', 'ottoman-state', 1324, 1362, 'Orhan', 'Orhan Gazi', 'أورخان', 'Orhani', 'bursa'),
  sultan('murad-i', 'ottoman-state', 1362, 1389, 'Murad I', 'I. Murad', 'مراد الأول', 'Muradi I', 'edirne'),
  sultan('bayezid-i', 'ottoman-state', 1389, 1402, 'Bayezid I', 'Yıldırım Bayezid', 'بايزيد الأول', 'Bajaziti I', 'edirne'),
  sultan('mehmed-i', 'ottoman-state', 1413, 1421, 'Mehmed I', 'Çelebi Mehmed', 'محمد الأول', 'Mehmedi I', 'edirne'),
  sultan('murad-ii', 'ottoman-state', 1421, 1444, 'Murad II', 'II. Murad', 'مراد الثاني', 'Muradi II', 'edirne'),
  sultan('mehmed-ii-first', 'ottoman-state', 1444, 1446, 'Mehmed II', 'II. Mehmed', 'محمد الثاني', 'Mehmedi II', 'edirne'),
  sultan('murad-ii-restored', 'ottoman-state', 1446, 1451, 'Murad II', 'II. Murad', 'مراد الثاني', 'Muradi II', 'edirne'),
  sultan('mehmed-ii', 'ottoman-state', 1451, 1481, 'Mehmed II', 'Fatih Sultan Mehmed', 'محمد الفاتح', 'Mehmedi II', 'istanbul'),
  sultan('bayezid-ii', 'ottoman-state', 1481, 1512, 'Bayezid II', 'II. Bayezid', 'بايزيد الثاني', 'Bajaziti II', 'istanbul'),
  sultan('selim-i-sultan', 'ottoman-state', 1512, 1516, 'Selim I', 'Yavuz Sultan Selim', 'سليم الأول', 'Selimi I', 'istanbul'),
]

const LONG = {
  hasan: L(
    'Hasan, the Prophet’s grandson, was acknowledged as caliph after Ali’s death in 661. Many Sunni scholars count him as the fifth of the Rightly-Guided Caliphs. After a few months he made peace with Muawiya and handed him the caliphate, ending the first civil war.',
    'Peygamber’in torunu Hasan, 661’de Ali’nin vefatından sonra halife olarak biat gördü. Sünni âlimlerin çoğu onu Hulefâ-i Râşidîn’in beşincisi sayar. Birkaç ay sonra Muaviye ile anlaştı ve hilafeti ona bırakarak ilk iç savaşı sona erdirdi.',
    'بويع الحسن، حفيد النبي، بالخلافة بعد مقتل علي سنة 661، ويعدّه كثير من علماء أهل السنة خامس الخلفاء الراشدين. وبعد أشهر صالح معاوية وتنازل له عن الخلافة، فانتهت الفتنة الأولى.',
    'Hasani, nipi i Pejgamberit, u pranua si halife pas vdekjes së Aliut më 661. Shumë dijetarë sunitë e numërojnë si të pestin ndër Halifët e Drejtë. Pas disa muajsh bëri paqe me Muavinë dhe ia la hilafetin, duke i dhënë fund luftës së parë civile.',
  ),
  'abd-al-malik': L(
    'Abd al-Malik ended the Second Fitna: Ibn al-Zubayr, who had claimed the caliphate from Makkah since 683 and held the Hijaz and Iraq for a time, was defeated in 692. He made Arabic the language of administration, introduced Islamic dinars and dirhams, and built the Dome of the Rock in Jerusalem (691–692).',
    'Abdülmelik İkinci Fitne’yi bitirdi: 683’ten beri Mekke’den hilafet iddia eden ve bir süre Hicaz ile Irak’a hâkim olan İbn Zübeyr 692’de yenildi. Divan dilini Arapça yaptı, İslami dinar ve dirhemi çıkardı, Kudüs’te Kubbetü’s-Sahra’yı inşa ettirdi (691–692).',
    'أنهى عبد الملك الفتنة الثانية: فقد هُزم عبد الله بن الزبير سنة 692، وكان يدّعي الخلافة من مكة منذ 683 وسيطر حيناً على الحجاز والعراق. وعرّب الدواوين وسكّ الدينار والدرهم الإسلاميين، وبنى قبة الصخرة في القدس (691–692).',
    'Abdulmeliku i dha fund Fitnes së Dytë: Ibn Zubejri, që pretendonte hilafetin nga Meka që nga 683 dhe për një kohë mbante Hixhazin e Irakun, u mund më 692. Bëri arabishten gjuhë të administratës, nxori dinarin dhe dirhemin islam dhe ndërtoi Kubenë e Shkëmbit në Kudus (691–692).',
  ),
  'marwan-ii': L(
    'Marwan II moved the court from Damascus to Harran in northern Mesopotamia. He was defeated by the Abbasid revolution at the Battle of the Zab in 750 and killed in Egypt.',
    'II. Mervan sarayı Şam’dan Kuzey Mezopotamya’daki Harran’a taşıdı. 750’de Zap Muharebesi’nde Abbasi devrimi karşısında yenildi ve Mısır’da öldürüldü.',
    'نقل مروان الثاني البلاط من دمشق إلى حرّان في شمال بلاد الرافدين. هزمته الثورة العباسية في معركة الزاب سنة 750 وقُتل في مصر.',
    'Mervani II e zhvendosi oborrin nga Damasku në Harran, në Mesopotaminë veriore. U mund nga revolucioni abasit në betejën e Zabit më 750 dhe u vra në Egjipt.',
  ),
  'al-mansur': L(
    'al-Mansur founded Baghdad in 762 and settled the Abbasid seat there; before that the court sat near Kufa.',
    'Mansur 762’de Bağdat’ı kurdu ve Abbasi merkezini oraya bağladı; ondan önce saray Kufe yakınındaydı.',
    'أسس المنصور بغداد سنة 762 وجعلها مقر العباسيين؛ وكان البلاط قبل ذلك قرب الكوفة.',
    'Mensuri e themeloi Bagdadin më 762 dhe e vendosi aty qendrën abasite; më parë oborri ndodhej pranë Kufës.',
  ),
  harun: L(
    'Harun al-Rashid ruled from Baghdad, and from about 796 he held his court at Raqqa on the Euphrates. His reign was the high point of the Abbasid court, though the far west and parts of the east were already slipping from direct control.',
    'Harun Reşid Bağdat’tan hüküm sürdü ve yaklaşık 796’dan itibaren sarayını Fırat kıyısındaki Rakka’da tuttu. Saltanatı Abbasi sarayının doruk noktasıdır; yine de uzak batı ve doğunun bir kısmı doğrudan denetimden çıkmaya başlamıştı.',
    'حكم هارون الرشيد من بغداد، ومنذ نحو 796 أقام بلاطه في الرقة على الفرات. كان عهده ذروة البلاط العباسي، وإن كان أقصى الغرب وبعض المشرق قد بدأ ينفلت من الحكم المباشر.',
    'Harun er-Rreshidi sundoi nga Bagdadi dhe nga rreth vitit 796 e mbajti oborrin në Rakka, buzë Eufratit. Mbretërimi i tij ishte kulmi i oborrit abasit, edhe pse perëndimi i largët dhe pjesë të lindjes kishin nisur t’i dilnin nga kontrolli i drejtpërdrejtë.',
  ),
  'al-mamun': L(
    'al-Ma’mun won the civil war against his brother al-Amin and ruled from Merv in Khurasan until 818 before returning to Baghdad. His reign is remembered for the House of Wisdom and the translation movement.',
    'Me’mun kardeşi Emin’e karşı iç savaşı kazandı ve 818’e kadar Horasan’daki Merv’den hüküm sürdükten sonra Bağdat’a döndü. Saltanatı Beytülhikme ve tercüme hareketiyle anılır.',
    'انتصر المأمون في الحرب الأهلية على أخيه الأمين وحكم من مرو في خراسان حتى 818 ثم عاد إلى بغداد. يُذكر عهده ببيت الحكمة وحركة الترجمة.',
    'Me’muni e fitoi luftën civile ndaj vëllait, Eminit, dhe sundoi nga Merv i Khorasanit deri më 818 përpara se të kthehej në Bagdad. Mbretërimi i tij kujtohet për Shtëpinë e Diturisë dhe lëvizjen e përkthimeve.',
  ),
  'al-mustakfi': L(
    'In 945 the Buyid emir Mu’izz al-Dawla entered Baghdad. From then the Abbasid caliphs kept their religious office and honor but little real power, first under the Buyids and from 1055 under the Seljuks; that is why the map shows only the seat from 945.',
    '945’te Büveyhî emiri Muizzüddevle Bağdat’a girdi. O tarihten sonra Abbasi halifeleri dinî makamlarını ve itibarlarını korudu, ama gerçek güçleri azdı; önce Büveyhîler, 1055’ten itibaren Selçuklular altında. Harita bu yüzden 945’ten sonra yalnızca merkezi gösterir.',
    'دخل الأمير البويهي معز الدولة بغداد سنة 945. ومن ذلك الحين احتفظ الخلفاء العباسيون بمنصبهم الديني وهيبتهم دون سلطة فعلية تُذكر، أولاً تحت البويهيين ثم تحت السلاجقة منذ 1055؛ ولذلك تعرض الخريطة المقر وحده منذ 945.',
    'Në 945 emiri buid Muizz ed-Devle hyri në Bagdad. Që nga atëherë halifët abasitë e ruajtën zyrën fetare dhe nderin, por pak pushtet real, fillimisht nën Buidët dhe nga 1055 nën Selxhukët; prandaj harta tregon vetëm qendrën pas 945.',
  ),
  'al-mustansir-ii': L(
    'Baibars installed al-Mustansir II in Cairo in 1261 to give his Mamluk sultanate religious legitimacy. The Cairo caliphs were ceremonial figures; real power lay with the sultans, and the area drawn here is the Mamluk realm that sheltered them.',
    'Baybars, Memlük sultanlığına dinî meşruiyet kazandırmak için 1261’de II. Müstansır’ı Kahire’de halife ilan etti. Kahire halifeleri törensel kişilerdi; asıl iktidar sultanlardaydı ve burada çizilen alan onları barındıran Memlük ülkesidir.',
    'نصّب بيبرس المستنصر الثاني في القاهرة سنة 1261 ليمنح سلطنته المملوكية شرعية دينية. وكان خلفاء القاهرة رموزاً شرفية، والسلطة الفعلية بيد السلاطين، والرقعة المرسومة هنا هي الدولة المملوكية التي احتضنتهم.',
    'Bajbarsi e instaloi Mustansirin II në Kajro më 1261 për t’i dhënë sulltanatit të tij mamluk legjitimitet fetar. Halifët e Kajros ishin figura ceremoniale; pushteti real ishte te sulltanët dhe zona e vizatuar këtu është shteti mamluk që i strehoi.',
  ),
  'selim-i': L(
    'Selim I conquered Syria and Egypt in 1516–1517, took control of the Hijaz, and took the title Servant of the Two Sanctuaries. Later Ottoman tradition says the last Abbasid caliph in Cairo, al-Mutawakkil III, handed the office to him; historians find no contemporary evidence of a formal transfer, and the Ottomans stressed the caliphal claim mainly from the 18th century on. This atlas lists the Ottoman sultans as caliphs from 1517 because that is the traditional and widespread count.',
    'Yavuz Sultan Selim 1516–1517’de Suriye’yi ve Mısır’ı fethetti, Hicaz’ı denetimine aldı ve Hâdimü’l-Haremeyn unvanını aldı. Sonraki Osmanlı anlatısı, Kahire’deki son Abbasi halifesi III. Mütevekkil’in makamı ona devrettiğini söyler; tarihçiler resmî bir devre dair çağdaş bir kanıt bulamaz ve Osmanlılar halifelik iddiasını esas olarak 18. yüzyıldan sonra öne çıkardı. Bu atlas, geleneksel ve yaygın sayım öyle olduğu için Osmanlı padişahlarını 1517’den itibaren halife olarak listeler.',
    'فتح سليم الأول الشام ومصر في 1516–1517 وبسط نفوذه على الحجاز واتخذ لقب خادم الحرمين الشريفين. وتروي الرواية العثمانية المتأخرة أن آخر خلفاء بني العباس في القاهرة، المتوكل الثالث، تنازل له عن المنصب؛ ولا يجد المؤرخون دليلاً معاصراً على تنازل رسمي، وإنما برز ادعاء الخلافة عند العثمانيين خصوصاً منذ القرن الثامن عشر. ويعدّ هذا الأطلس السلاطين العثمانيين خلفاء منذ 1517 لأن ذلك هو العدّ التقليدي الشائع.',
    'Selimi I pushtoi Sirinë dhe Egjiptin në 1516–1517, mori nën kontroll Hixhazin dhe mori titullin Shërbëtor i dy Haremeve. Tradita e mëvonshme osmane thotë se halifi i fundit abasit në Kajro, Mutevekkili III, ia dorëzoi zyrën; historianët nuk gjejnë dëshmi bashkëkohore për një dorëzim zyrtar dhe osmanët e theksuan pretendimin e hilafetit sidomos nga shekulli XVIII. Ky atlas i rendit sulltanët osmanë si halifë nga 1517 sepse ky është numërimi tradicional dhe i përhapur.',
  ),
  'hisham-ii': L(
    'Hisham II became caliph of Córdoba as a boy; real power lay with his chamberlain al-Mansur (Almanzor) until 1002. He was deposed in 1009, and the caliphate fell into civil war between rival claimants until Hisham III, the last Umayyad caliph of Córdoba, was deposed in 1031.',
    'II. Hişam çocuk yaşta Kurtuba halifesi oldu; fiili iktidar 1002’ye kadar hâcibi el-Mansur’da (Almanzor) idi. 1009’da tahttan indirildi ve hilafet, Kurtuba’nın son Emevi halifesi III. Hişam’ın 1031’de indirilmesine kadar rakip hak sahipleri arasında iç savaşa sürüklendi.',
    'تولى هشام الثاني خلافة قرطبة صبياً، وكانت السلطة الفعلية بيد حاجبه المنصور (المنصور بن أبي عامر) حتى سنة 1002. خُلع سنة 1009 وغرقت الخلافة في حرب أهلية بين مدّعين متنافسين حتى خُلع هشام الثالث، آخر خلفاء بني أمية في قرطبة، سنة 1031.',
    'Hishami II u bë halife i Kordovës si djalosh; pushteti real ishte te kryeministri i tij, al-Mansuri (Almanzor), deri më 1002. U rrëzua më 1009 dhe hilafeti u zhyt në luftë civile mes pretendentëve rivalë, deri sa Hishami III, halifi i fundit emevit i Kordovës, u rrëzua më 1031.',
  ),
  'al-muizz': L(
    'al-Mu’izz moved the Fatimid caliphate from Ifriqiya to Egypt: his general Jawhar conquered it in 969 and founded Cairo, and the caliph arrived in 973. It is drawn as a Muslim caliphate of its own age.',
    'Muiz, Fatımi hilafetini İfrikiye’den Mısır’a taşıdı: kumandanı Cevher 969’da Mısır’ı fethedip Kahire’yi kurdu, halife ise 973’te geldi. Kendi çağının bir Müslüman hilafeti olarak çizilir.',
    'نقل المعز الخلافة الفاطمية من إفريقية إلى مصر: فتحها قائده جوهر سنة 969 وأسّس القاهرة، ووصل الخليفة إليها سنة 973. تُرسم خلافةً للمسلمين في عصرها.',
    'Muizzi e çoi hilafetin fatimit nga Ifrikija në Egjipt: komandanti i tij Xhevhëri e pushtoi më 969 dhe themeloi Kajron, ndërsa halifi mbërriti më 973. Vizatohet si një hilafet musliman i kohës së vet.',
  ),
  'al-adid': L(
    'al-Adid was the last Fatimid caliph. Saladin, his vizier in Cairo, ended the dynasty in 1171 and restored allegiance to the Abbasid caliph in Baghdad.',
    'Adid son Fatımi halifesidir. Kahire’de vezir olan Selahaddin 1171’de hanedanı sona erdirdi ve Bağdat’taki Abbasi halifesine bağlılığı yeniden kurdu.',
    'العاضد آخر الخلفاء الفاطميين. أنهى وزيره صلاح الدين في القاهرة الدولة سنة 1171 وأعاد الدعوة للخليفة العباسي في بغداد.',
    'Adidi ishte halifi i fundit fatimit. Saladini, vezir i tij në Kajro, e mbylli dinastinë më 1171 dhe e ktheu besnikërinë te halifi abasit në Bagdad.',
  ),
  'abu-bakr': L(
    'Abu Bakr held the community together after the Prophet’s death and began the campaigns that carried the caliphate beyond Arabia.',
    'Ebubekir, Peygamber’in vefatından sonra cemaati bir arada tuttu ve hilafeti Arap Yarımadası’nın ötesine taşıyan seferleri başlattı.',
    'جمع أبو بكر أمر المسلمين بعد وفاة النبي وبدأ الفتوح التي أخرجت الخلافة من جزيرة العرب.',
    'Ebu Bekri e mbajti bashkësinë pas vdekjes së Pejgamberit dhe nisi fushatat që e çuan hilafetin përtej Arabisë.',
  ),
  umar: L(
    'Under Umar the caliphate reached Syria, Egypt, Iraq, and western Iran. Madinah remained the seat.',
    'Ömer döneminde hilafet Şam’a, Mısır’a, Irak’a ve batı İran’a ulaştı. Merkez Medine’de kaldı.',
    'في زمن عمر بلغت الخلافة الشام ومصر والعراق وغرب إيران، وبقيت المدينة المركز.',
    'Nën Omerin hilafeti arriti në Sham, Egjipt, Irak dhe Iranin perëndimor. Medina mbeti qendra.',
  ),
  uthman: L(
    'Uthman extended the same realm farther into Iran and along the African coast, and ordered the Quran copied in one reading.',
    'Osman aynı ülkeyi İran’ın içine ve Afrika kıyısına doğru genişletti ve Kur’an’ı tek kıraatte çoğalttı.',
    'وسّع عثمان البلاد نحو إيران والساحل الإفريقي، وجمع المصحف على حرف واحد.',
    'Othmani e zgjeroi të njëjtin vend më thellë në Iran dhe përgjatë bregut afrikan, dhe e shumëzoi Kur’anin në një lexim.',
  ),
  ali: L(
    'Ali moved the seat to Kufa. His years were the first civil war, while the lands won under Umar and Uthman were still the realm.',
    'Ali merkezi Kufe’ye taşıdı. Yılları ilk iç savaşın yıllarıdır; Ömer ve Osman zamanında açılan topraklar yine ülkenin çerçevesidir.',
    'نقل علي المركز إلى الكوفة. سنواته سنوات الفتنة الأولى، وبلاد عمر وعثمان ما زالت إطار الدولة.',
    'Aliu e çoi qendrën në Kufe. Vitet e tij janë lufta e parë civile, ndërsa tokat e Omerit dhe të Othmanit mbeten korniza e vendit.',
  ),
  muawiya: L(
    'Muawiya made Damascus the seat and turned the caliphate into a dynasty reaching from the Maghreb toward the east.',
    'Muaviye merkezi Şam yaptı ve hilafeti Mağrip’ten doğuya uzanan bir hanedana çevirdi.',
    'جعل معاوية دمشق مركزاً وصيّر الخلافة دولة تمتد من المغرب نحو المشرق.',
    'Muaviu e bëri Damaskun qendër dhe e ktheu hilafetin në një dinasti nga Magrebi drejt lindjes.',
  ),
  'al-walid': L(
    'Under al-Walid the Umayyad realm stood from Iberia to the Indus.',
    'I. Velid zamanında Emevi ülkesi Endülüs’ten Sind’e kadar uzanır.',
    'في زمن الوليد بلغت الدولة الأموية من الأندلس إلى السند.',
    'Nën Velidin vendi emevit qëndron nga Iberia deri në Ind.',
  ),
  'al-saffah': L(
    'al-Saffah opened the Abbasid line. The seat soon left Syria for Iraq, and Iberia did not follow.',
    'Seffah Abbasi soyunu açtı. Merkez az sonra Şam’dan Irak’a geçti; Endülüs bu çizgiyi izlemedi.',
    'افتتح السفاح الدولة العباسية. انتقل المركز سريعاً من الشام إلى العراق، ولم تتبع الأندلس.',
    'Seffahu hapi linjën abasite. Qendra kaloi shpejt nga Shami në Irak, dhe Iberia nuk e ndoqi.',
  ),
  'al-mustasim': L(
    'al-Musta\'sim was the last Abbasid caliph in Baghdad. The city fell in 1258, and the main seat stood empty until a caliph was named in Cairo.',
    'Mustasım, Bağdat’taki son Abbasi halifesidir. Şehir 1258’de düştü; Kahire’de bir halife anılana kadar asıl makam boş kaldı.',
    'المستعصم آخر خلفاء بني العباس في بغداد. سقطت المدينة سنة 1258، وبقي المقعد الرئيس خالياً حتى سُمّي خليفة في القاهرة.',
    'Mustasimi ishte halifi i fundit abasit në Bagdad. Qyteti ra më 1258 dhe selia kryesore mbeti bosh derisa u emërua një halife në Kajro.',
  ),
  'suleiman-i': L(
    'Under Süleyman the Ottoman caliphate reached from Hungary to Yemen: the Balkans, Anatolia, Iraq, the Levant, Egypt, the Hijaz, and the Maghreb coast.',
    'Süleyman zamanında Osmanlı hilafeti Macaristan’dan Yemen’e uzanır: Balkanlar, Anadolu, Irak, Şam, Mısır, Hicaz ve Mağrip kıyısı.',
    'في زمن سليمان بلغت الخلافة العثمانية من المجر إلى اليمن: البلقان والأناضول والعراق والشام ومصر والحجاز وساحل المغرب.',
    'Nën Sulejmanin hilafeti osman arrin nga Hungaria në Jemen: Ballkani, Anadolli, Iraku, Shami, Egjipti, Hixhazi dhe bregu i Magrebit.',
  ),
  'abdulhamid-ii': L(
    'Abdülhamid II defended the caliphate as the political bond of Muslims while the empire’s European and African lands were already much reduced.',
    'II. Abdülhamid, imparatorluğun Avrupa ve Afrika toprakları hayli daralmışken hilafeti Müslümanların siyasi bağı olarak savundu.',
    'دافع عبد الحميد الثاني عن الخلافة بوصفها رابطة المسلمين السياسية بينما كانت بلاد الدولة في أوروبا وإفريقيا قد تقلصت.',
    'Abdylhamidi II e mbrojti hilafetin si lidhjen politike të muslimanëve, kur tokat evropiane dhe afrikane të shtetit ishin ngushtuar shumë.',
  ),
  'mehmed-vi': L(
    'Mehmed VI was the last sultan. The sultanate was abolished on 1 November 1922; the caliphate continued after him.',
    'VI. Mehmed son padişahtır. Saltanat 1 Kasım 1922’de kaldırıldı; hilafet ondan sonra da sürdü.',
    'محمد السادس آخر السلاطين. أُلغي السلطان في 1 تشرين الثاني 1922، واستمرت الخلافة بعده.',
    'Mehmedi VI ishte sulltani i fundit. Sulltanati u hoq më 1 nëntor 1922; hilafeti vazhdoi pas tij.',
  ),
  'abdulmejid-ii': L(
    'The sultanate ended on 1 November 1922. Abdülmecid Efendi was chosen caliph on 19 November 1922. The Grand National Assembly abolished the caliphate on 3 March 1924. He is the last caliph, and in these years the seat is Istanbul alone.',
    'Saltanat 1 Kasım 1922’de sona erdi. Abdülmecid Efendi 19 Kasım 1922’de halife seçildi. Türkiye Büyük Millet Meclisi hilafeti 3 Mart 1924’te kaldırdı. O son halifedir; bu yıllarda makam yalnız İstanbul’dur.',
    'انتهى السلطان في 1 تشرين الثاني 1922. اختير عبد المجيد أفندي خليفة في 19 تشرين الثاني 1922. ألغت الجمعية الوطنية الكبرى الخلافة في 3 آذار 1924. هو آخر الخلفاء، وفي هذه السنوات المقرّ إسطنبول وحدها.',
    'Sulltanati mbaroi më 1 nëntor 1922. Abdylmexhid Efendiu u zgjodh halife më 19 nëntor 1922. Kuvendi i Madh Kombëtar e hoqi hilafetin më 3 mars 1924. Ai është halifi i fundit, dhe në këto vite selia është vetëm Stambolli.',
  ),
  'abd-al-rahman-iii': L(
    'Abd al-Rahman III took the title of caliph in Córdoba in 929. His realm is a Muslim caliphate of the west, drawn beside the Abbasid line, not against it.',
    'III. Abdurrahman 929’da Kurtuba’da halife unvanını aldı. Ülkesi batının bir Müslüman hilafetidir; Abbasi çizgisinin yanında çizilir, ona karşı değil.',
    'اتخذ عبد الرحمن الثالث لقب الخليفة في قرطبة سنة 929. دولته خلافة للمسلمين في الغرب، تُرسم إلى جانب الخط العباسي لا ضده.',
    'Abdurrahmani III e mori titullin e halifit në Kordovë më 929. Vendi i tij është një hilafet musliman i perëndimit, i vizatuar përkrah vijës abasite, jo kundër saj.',
  ),
  'abd-al-mumin': L(
    "Abd al-Mu'min led the Almohads, who used the caliphal title across the Maghreb and southern Iberia.",
    'Abdülmümin, halife unvanını Mağrip ve güney Endülüs’te kullanan Muvahhidlere başlık etti.',
    'قاد عبد المؤمن الموحدين، الذين استعملوا لقب الخلافة في المغرب وجنوب الأندلس.',
    'Abdulmu’mini i priu Muvahhidëve, të cilët e përdorën titullin e hilafetit në Magreb dhe në Iberiun jugor.',
  ),
  'osman-i': L(
    'The traditional founding date of the Ottoman state is 1299, but no source fixes it that precisely. Historians treat 1299 and Osman’s death in 1323 or 1324 as approximate, because the earliest Ottoman chronicles were written more than a century later.',
    'Osmanlı Devleti’nin geleneksel kuruluş tarihi 1299’dur, ancak hiçbir kaynak bunu bu kadar kesin belirlemez. İlk Osmanlı kroniklerinin bir asırdan fazla sonra yazılması nedeniyle tarihçiler 1299’u ve Osman’ın 1323 ya da 1324’teki ölümünü yaklaşık kabul eder.',
    'التاريخ التقليدي لتأسيس الدولة العثمانية هو 1299، لكن لا مصدر يحدده بهذه الدقة. يعدّ المؤرخون 1299 ووفاة عثمان سنة 1323 أو 1324 تواريخ تقريبية، لأن أقدم الحوليات العثمانية كُتبت بعد أكثر من قرن.',
    'Data tradicionale e themelimit të shtetit osman është 1299, por asnjë burim nuk e përcakton aq saktë. Historianët e konsiderojnë 1299-n dhe vdekjen e Osmanit më 1323 ose 1324 si të përafërta, sepse kronikat më të hershme osmane u shkruan më shumë se një shekull më vonë.',
  ),
  'bayezid-i': L(
    'Timur defeated and captured Bayezid at Ankara in 1402, and he died in captivity in 1403. His sons then fought each other for about eleven years, the period Turkish historians call the Interregnum (Fetret Devri), until Mehmed I reunited the state in 1413.',
    'Timur 1402’de Ankara’da Bayezid’i yenip esir aldı; Bayezid 1403’te esirlikte öldü. Oğulları yaklaşık on bir yıl birbiriyle savaştı; Türk tarihçilerin Fetret Devri dediği bu dönem, I. Mehmed’in 1413’te devleti yeniden birleştirmesiyle sona erdi.',
    'هزم تيمور بايزيد وأسره في أنقرة سنة 1402، ومات في الأسر سنة 1403. ثم تقاتل أبناؤه نحو إحدى عشرة سنة، وهي الفترة التي يسميها المؤرخون الأتراك فترة الفتنة، حتى وحّد محمد الأول الدولة سنة 1413.',
    'Timuri e mundi dhe e zuri rob Bajazitin në Ankara më 1402, dhe ai vdiq në robëri më 1403. Pastaj bijtë e tij luftuan mes tyre rreth njëmbëdhjetë vjet, periudhë që historianët turq e quajnë Fetret Devri, deri sa Mehmedi I e ribashkoi shtetin më 1413.',
  ),
  'mehmed-ii': L(
    'Mehmed II ruled from Edirne until he took Constantinople on 29 May 1453 and made it the capital, so for 1451 to 1453 the court was still at Edirne. His second reign began in 1451 after his father Murad II died.',
    'II. Mehmed, 29 Mayıs 1453’te İstanbul’u alıp başkent yapana kadar Edirne’den yönetti; yani 1451–1453 arasında saray hâlâ Edirne’deydi. İkinci saltanatı, babası II. Murad’ın ölümüyle 1451’de başladı.',
    'حكم محمد الثاني من أدرنة إلى أن فتح القسطنطينية في 29 أيار 1453 وجعلها عاصمة، فكان البلاط في أدرنة بين 1451 و1453. بدأ حكمه الثاني سنة 1451 بعد وفاة أبيه مراد الثاني.',
    'Mehmedi II sundoi nga Edrenja deri sa pushtoi Kostandinopojën më 29 maj 1453 dhe e bëri kryeqytet, kështu që nga 1451 deri më 1453 oborri ishte ende në Edrene. Mbretërimi i tij i dytë nisi më 1451, pas vdekjes së të atit, Muradit II.',
  ),
  'kilij-arslan-i': L(
    'Kilij Arslan I ruled from Nicaea (İznik) until the First Crusade took it in 1097. After that the Seljuks of Rum made Konya their capital.',
    'I. Kılıç Arslan, Birinci Haçlı Seferi 1097’de İznik’i alana kadar buradan yönetti. Bundan sonra Türkiye Selçukluları başkenti Konya’ya taşıdı.',
    'حكم قلج أرسلان الأول من نيقية حتى استولت عليها الحملة الصليبية الأولى سنة 1097، ثم جعل سلاجقة الروم قونية عاصمتهم.',
    'Kiliç Arslani I sundoi nga Nikea (Izniku) deri sa e mori Kryqëzata e Parë më 1097. Pas kësaj Selxhukët e Rumit e bënë kryeqytet Konjën.',
  ),
  'kaykawus-ii': L(
    'After the Mongol victory at Köse Dağ in 1243 the sultans of Rum ruled as Mongol vassals. Kaykawus II shared the throne with his brothers for part of this period, so the dates here show only his overall span.',
    '1243’te Kösedağ’da Moğollar kazandıktan sonra Rum sultanları Moğol tâbii olarak hüküm sürdü. II. Keykâvus bu dönemin bir kısmında tahtı kardeşleriyle paylaştı; buradaki tarihler yalnızca genel süresini gösterir.',
    'بعد انتصار المغول في كوسه داغ سنة 1243 حكم سلاطين الروم تابعين للمغول. شارك كيكاوس الثاني إخوته العرش في جزء من هذه الفترة، فالتواريخ هنا تبيّن مدته الإجمالية فقط.',
    'Pas fitores së mongolëve në Kose Dag më 1243, sulltanët e Rumit sunduan si vasalë të mongolëve. Kejkavusi II e ndau fronin me vëllezërit për një pjesë të kësaj kohe, kështu që datat këtu tregojnë vetëm kohëzgjatjen e përgjithshme.',
  ),
}

// Entries whose explanation corrects a common assumption; the card opens it by default.
const CONTESTED = new Set(['selim-i', 'al-mustansir-ii', 'osman-i'])

// Reference works. TDV İslâm Ansiklopedisi (islamansiklopedisi.org.tr) is the
// standard Turkish reference and free to read; `entry` is its article title.
const TDV = (entry) => ({ work: 'TDV İslâm Ansiklopedisi', entry })
const REALM_SOURCES = {
  rashidun: [TDV('Hulefâ-yi Râşidîn')],
  umayyad: [TDV('Emevîler')],
  abbasid: [TDV('Abbâsîler')],
  cairo: [TDV('Abbâsîler')],
  ottoman: [TDV('Osmanlılar'), TDV('Hilâfet')],
  cordoba: [TDV('Endülüs Emevîleri')],
  fatimid: [TDV('Fâtımîler')],
  almohad: [TDV('Muvahhidler')],
  seljuk: [TDV('Büyük Selçuklular')],
  rum: [TDV('Anadolu Selçukluları')],
  'ottoman-state': [TDV('Osmanlılar')],
}

// Selim I was already sultan when he took Cairo, so the plain "from 1512 to
// 1516" note would mislead; this one points to his later entry.
const NOTE = {
  'selim-i-sultan': L(
    'Selim I became sultan in 1512. After he took Cairo in 1517 he appears in the caliph line as well; see his next entry.',
    'Yavuz Sultan Selim 1512’de padişah oldu. 1517’de Kahire’yi alınca halifeler çizgisinde de yer alır; bir sonraki kaydına bakın.',
    'أصبح سليم الأول سلطاناً سنة 1512. وبعد فتحه القاهرة سنة 1517 يظهر في خط الخلفاء أيضاً؛ انظر قيده التالي.',
    'Selimi I u bë sulltan më 1512. Pasi mori Kajron më 1517, ai shfaqet edhe në vijën e halifëve; shihni shënimin e tij të radhës.',
  ),
}

// Where historians disagree, the card lists each position with who holds it.
// Summaries are in our own words; quote nothing beyond a short phrase.
const PERSPECTIVE = {
  traditional: L('Traditional Ottoman account', 'Geleneksel Osmanlı anlatısı', 'الرواية العثمانية التقليدية', 'Rrëfimi tradicional osman'),
  academic: L('Most modern historians', 'Modern tarihçilerin çoğu', 'أغلب المؤرخين المعاصرين', 'Shumica e historianëve modernë'),
}
const VIEWS = {
  'selim-i': [
    {
      perspective: PERSPECTIVE.traditional,
      text: L(
        'In Cairo in 1517 the last Abbasid caliph, al-Mutawakkil III, formally handed the caliphate to Selim I, and the Prophet’s relics were taken to Istanbul as its sign.',
        '1517’de Kahire’de son Abbâsî halifesi III. Mütevekkil hilâfeti resmen Yavuz Sultan Selim’e devretti; bunun nişanesi olarak mukaddes emanetler İstanbul’a getirildi.',
        'في القاهرة سنة 1517 سلّم آخر الخلفاء العباسيين المتوكل الثالث الخلافةَ رسمياً إلى سليم الأول، ونُقلت الأمانات النبوية إلى إسطنبول علامةً على ذلك.',
        'Në Kajro më 1517 halifi i fundit abasit, Mutevekili III, ia dorëzoi zyrtarisht hilafetin Selimit I, dhe relikat e Pejgamberit u çuan në Stamboll si shenjë e saj.',
      ),
      source: { work: 'Tableau général de l’Empire othoman', author: 'Ignatius Mouradgea d’Ohsson', year: 1787 },
    },
    {
      perspective: PERSPECTIVE.academic,
      text: L(
        'No source from 1517 records a transfer; the story first appears in writing in the eighteenth century. Ottoman sultans used the title of caliph before and after 1517, and it gained international weight only with the treaty of 1774.',
        '1517’ye ait hiçbir kaynak bir devirden söz etmez; hikâye ilk kez XVIII. yüzyılda yazıya geçer. Osmanlı padişahları halife unvanını 1517’den önce de sonra da kullandı; unvan uluslararası ağırlığını ancak 1774 antlaşmasıyla kazandı.',
        'لا يذكر أي مصدر من سنة 1517 انتقالاً للخلافة، وأول ما دُوّنت القصة في القرن الثامن عشر. استعمل السلاطين العثمانيون لقب الخليفة قبل 1517 وبعدها، ولم يكتسب ثقلاً دولياً إلا بمعاهدة 1774.',
        'Asnjë burim i vitit 1517 nuk shënon një dorëzim; historia shfaqet me shkrim për herë të parë në shekullin XVIII. Sulltanët osmanë e përdorën titullin e halifit para dhe pas 1517-s, dhe ai fitoi peshë ndërkombëtare vetëm me traktatin e 1774-s.',
      ),
      source: { work: 'The Caliphate', author: 'Thomas W. Arnold', year: 1924 },
    },
  ],
  'osman-i': [
    {
      perspective: L('The frontier holy-war thesis', 'Gazâ tezi', 'أطروحة الجهاد على الثغور', 'Teza e luftës së shenjtë kufitare'),
      text: L(
        'The first Ottomans were warriors of the faith (ghazis) on the Byzantine frontier. Their drive to fight for Islam gave the state its purpose and fuelled its growth.',
        'İlk Osmanlılar Bizans sınırında gazilerdi. İslâm uğruna savaşma azmi devlete amaç verdi ve büyümesini besledi.',
        'كان العثمانيون الأوائل غزاةً مجاهدين على الثغر البيزنطي. وقد منح حماسهم للقتال في سبيل الإسلام الدولةَ غايتها وغذّى نموها.',
        'Osmanët e parë ishin luftëtarë të besimit (gazi) në kufirin bizantin. Dëshira e tyre për të luftuar për Islamin i dha shtetit qëllim dhe ushqeu rritjen e tij.',
      ),
      source: { work: 'The Rise of the Ottoman Empire', author: 'Paul Wittek', year: 1938 },
    },
    {
      perspective: L('Later critiques', 'Sonraki eleştiriler', 'النقد اللاحق', 'Kritikat e mëvonshme'),
      text: L(
        'Frontier society was mixed and pragmatic: Muslims and Christians fought and cooperated on both sides. The warrior-of-the-faith picture comes largely from chronicles written long after Osman.',
        'Sınır toplumu karışık ve pragmatikti: Müslümanlar ve Hıristiyanlar her iki yanda hem savaştı hem iş birliği yaptı. Gazi tablosu büyük ölçüde Osman’dan çok sonra yazılan kroniklerden gelir.',
        'كان مجتمع الثغور مختلطاً وعملياً: قاتل المسلمون والنصارى وتعاونوا في الجانبين. وصورة المجاهد في سبيل الدين مصدرها في معظمه حوليات كُتبت بعد عثمان بزمن طويل.',
        'Shoqëria kufitare ishte e përzier dhe pragmatike: myslimanët dhe të krishterët luftuan dhe bashkëpunuan në të dyja anët. Pamja e luftëtarit të besimit vjen kryesisht nga kronika të shkruara shumë kohë pas Osmanit.',
      ),
      source: { work: 'Between Two Worlds: The Construction of the Ottoman State', author: 'Cemal Kafadar', year: 1995 },
    },
  ],
}

for (const caliph of caliphs) {
  if (LONG[caliph.id]) caliph.long = LONG[caliph.id]
  if (CONTESTED.has(caliph.id)) caliph.contested = true
  if (REALM_SOURCES[caliph.realm]) caliph.sources = REALM_SOURCES[caliph.realm]
  if (VIEWS[caliph.id]) caliph.views = VIEWS[caliph.id]
  if (NOTE[caliph.id]) caliph.note = NOTE[caliph.id]
}

function phase(id, realm, start, end, seat) {
  const row = { id, realm, start, end, name: REALM[realm] }
  if (seat) row.seat = seat
  return row
}

const BAGHDAD = [44.3661, 33.3152]
const ISTANBUL = [28.9784, 41.0082]
const KONYA = [32.4846, 37.8746]
const SOGUT = [30.1769, 40.0221]
const MADINAH = [39.6143, 24.4709]
const RAQQADA = [10.1, 35.6]
const MARRAKESH = [-7.9811, 31.6295]

// One phase per Cliopatria frame (scripts/extract-cliopatria.mjs).
const frames = JSON.parse(readFileSync(new URL('../src/data/realm-frames.json', import.meta.url), 'utf8')).frames
const framePhases = (realm) => frames.filter((frame) => frame.realm === realm).map((frame) => phase(frame.id, realm, frame.start, frame.end))

// Every border is a Cliopatria frame. A phase without one is a seat marker, used
// where the ruler held no territory of his own or the dataset draws no shape.
const phases = [
  // 632 is the one year of the caliphate before Cliopatria's first Rashidun frame.
  phase('rashidun-632', 'rashidun', 632, 632, MADINAH),
  ...framePhases('rashidun'),
  ...framePhases('umayyad'),
  ...framePhases('abbasid'),
  // 970-1201: the Abbasid caliph sat in Baghdad inside Buyid, then Seljuk,
  // realms; Cliopatria gives him no territory of his own until 1202.
  phase('abbasid-iraq', 'abbasid', 970, 1201, BAGHDAD),
  phase('vacant', 'vacant', 1259, 1260, BAGHDAD),
  ...framePhases('cairo'),
  ...framePhases('ottoman'),
  phase('ottoman-seat', 'ottoman', 1922, 1924, ISTANBUL),
  ...framePhases('cordoba'),
  // The Fatimid caliph Ubayd Allah ruled from 909; Cliopatria's frames start 911.
  phase('fatimid-909', 'fatimid', 909, 910, RAQQADA),
  ...framePhases('fatimid'),
  ...framePhases('almohad'),
  // The last Almohad caliphs (to 1269) held Marrakesh after Cliopatria's last frame.
  phase('almohad-1260', 'almohad', 1260, 1269, MARRAKESH),
  ...framePhases('seljuk'),
  // Rum: no border is drawn before 1094 or after 1259. From 1243 it was a Mongol
  // protectorate, and Cliopatria itself draws Anatolia as Mongol territory then.
  phase('rum-early', 'rum', 1077, 1093, KONYA),
  ...framePhases('rum'),
  phase('rum-protectorate', 'rum', 1260, 1308, KONYA),
  // The Ottoman state: Cliopatria's first frame is 1305, so 1299-1304 is a seat.
  phase('ottoman-origins', 'ottoman-state', 1299, 1304, SOGUT),
  ...framePhases('ottoman-state'),
]

writeFileSync(new URL('../src/data/caliphs.json', import.meta.url), JSON.stringify(caliphs, null, 2) + '\n')
writeFileSync(new URL('../src/data/phases.json', import.meta.url), JSON.stringify(phases, null, 2) + '\n')
console.log('caliphs', caliphs.length, 'phases', phases.length)
