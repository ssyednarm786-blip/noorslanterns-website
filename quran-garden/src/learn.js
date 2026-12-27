// What grows in the garden: 12 surahs, and later 8 daily duas.
//
// The Arabic is NOT here. It is in surahs.json, brought in by script (see ../bring-quran.mjs). Never type it by hand.
// Here are only our own words: what each ayah means, told simply, and how it sounds in English letters.
// `sounds` has exactly one word for every Arabic word, so the pieces of "Put it together" can show both.
// Before you change a line, read REVIEW.md: a scholar and an Arabic reader check everything on this page.
import TEXT from "./surahs.json" with { type: "json" };

const S = (id, number, name, title, about, ayahs) => ({ id, number, name, title, about, kind: "surah", quest: "surah-" + id, ayahs: ayahs.map(([sounds, means], i) => ({ text: TEXT[number][i], words: TEXT[number][i].split(" "), sounds, means })) });

export const BISMILLAH = { text: TEXT[1][0], sounds: "Bismil lāhir raḥmānir raḥīm", means: "In the name of Allah, the Most Merciful, the Most Kind." };

export const SURAHS = [
  S("al-fatihah", 1, "Al-Fatihah", "The Opening", "This surah opens the Quran, and we say it in every prayer.", [
    ["Bismil lāhir raḥmānir raḥīm", "In the name of Allah, the Most Merciful, the Most Kind."],
    ["Al-ḥamdu lillāhi rabbil ʿālamīn", "All praise and thanks are for Allah, the Lord of all the worlds."],
    ["Ar-raḥmānir raḥīm", "The Most Merciful, the Most Kind."],
    ["Māliki yawmid dīn", "The Master of the Day of Judgment."],
    ["Iyyāka naʿbudu wa-iyyāka nastaʿīn", "You alone we worship, and You alone we ask for help."],
    ["Ihdinaṣ ṣirāṭal mustaqīm", "Guide us to the straight path:"],
    ["Ṣirāṭal ladhīna anʿamta ʿalayhim ghayril maghḍūbi ʿalayhim walaḍ ḍāllīn", "the path of those You have blessed, not of those who earned Your anger, nor of those who went astray."],
  ]),
  S("an-nas", 114, "An-Nas", "People", "This surah asks Allah to keep us safe from whispers that pull us toward bad things.", [
    ["Qul aʿūdhu birabbin nās", "Say: “I ask for safety with the Lord of people,"],
    ["Malikin nās", "the King of people,"],
    ["Ilāhin nās", "the God of people,"],
    ["Min sharril waswāsil khannās", "from the harm of the whisperer who slips away,"],
    ["Alladhī yuwaswisu fī ṣudūrin nās", "who whispers in people’s hearts,"],
    ["Minal jinnati wan-nās", "from among the jinn and from among people.”"],
  ]),
  S("al-falaq", 113, "Al-Falaq", "Daybreak", "This surah asks Allah to keep us safe from harm, in the dark and in the light.", [
    ["Qul aʿūdhu birabbil falaq", "Say: “I ask for safety with the Lord of the daybreak,"],
    ["Min sharri mā khalaq", "from the harm in anything He has made,"],
    ["Wa-min sharri ghāsiqin idhā waqab", "from the harm of the night when it grows dark,"],
    ["Wa-min sharrin naffāthāti fil ʿuqad", "from the harm of those who blow on knots,"],
    ["Wa-min sharri ḥāsidin idhā ḥasad", "and from the harm of a jealous person when they are jealous.”"],
  ]),
  S("al-ikhlas", 112, "Al-Ikhlas", "Sincerity", "Four short ayahs that tell us who Allah is.", [
    ["Qul huwal lāhu aḥad", "Say: “He is Allah, the One."],
    ["Allāhuṣ ṣamad", "Allah, whom everybody needs, and who needs nobody."],
    ["Lam yalid walam yūlad", "He has no child, and He was not born,"],
    ["Walam yakul lahū kufuwan aḥad", "and there is nobody like Him.”"],
  ]),
  S("al-masad", 111, "Al-Masad", "Palm Fiber", "Abu Lahab was rich, and he fought against the truth. This surah tells us that his money could not save him.", [
    ["Tabbat yadā abī lahabin wa-tabb", "May the hands of Abu Lahab be ruined, and ruined he is."],
    ["Mā aghnā ʿanhu māluhū wa-mā kasab", "His money did not help him, and neither did all he had gained."],
    ["Sayaṣlā nāran dhāta lahab", "He will enter a blazing fire,"],
    ["Wamraʾatuhū ḥammālatal ḥaṭab", "and so will his wife, the carrier of firewood,"],
    ["Fī jīdihā ḥablum mim masad", "with a rope of palm fiber around her neck."],
  ]),
  S("an-nasr", 110, "An-Nasr", "Help", "When something goes well, we thank Allah and ask Him to forgive us.", [
    ["Idhā jāʾa naṣrul lāhi wal-fatḥ", "When the help of Allah comes, and the victory,"],
    ["Waraʾaytan nāsa yadkhulūna fī dīnil lāhi afwājā", "and you see people entering the religion of Allah in crowds,"],
    ["Fasabbiḥ biḥamdi rabbika wastaghfirh innahū kāna tawwābā", "then praise your Lord and ask Him to forgive you. He always welcomes back those who turn to Him."],
  ]),
  S("al-kafirun", 109, "Al-Kafirun", "Those Who Do Not Believe", "We worship only Allah, and we do not force anybody.", [
    ["Qul yā-ayyuhal kāfirūn", "Say: “O you who do not believe,"],
    ["Lā aʿbudu mā taʿbudūn", "I do not worship what you worship,"],
    ["Walā antum ʿābidūna mā aʿbud", "and you do not worship the One I worship."],
    ["Walā ana ʿābidum mā ʿabattum", "I will not worship what you have worshipped,"],
    ["Walā antum ʿābidūna mā aʿbud", "and you will not worship the One I worship."],
    ["Lakum dīnukum waliya dīn", "You have your religion, and I have mine.”"],
  ]),
  S("al-kawthar", 108, "Al-Kawthar", "Plenty of Good", "This is the shortest surah in the Quran, and it is about how much Allah gives.", [
    ["Innā aʿṭaynākal kawthar", "We have given you al-Kawthar, so much good."],
    ["Faṣalli lirabbika wanḥar", "So pray to your Lord, and sacrifice for Him."],
    ["Inna shāniʾaka huwal abtar", "It is the one who hates you who will be left with nothing."],
  ]),
  S("al-maun", 107, "Al-Ma‘un", "Small Kindnesses", "Prayer and kindness belong together. Even a small thing you share matters.", [
    ["Araʾaytal ladhī yukadhdhibu bid-dīn", "Have you seen the one who says the Judgment is not true?"],
    ["Fadhālikal ladhī yaduʿʿul yatīm", "He is the one who pushes the orphan away,"],
    ["Walā yaḥuḍḍu ʿalā ṭaʿāmil miskīn", "and does not ask anybody to feed the poor."],
    ["Fawaylul lil-muṣallīn", "So how terrible it will be for those who pray"],
    ["Alladhīna hum ʿan ṣalātihim sāhūn", "but do not take care of their prayer,"],
    ["Alladhīna hum yurāʾūn", "who only want people to see them,"],
    ["Wa-yamnaʿūnal māʿūn", "and who hold back even small kindnesses."],
  ]),
  S("quraysh", 106, "Quraysh", "The Tribe of Quraysh", "Food on the table and a safe home are gifts from Allah. We thank Him by worshipping Him.", [
    ["Liʾīlāfi quraysh", "For the safety that Quraysh are used to,"],
    ["Īlāfihim riḥlatash shitāʾi waṣ-ṣayf", "safe on their journeys in winter and in summer,"],
    ["Falyaʿbudū rabba hādhal bayt", "let them worship the Lord of this House,"],
    ["Alladhī aṭʿamahum min jūʿin wa-āmanahum min khawf", "who fed them when they were hungry, and kept them safe when they were afraid."],
  ]),
  S("al-fil", 105, "Al-Fil", "The Elephant", "An army came with an elephant to break the Kaaba. Allah protected it with small birds.", [
    ["Alam tara kayfa faʿala rabbuka bi-aṣḥābil fīl", "Have you not seen what your Lord did with the people of the elephant?"],
    ["Alam yajʿal kaydahum fī taḍlīl", "Did He not make their plan fail?"],
    ["Wa-arsala ʿalayhim ṭayran abābīl", "He sent birds against them, flock after flock,"],
    ["Tarmīhim biḥijāratim min sijjīl", "that threw stones of baked clay at them,"],
    ["Fajaʿalahum kaʿaṣfim maʾkūl", "and He left them like chewed-up straw."],
  ]),
  S("al-asr", 103, "Al-Asr", "Time", "Time runs out for everybody. This surah tells us how to use it well.", [
    ["Wal-ʿaṣr", "By time,"],
    ["Innal insāna lafī khusr", "people are truly losing,"],
    ["Illal ladhīna āmanū wa-ʿamiluṣ ṣāliḥāti watawāṣaw bil-ḥaqqi watawāṣaw biṣ-ṣabr", "except those who believe and do good deeds, and remind each other to be truthful, and remind each other to be patient."],
  ]),
];

/**
 * The daily duas. The founder chooses them, so this list stays empty until she has said yes to the eight in REVIEW.md.
 * A dua has the same shape as a surah, with `kind: "dua"`, a `quest` such as "dua-waking-up", `when`, and `from` (its source).
 */
export const DUAS = [];

/** Three surahs and two duas on each terrace. */
export const TERRACES = [0, 1, 2, 3].map((t) => ({ surahs: SURAHS.slice(t * 3, t * 3 + 3), duas: DUAS.slice(t * 2, t * 2 + 2) }));
export const TREES = [...SURAHS, ...DUAS], TREE = Object.fromEntries(TREES.map((t) => [t.id, t]));
