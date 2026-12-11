import { at, chapter, L } from './helpers.mjs'

export default chapter(
  'rashidun',
  2,
  L('The Rightly-Guided Caliphs', 'Hulefâ-yi Râşidîn', 'الخلفاء الراشدون', 'Halifët e Udhëzuar'),
  L(
    'From 632 to 661 four caliphs, and briefly a fifth, led the community from Madinah. Within a generation Syria, Iraq, Persia and Egypt came under its rule.',
    '632’den 661’e kadar dört halife, kısa süreyle de beşincisi, toplumu Medine’den yönetti. Bir nesil içinde Suriye, Irak, İran ve Mısır bu yönetime girdi.',
    'من سنة 632 إلى 661 قاد أربعة خلفاء، ثم خامس لفترة وجيزة، الأمة من المدينة. وفي جيل واحد دخلت الشام والعراق وفارس ومصر تحت حكمها.',
    'Nga 632 deri më 661 katër halifë, e për pak kohë një i pestë, e udhëhoqën bashkësinë nga Medina. Brenda një brezi Siria, Iraku, Persia dhe Egjipti hynë nën sundimin e saj.',
  ),
  [
    at(632, L(
      'After the Prophet died in 632 the community chose Abu Bakr as its first caliph. In two years he put down the revolts known as the Ridda wars and kept Arabia together.',
      'Peygamber 632’de vefat edince topluluk ilk halife olarak Ebubekir’i seçti. İki yıl içinde Ridde savaşları denen isyanları bastırdı ve Arabistan’ı bir arada tuttu.',
      'بعد وفاة النبي سنة 632 اختارت الجماعة أبا بكر خليفةً أول. وفي سنتين أخمد الثورات المعروفة بحروب الردة وحفظ وحدة جزيرة العرب.',
      'Pasi vdiq Pejgamberi më 632, bashkësia zgjodhi Ebu Bekrin halif të parë. Për dy vjet ai shtypi kryengritjet e quajtura luftërat e Ridës dhe e mbajti Arabinë të bashkuar.',
    ), { caliph: 'abu-bakr', realm: 'rashidun', bounds: [[34, 12], [56, 32]] }),
    at(636, L(
      'At Yarmouk in 636 the Muslim army defeated the Byzantines under Caliph Umar, and Syria opened to the caliphate.',
      '636’da Yermük’te Müslüman ordu, Halife Ömer döneminde Bizans’ı yendi ve Suriye hilâfete açıldı.',
      'في اليرموك سنة 636 هزم الجيش المسلم البيزنطيين في عهد الخليفة عمر، وانفتحت الشام أمام الخلافة.',
      'Në Jermuk më 636 ushtria myslimane mundi bizantinët nën halifin Omer dhe Siria iu hap hilafetit.',
    ), { event: 'yarmouk', realm: 'rashidun' }),
    at(636, L(
      'The same year at al-Qadisiyyah the Sasanian Persian army was beaten, and Iraq came under Muslim rule.',
      'Aynı yıl Kadisiye’de Sâsânî ordusu yenildi ve Irak Müslüman yönetimine girdi.',
      'وفي السنة نفسها هُزم الجيش الساساني في القادسية، ودخل العراق تحت حكم المسلمين.',
      'Po atë vit, në Kadisije, ushtria sasanide persiane u mund dhe Iraku hyri nën sundimin musliman.',
    ), { event: 'qadisiyya', realm: 'rashidun' }),
    at(637, L(
      'Jerusalem surrendered by treaty in 637, and Umar came in person to receive the keys. The terms protected the city’s Christians and their churches.',
      'Kudüs 637’de antlaşmayla teslim oldu ve Ömer anahtarları almak için bizzat geldi. Şartlar şehrin Hıristiyanlarını ve kiliselerini korudu.',
      'سلّمت القدس صلحاً سنة 637، وجاء عمر بنفسه لتسلّم المفاتيح. وحمت الشروط نصارى المدينة وكنائسهم.',
      'Kudusi u dorëzua me marrëveshje më 637 dhe Omeri erdhi vetë për të marrë çelësat. Kushtet mbrojtën të krishterët e qytetit dhe kishat e tyre.',
    ), { event: 'jerusalem-637', realm: 'rashidun' }),
    at(642, L(
      'At Nahavand in 642 the last great Sasanian army fell. The Persian empire collapsed within a few years.',
      '642’de Nihâvend’de son büyük Sâsânî ordusu yenildi. İran imparatorluğu birkaç yıl içinde çöktü.',
      'في نهاوند سنة 642 سقط آخر جيش ساساني كبير، وانهارت الإمبراطورية الفارسية في سنوات قليلة.',
      'Në Nehavend më 642 ra ushtria e fundit e madhe sasanide. Perandoria persiane u shemb brenda disa vitesh.',
    ), { event: 'nahavand', realm: 'rashidun' }),
    at(656, L(
      'After Uthman was killed in 656, Ali became caliph in a time of civil strife, the first fitna. He moved the capital from Madinah to Kufa.',
      'Osman 656’da öldürülünce Ali, iç çekişmelerin yaşandığı bir dönemde, ilk fitnede halife oldu. Başkenti Medine’den Kufe’ye taşıdı.',
      'بعد مقتل عثمان سنة 656 صار علي خليفةً في زمن فتنة أهلية هي الفتنة الأولى، ونقل العاصمة من المدينة إلى الكوفة.',
      'Pasi u vra Othmani më 656, Aliu u bë halif në një kohë përçarjesh civile, fitneja e parë. Ai e zhvendosi kryeqytetin nga Medina në Kufe.',
    ), { caliph: 'ali', realm: 'rashidun', bounds: [[30, 10], [52, 36]] }),
    at(661, L(
      'Ali was killed in 661. His son Hasan, the Prophet’s grandson, was recognised in Kufa but made peace with Muawiya within months, ending the first civil war.',
      'Ali 661’de şehit edildi. Peygamber’in torunu oğlu Hasan Kufe’de biat gördü, fakat birkaç ay içinde Muaviye ile anlaşarak ilk iç savaşı bitirdi.',
      'قُتل علي سنة 661. وبويع ابنه الحسن، سبط النبي، في الكوفة، لكنه صالح معاوية بعد أشهر، فانتهت الحرب الأهلية الأولى.',
      'Aliu u vra më 661. Biri i tij Hasani, nipi i Pejgamberit, u njoh në Kufe, por brenda disa muajsh bëri paqe me Muavinë, duke i dhënë fund luftës së parë civile.',
    ), { caliph: 'hasan', realm: 'rashidun', bounds: [[30, 10], [52, 36]] }),
  ],
)
