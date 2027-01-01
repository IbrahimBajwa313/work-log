import type { AdhkarItem, AfterNamaz } from "@/lib/azkar";
import { MORNING_ADHKAR } from "@/lib/data/morning-azkar";

// Arabic text follows Hisn al-Muslim (hisnmuslim.com).

export const AFTER_NAMAZ_ADHKAR_INTRO =
  "The adhkār the Prophet ﷺ said after the prayer. Choose the prayer you have just finished: some adhkār are only for after Fajr, Maghrib or Witr. Each prayer keeps its own count for the day.";

export const IN_NAMAZ_ADHKAR_INTRO =
  "The sunnah adhkār of the prayer in order, from wudu and the adhan to the salām, with Witr and Istikhara. Where several are listed for one place, any of them may be said. Use this page to learn them before you pray.";

function fromMorning(id: string): AdhkarItem {
  return MORNING_ADHKAR.find((item) => item.id === id)!;
}

/** `only` limits an item to those prayers; without it, the item is for all five but not Witr. */
const AFTER_NAMAZ_ADHKAR: (AdhkarItem & { only?: AfterNamaz[] })[] = [
  {
    id: "istighfar",
    title: "Seek Forgiveness",
    arabic:
      "أَسْتَغْفِرُ اللّٰهَ.",
    repeatCount: 3,
    translation:
      "I seek the forgiveness of Allah.",
    virtue:
      "Thawbān (raḍiy Allāhu ʿanhu) narrated that when the Messenger of Allah ﷺ finished his prayer, he would seek forgiveness three times. (Muslim 591)",
  },
  {
    id: "antas-salam",
    title: "You Are Peace",
    arabic:
      "اللّٰهُمَّ أَنْتَ السَّلَامُ ، وَمِنْكَ السَّلَامُ ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ.",
    repeatCount: 1,
    translation:
      "O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honour.",
    virtue:
      "The Messenger of Allah ﷺ would say this after seeking forgiveness three times. (Muslim 591, 592)",
  },
  {
    id: "la-mania",
    title: "None Can Withhold What You Give",
    arabic:
      "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ ، اللّٰهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ ، وَلَا يَنْفَعُ ذَا الْجَدِّ مِنْكَ الجَدُّ.",
    repeatCount: 1,
    translation:
      "There is no god worthy of worship but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things. O Allah, none can withhold what You give, none can give what You withhold, and the wealth of the wealthy does not avail them against You.",
    virtue:
      "Al-Mughīrah b. Shuʿbah (raḍiy Allāhu ʿanhu) narrated that the Prophet ﷺ would say this after every obligatory prayer. (Bukhārī 844, Muslim 593)",
  },
  {
    id: "mukhlisin",
    title: "Sincere Devotion to Allah",
    arabic:
      "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ ، لَهُ الْمُلْكُ ، وَلَهُ الْحَمْدُ ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ ، لَا إِلٰهَ إِلَّا اللّٰهُ ، وَلَا نَعْبُدُ إِلَّا إِيَّاهُ ، لَهُ النِّعْمَةُ وَلَهُ الْفَضْلُ وَلَهُ الثَّنَاءُ الْحَسَنُ ، لَا إِلٰهَ إِلَّا اللّٰهُ مُخْلِصِينَ لَهُ الدِّينَ وَلَوْ كَرِهَ الكَافِرُونَ.",
    repeatCount: 1,
    translation:
      "There is no god worthy of worship but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things. There is no power and no might except with Allah. There is no god worthy of worship but Allah, and we worship none but Him. His is the favour, His is the grace, and His is the excellent praise. There is no god worthy of worship but Allah; we are sincere to Him in religion, even if the disbelievers dislike it.",
    virtue:
      "ʿAbdullāh b. al-Zubayr (raḍiy Allāhu ʿanhumā) would say this after every prayer, and said that the Messenger of Allah ﷺ used to say it after every prayer. (Muslim 594)",
  },
  {
    id: "ainni",
    title: "Ask for Help to Remember Allah",
    arabic:
      "اللّٰهُمَّ أَعِنِّي عَلَى ذِكْرِكَ ، وَشُكْرِكَ ، وَحُسْنِ عِبادَتِكَ.",
    repeatCount: 1,
    translation:
      "O Allah, help me to remember You, to thank You, and to worship You well.",
    virtue:
      "The Messenger of Allah ﷺ took the hand of Muʿādh b. Jabal (raḍiy Allāhu ʿanhu), told him that he loved him, and advised him never to leave saying this at the end of every prayer. (Abū Dāwūd 1522)",
  },
  {
    id: "subhanallah-33",
    title: "SubhanAllah",
    arabic:
      "سُبْحَانَ اللّٰهِ.",
    repeatCount: 33,
    translation:
      "Allah is free from imperfection.",
    virtue:
      "The Messenger of Allah ﷺ said that whoever says SubhanAllah 33 times, Alhamdulillah 33 times and Allahu Akbar 33 times after every prayer, and completes the hundred with the tahlīl below, will have his sins forgiven even if they are like the foam of the sea. (Muslim 597)",
  },
  {
    id: "alhamdulillah-33",
    title: "Alhamdulillah",
    arabic:
      "الْحَمْدُ لِلّٰهِ.",
    repeatCount: 33,
    translation:
      "All praise is for Allah.",
    virtue: "",
  },
  {
    id: "allahu-akbar-33",
    title: "Allahu Akbar",
    arabic:
      "اللّٰهُ أَكْبَرُ.",
    repeatCount: 33,
    translation:
      "Allah is the Greatest.",
    virtue: "",
  },
  {
    id: "complete-hundred",
    title: "Complete the Hundred",
    arabic:
      "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    repeatCount: 1,
    translation:
      "There is no god worthy of worship but Allah, alone, without partner. His is the dominion and His is the praise, and He has power over all things.",
    virtue:
      "Said once after the 33 tasbīḥ, 33 taḥmīd and 33 takbīr, to complete one hundred. (Muslim 597)",
  },
  {
    ...fromMorning("ayat-al-kursi"),
    title: "Ayat al-Kursi",
    repeatCount: 1,
    virtue:
      "The Messenger of Allah ﷺ said: \"Whoever recites Āyah al-Kursī after every obligatory prayer, nothing stands between him and entering Paradise except death.\" (Nasāʾī: al-Sunan al-Kubrā 9848)",
  },
  {
    ...fromMorning("three-quls"),
    title: "3 Quls",
    repeatCount: 1,
    virtue:
      "ʿUqbah b. ʿĀmir (raḍiy Allāhu ʿanhu) said: \"The Messenger of Allah ﷺ commanded me to recite the Muʿawwidhāt after every prayer.\" (Abū Dāwūd 1523)",
    only: ["dhuhr", "asr", "isha"],
  },
  {
    ...fromMorning("three-quls"),
    title: "3 Quls",
    repeatCount: 3,
    virtue:
      "The Muʿawwidhāt are recited after every prayer (Abū Dāwūd 1523). After Fajr and Maghrib they are recited three times, as they are also part of the morning and evening adhkār (Tirmidhī 3575).",
    only: ["fajr", "maghrib"],
  },
  {
    id: "tahlil-10",
    title: "Ten Times After Fajr and Maghrib",
    arabic:
      "لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ يُحْيِي وَيُمِيتُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ.",
    repeatCount: 10,
    translation:
      "There is no god worthy of worship but Allah, alone, without partner. His is the dominion and His is the praise. He gives life and causes death, and He has power over all things.",
    virtue:
      "The Messenger of Allah ﷺ taught that saying this ten times after Fajr and after Maghrib brings great reward and protection. (Tirmidhī 3474, 3534)",
    only: ["fajr", "maghrib"],
  },
  {
    id: "beneficial-knowledge",
    title: "Ask for Beneficial Knowledge",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نافِعًا ، وَرِزْقًا طَيِّبًا ، وَعَمَلًا مُتَقَبَّلًا.",
    repeatCount: 1,
    translation:
      "O Allah, I ask You for beneficial knowledge, good provision and accepted deeds.",
    virtue:
      "Umm Salamah (raḍiy Allāhu ʿanhā) narrated that the Prophet ﷺ would say this after the salām of the Fajr prayer. (Ibn Mājah 925)",
    only: ["fajr"],
  },
  {
    id: "seek-refuge-five",
    title: "Seek Protection From Five Things",
    arabic:
      "اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْبُخْلِ ، وَأَعُوذُ بِكَ مِنَ الْجُبْنِ ، وَأَعُوذُ بِكَ مِنْ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا وَعَذَابِ الْقَبْرِ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek Your protection from miserliness, I seek Your protection from cowardice, I seek Your protection from being returned to the feeblest age, and I seek Your protection from the trials of this world and the punishment of the grave.",
    virtue:
      "Saʿd b. Abī Waqqāṣ (raḍiy Allāhu ʿanhu) narrated that the Messenger of Allah ﷺ would seek protection from these at the end of the prayer. (Bukhārī 2822)",
  },
  {
    id: "subhan-al-malik",
    title: "After the Salam of Witr",
    arabic:
      "سُبْحَانَ المَلِكِ القُدُّوسِ.",
    repeatCount: 3,
    translation:
      "Glory be to the King, the Most Holy.",
    virtue:
      "The Prophet ﷺ would say this three times after the salām of Witr, raising and lengthening his voice the third time. (Abū Dāwūd 1430)",
    only: ["witr"],
  },
  {
    id: "witr-rida",
    title: "At the End of Witr",
    arabic:
      "اللّٰهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ ، وَبِمُعَافَاتِكَ مِنْ عُقُوبَتِكَ ، وَأَعُوذُ بِكَ مِنْكَ ، لَا أُحْصِي ثَنَاءً عَلَيْكَ ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek protection in Your pleasure from Your anger, and in Your pardon from Your punishment, and I seek protection in You from You. I cannot count Your praises; You are as You have praised Yourself.",
    virtue:
      "ʿAlī (raḍiy Allāhu ʿanhu) narrated that the Messenger of Allah ﷺ would say this at the end of his Witr. (Abū Dāwūd 1427)",
    only: ["witr"],
  },
];

export function getAfterNamazAdhkar(namaz: AfterNamaz): AdhkarItem[] {
  return AFTER_NAMAZ_ADHKAR.filter(({ only }) => (only ? only.includes(namaz) : namaz !== "witr"));
}

export const IN_NAMAZ_ADHKAR: AdhkarItem[] = [
  {
    id: "after-wudu",
    title: "After Wudu",
    arabic:
      "أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ ، اللّٰهُمَّ اجْعَلْنِي مِنَ التَّوَّابِينَ وَاجْعَلْنِي مِنَ الْمُتَطَهِّرِينَ.",
    repeatCount: 1,
    translation:
      "I bear witness that there is no god worthy of worship but Allah, alone, without partner, and I bear witness that Muḥammad is His slave and Messenger. O Allah, make me of those who constantly repent, and make me of those who purify themselves.",
    virtue:
      "Say this after completing wudu. The eight gates of Paradise are opened for the one who says it. (Muslim 234, Tirmidhī 55)",
  },
  {
    id: "answer-adhan",
    title: "Answering the Adhan",
    arabic:
      "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ.",
    repeatCount: 1,
    translation:
      "There is no power and no might except with Allah.",
    virtue:
      "Repeat each phrase after the muʾadhdhin. When he says \"ḥayya ʿala-ṣ-ṣalāh\" and \"ḥayya ʿala-l-falāḥ\", say this instead. (Muslim 385)",
  },
  {
    id: "adhan-shahadah",
    title: "On Hearing the Shahadah in the Adhan",
    arabic:
      "وَأَنَا أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيكَ لَهُ وَأَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ ، رَضِيتُ بِاللّٰهِ رَبًّا ، وَبِمُحَمَّدٍ رَسُولًا ، وَبِالْإِسْلَامِ دِينًا.",
    repeatCount: 1,
    translation:
      "And I too bear witness that there is no god worthy of worship but Allah, alone, without partner, and that Muḥammad is His slave and Messenger. I am pleased with Allah as Lord, with Muḥammad as Messenger and with Islam as religion.",
    virtue:
      "Say this after the muʾadhdhin's testimony of faith. The sins of the one who says it are forgiven. (Muslim 386)",
  },
  {
    id: "after-adhan",
    title: "After the Adhan",
    arabic:
      "اللّٰهُمَّ رَبَّ هَذِهِ الدَّعْوَةِ التَّامَّةِ ، وَالصَّلَاةِ الْقَائِمَةِ ، آتِ مُحَمَّدًا الْوَسِيلَةَ وَالْفَضِيلَةَ ، وَابْعَثْهُ مَقَامًا مَحْمُودًا الَّذِي وَعَدْتَهُ.",
    repeatCount: 1,
    translation:
      "O Allah, Lord of this perfect call and the prayer about to be established, grant Muḥammad the wasīlah and excellence, and raise him to the praised station that You have promised him.",
    virtue:
      "First send salawāt on the Prophet ﷺ, then say this. Whoever says it will have his intercession on the Day of Resurrection. (Muslim 384, Bukhārī 614)",
  },
  {
    id: "to-masjid",
    title: "Walking to the Masjid",
    arabic:
      "اللّٰهُمَّ اجْعَلْ فِي قَلْبِي نُورًا ، وَفِي لِسَانِي نُورًا ، وَفِي سَمْعِي نُورًا ، وَفِي بَصَرِي نُورًا ، وَمِنْ فَوْقِي نُورًا ، وَمِنْ تَحْتِي نُورًا ، وَعَنْ يَمِينِي نُورًا ، وَعَنْ شِمَالِي نُورًا ، وَمِنْ أَمَامِي نُورًا ، وَمِنْ خَلْفِي نُورًا ، وَاجْعَلْ فِي نَفْسِي نُورًا ، وَأَعْظِمْ لِي نُورًا ، وَعَظِّمْ لِي نُورًا ، وَاجْعَلْ لِي نُورًا ، وَاجْعَلْنِي نُورًا ، اللّٰهُمَّ أَعْطِنِي نُورًا ، وَاجْعَلْ فِي عَصَبِي نُورًا ، وَفِي لَحْمِي نُورًا ، وَفِي دَمِي نُورًا ، وَفِي شَعْرِي نُورًا ، وَفِي بَشَرِي نُورًا.",
    repeatCount: 1,
    translation:
      "O Allah, place light in my heart, light on my tongue, light in my hearing, light in my sight, light above me, light below me, light on my right, light on my left, light in front of me and light behind me. Place light in my soul, make light great for me, magnify light for me, grant me light and make me light. O Allah, give me light, and place light in my nerves, light in my flesh, light in my blood, light in my hair and light in my skin.",
    virtue:
      "The Prophet ﷺ made this duʿā when going out to the Fajr prayer. (Bukhārī 6316, Muslim 763)",
  },
  {
    id: "enter-masjid",
    title: "Entering the Masjid",
    arabic:
      "أَعُوذُ بِاللّٰهِ العَظِيمِ ، وَبِوَجْهِهِ الْكَرِيمِ ، وَسُلْطَانِهِ الْقَدِيمِ ، مِنَ الشَّيْطَانِ الرَّجِيمِ ، بِسْمِ اللّٰهِ ، وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللّٰهِ ، اللّٰهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ.",
    repeatCount: 1,
    translation:
      "I seek protection in Allah the Almighty, in His noble Face and His eternal authority, from the accursed Shayṭān. In the name of Allah, and blessings and peace be upon the Messenger of Allah. O Allah, open for me the gates of Your mercy.",
    virtue:
      "Enter with the right foot first. (Abū Dāwūd 466, Muslim 713)",
  },
  {
    id: "opening-subhanaka",
    title: "Opening Dua (Thana)",
    arabic:
      "سُبْحانَكَ اللّٰهُمَّ وَبِحَمْدِكَ ، وَتَبارَكَ اسْمُكَ ، وَتَعَالَى جَدُّكَ ، وَلَا إِلٰهَ غَيْرُكَ.",
    repeatCount: 1,
    translation:
      "Glory and praise be to You, O Allah. Blessed is Your name, exalted is Your majesty, and there is no god worthy of worship but You.",
    virtue:
      "Say one opening duʿā quietly after the first takbīr. This is the best known. (Abū Dāwūd 775, Tirmidhī 243)",
  },
  {
    id: "opening-baid",
    title: "Opening Dua: Wash Away My Sins",
    arabic:
      "اللّٰهُمَّ بَاعِدْ بَيْنِي وَبَيْنَ خَطَايَايَ كَمَا بَاعَدْتَ بَيْنَ الْمَشْرِقِ وَالْمَغْرِبِ ، اللّٰهُمَّ نَقِّنِي مِنْ خَطَايَايَ كَمَا يُنَقَّى الثَّوْبُ الْأَبْيَضُ مِنَ الدَّنَسِ ، اللّٰهُمَّ اغْسِلْني مِنْ خَطَايَايَ ، بِالثَّلْجِ وَالْماءِ وَالْبَرَدِ.",
    repeatCount: 1,
    translation:
      "O Allah, distance me from my sins as You have distanced the east from the west. O Allah, cleanse me of my sins as a white garment is cleansed of dirt. O Allah, wash away my sins with snow, water and hail.",
    virtue:
      "Another opening duʿā, said between the first takbīr and the recitation. (Bukhārī 744, Muslim 598)",
  },
  {
    id: "opening-allahu-akbar",
    title: "Opening Dua: Allahu Akbar Kabira",
    arabic:
      "اللّٰهُ أَكْبَرُ كَبِيرًا ، اللّٰهُ أَكْبَرُ كَبِيرًا ، اللّٰهُ أَكْبَرُ كَبِيرًا ، وَالْحَمْدُ لِلّٰهِ كَثيرًا ، وَالْحَمْدُ لِلّٰهِ كَثيرًا ، وَالْحَمْدُ لِلّٰهِ كَثيرًا ، وَسُبْحَانَ اللّٰهِ بُكْرَةً وَأَصِيلًا ، أَعُوذُ بِاللّٰهِ مِنَ الشَّيْطَانِ: مِنْ نَفْخِهِ ، وَنَفْثِهِ ، وَهَمْزِهِ.",
    repeatCount: 1,
    translation:
      "Allah is the Greatest, truly great (three times). Abundant praise is for Allah (three times). Glory be to Allah morning and evening (three times). I seek protection in Allah from Shayṭān: from his pride, his poetry and his madness.",
    virtue:
      "Another opening duʿā. (Abū Dāwūd 764; a similar wording is in Muslim 601, where the Prophet ﷺ said the gates of heaven were opened for it)",
  },
  {
    id: "opening-wajjahtu",
    title: "Opening Dua: I Turn My Face",
    arabic:
      "وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمٰوَاتِ وَالأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ ، إِنَّ صَلَاتِي ، وَنُسُكِي ، وَمَحْيَايَ ، وَمَمَاتِي لِلّٰهِ رَبِّ الْعَالَمِينَ ، لَا شَرِيكَ لَهُ وَبِذَلِكَ أُمِرْتُ وَأَنَا مِنَ الْمُسْلِمِينَ. اللّٰهُمَّ أَنْتَ المَلِكُ لَا إِلٰهَ إِلَّا أَنْتَ ، أَنْتَ رَبِّي وَأَنَا عَبْدُكَ ، ظَلَمْتُ نَفْسِي وَاعْتَرَفْتُ بِذَنْبِي فَاغْفِرْ لِي ذُنُوبي جَمِيعًا إِنَّهُ لَا يَغْفِرُ الذُّنوبَ إِلَّا أَنْتَ. وَاهْدِنِي لِأَحْسَنِ الأَخْلاقِ لَا يَهْدِي لِأَحْسَنِها إِلَّا أَنْتَ ، وَاصْرِفْ عَنِّي سَيِّئَهَا ، لَا يَصْرِفُ عَنِّي سَيِّئَهَا إِلَّا أَنْتَ ، لَبَّيْكَ وَسَعْدَيْكَ ، وَالخَيْرُ كُلُّهُ بِيَدَيْكَ ، وَالشَّرُّ لَيْسَ إِلَيْكَ ، أَنَا بِكَ وَإِلَيْكَ ، تَبارَكْتَ وَتَعَالَيْتَ ، أَسْتَغْفِرُكَ وَأَتوبُ إِلَيْكَ.",
    repeatCount: 1,
    translation:
      "I have turned my face to the One who created the heavens and the earth, inclining to truth, and I am not of those who associate partners with Him. My prayer, my sacrifice, my life and my death are for Allah, Lord of the worlds. He has no partner; this I have been commanded, and I am of the Muslims. O Allah, You are the King, there is no god worthy of worship but You. You are my Lord and I am Your slave. I have wronged myself and I admit my sin, so forgive me all my sins; none forgives sins but You. Guide me to the best character; none guides to the best of it but You. Turn bad character away from me; none turns it away from me but You. Here I am, at Your service. All good is in Your hands, and evil is not attributed to You. I exist by You and return to You. Blessed and exalted are You. I seek Your forgiveness and turn to You in repentance.",
    virtue:
      "A longer opening duʿā of the Prophet ﷺ. (Muslim 771)",
  },
  {
    id: "opening-jibril",
    title: "Opening Dua of the Night Prayer",
    arabic:
      "اللّٰهُمَّ رَبَّ جِبْرَائِيلَ ، وَمِيْكَائِيلَ ، وَإِسْرَافِيلَ ، فَاطِرَ السَّمٰوَاتِ وَالأَرْضِ ، عَالِمَ الغَيْبِ وَالشَّهَادَةِ أَنْتَ تَحْكُمُ بَيْنَ عِبَادِكَ فِيمَا كَانُوا فِيهِ يَخْتَلِفُونَ. اهْدِنِي لِمَا اخْتُلِفَ فِيهِ مِنَ الْحَقِّ بِإِذْنِكَ إِنَّكَ تَهْدِي مَنْ تَشَاءُ إِلَى صِرَاطٍ مُسْتَقيمٍ.",
    repeatCount: 1,
    translation:
      "O Allah, Lord of Jibrīl, Mīkāʾīl and Isrāfīl, Originator of the heavens and the earth, Knower of the unseen and the seen, You judge between Your slaves in that over which they differ. Guide me, by Your permission, to the truth in what is differed over. You guide whom You will to a straight path.",
    virtue:
      "The Prophet ﷺ opened his night prayer (Tahajjud) with this. (Muslim 770)",
  },
  {
    id: "opening-tahajjud",
    title: "Opening Dua of Tahajjud",
    arabic:
      "اللّٰهُمَّ لَكَ الْحَمْدُ ، أَنْتَ نُورُ السَّمٰوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ ، وَلَكَ الْحَمْدُ أَنْتَ قَيِّمُ السَّمٰوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ ، وَلَكَ الْحَمْدُ أَنْتَ رَبُّ السَّمٰواتِ وَالأَرْضِ وَمَنْ فِيهِنَّ ، وَلَكَ الْحَمْدُ لَكَ مُلْكُ السَّمٰوَاتِ وَالأَرْضِ وَمَنْ فِيهِنَّ ، وَلَكَ الْحَمْدُ أَنْتَ مَلِكُ السَّمٰوَاتِ وَالأَرْضِ ، وَلَكَ الْحَمْدُ ، أَنْتَ الْحَقُّ ، وَوَعْدُكَ الْحَقُّ ، وَقَوْلُكَ الْحَقُّ ، وَلِقاؤُكَ الْحَقُّ ، وَالْجَنَّةُ حَقٌّ ، وَالنَّارُ حَقٌّ ، وَالنَّبِيُّونَ حَقٌّ ، وَمُحَمَّدٌ حَقٌّ ، وَالسّاعَةُ حَقٌّ ، اللّٰهُمَّ لَكَ أَسْلَمْتُ ، وَعَلَيْكَ تَوَكَّلْتُ ، وَبِكَ آمَنْتُ ، وَإِلَيْكَ أَنَبْتُ ، وَبِكَ خاصَمْتُ ، وَإِلَيْكَ حاكَمْتُ. فَاغْفِرْ لِي مَا قَدَّمْتُ ، وَمَا أَخَّرْتُ ، وَمَا أَسْرَرْتُ ، وَمَا أَعْلَنْتُ ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي ، أَنْتَ المُقَدِّمُ ، وَأَنْتَ المُؤَخِّرُ لَا إِلٰهَ إِلَّا أَنْتَ ، أَنْتَ إِلٰهِي لَا إِلٰهَ إِلَّا أَنْتَ ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللّٰهِ.",
    repeatCount: 1,
    translation:
      "O Allah, praise is Yours. You are the Light of the heavens and the earth and all within them. Praise is Yours, You are the Sustainer of the heavens and the earth and all within them. Praise is Yours, You are the Lord of the heavens and the earth and all within them. Praise is Yours, Yours is the dominion of the heavens and the earth and all within them. Praise is Yours, You are the King of the heavens and the earth. Praise is Yours, You are the Truth, Your promise is true, Your word is true, the meeting with You is true, Paradise is true, the Fire is true, the Prophets are true, Muḥammad ﷺ is true and the Hour is true. O Allah, to You I have submitted, upon You I rely, in You I believe, to You I turn, by You I dispute and to You I refer judgement. So forgive me what I have sent ahead and what I have left behind, what I have hidden and what I have done openly, and what You know better than me. You are the One who brings forward and the One who puts back; there is no god worthy of worship but You. You are my God, there is no god worthy of worship but You. There is no power and no might except with Allah.",
    virtue:
      "The Prophet ﷺ said this when he rose at night for Tahajjud. (Bukhārī 1120, Muslim 769)",
  },
  {
    id: "taawwudh",
    title: "Before Reciting al-Fatihah",
    arabic:
      "أَعُوْذُ بِاللّٰهِ مِنَ الشَّيْطَانِ الرَّجِيْمِ.",
    repeatCount: 1,
    translation:
      "I seek the protection of Allah from the accursed Shayṭān.",
    virtue:
      "Said quietly before the recitation, followed by Bismillāh. (Qurʾān 16:98)",
  },
  {
    id: "ruku-azim",
    title: "In Ruku",
    arabic:
      "سُبْحانَ رَبِّيَ الْعَظِيمِ.",
    repeatCount: 3,
    translation:
      "Glory be to my Lord, the Most Great.",
    virtue:
      "Say it three times or more. (Muslim 772, Abū Dāwūd 871, Tirmidhī 262)",
  },
  {
    id: "ruku-sujud-forgive",
    title: "In Ruku and Sujud: Forgive Me",
    arabic:
      "سُبْحَانَكَ اللّٰهُمَّ رَبَّنَا وَبِحَمْدِكَ ، اللّٰهُمَّ اغْفِرْ لِي.",
    repeatCount: 1,
    translation:
      "Glory and praise be to You, O Allah, our Lord. O Allah, forgive me.",
    virtue:
      "ʿĀʾishah (raḍiy Allāhu ʿanhā) narrated that the Prophet ﷺ said this often in his rukūʿ and sujūd. (Bukhārī 794, Muslim 484)",
  },
  {
    id: "ruku-sujud-subbuh",
    title: "In Ruku and Sujud: Lord of the Angels",
    arabic:
      "سُبُّوحٌ ، قُدُّوسٌ ، رَبُّ المَلَائِكَةِ وَالرُّوحِ.",
    repeatCount: 1,
    translation:
      "Most Glorious, Most Holy, Lord of the angels and the Spirit.",
    virtue:
      "The Messenger of Allah ﷺ said this in his rukūʿ and sujūd. (Muslim 487)",
  },
  {
    id: "ruku-sujud-jabarut",
    title: "In Ruku and Sujud: Night Prayer",
    arabic:
      "سُبْحَانَ ذِي الْجَبَرُوتِ ، وَالْمَلَكُوتِ ، وَالْكِبْرِيَاءِ ، وَالْعَظَمَةِ.",
    repeatCount: 1,
    translation:
      "Glory be to the Possessor of might, dominion, majesty and greatness.",
    virtue:
      "The Prophet ﷺ said this in the rukūʿ and sujūd of his night prayer. (Abū Dāwūd 873, Nasāʾī 1049)",
  },
  {
    id: "ruku-laka",
    title: "In Ruku: To You I Have Bowed",
    arabic:
      "اللّٰهُمَّ لَكَ رَكَعْتُ ، وَبِكَ آمَنْتُ ، وَلَكَ أَسْلَمْتُ ، خَشَعَ لَكَ سَمْعِي ، وَبَصَرِي ، وَمُخِّي ، وَعَظْمِي ، وَعَصَبِي.",
    repeatCount: 1,
    translation:
      "O Allah, to You I have bowed, in You I believe and to You I have submitted. My hearing, my sight, my marrow, my bones and my sinews are humbled before You.",
    virtue:
      "(Muslim 771)",
  },
  {
    id: "rising-sami",
    title: "Rising From Ruku",
    arabic:
      "سَمِعَ اللّٰهُ لِمَنْ حَمِدَهُ.",
    repeatCount: 1,
    translation:
      "Allah hears the one who praises Him.",
    virtue:
      "Said while rising from rukūʿ by the imam and the one praying alone. (Bukhārī 795, 796)",
  },
  {
    id: "rising-rabbana",
    title: "Standing After Ruku",
    arabic:
      "رَبَّنَا وَلَكَ الْحَمْدُ ، حَمْدًا كَثيرًا طَيِّبًا مُبارَكًا فِيهِ.",
    repeatCount: 1,
    translation:
      "Our Lord, and Yours is the praise: abundant, good and blessed praise.",
    virtue:
      "A man said this behind the Prophet ﷺ, who then said that he saw more than thirty angels racing to be the first to write it down. (Bukhārī 799)",
  },
  {
    id: "rising-mil",
    title: "Standing After Ruku: Filling the Heavens",
    arabic:
      "مِلْءَ السَّمٰوَاتِ وَمِلْءَ الأَرْضِ ، وَمَا بَيْنَهُمَا ، وَمِلْءَ مَا شِئْتَ مِنْ شَيْءٍ بَعْدُ. أَهْلَ الثَّناءِ وَالْمَجْدِ ، أَحَقُّ مَا قَالَ الْعَبْدُ ، وَكُلُّنَا لَكَ عَبْدٌ. اللّٰهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ ، وَلَا مُعْطِيَ لِمَا مَنَعْتَ ، وَلَا يَنْفَعُ ذَا الجَدِّ مِنْكَ الجَدُّ.",
    repeatCount: 1,
    translation:
      "Filling the heavens, filling the earth, what is between them, and whatever else You will after that. You are worthy of praise and glory; this is the truest thing a slave can say, and we are all Your slaves. O Allah, none can withhold what You give, none can give what You withhold, and the wealth of the wealthy does not avail them against You.",
    virtue:
      "Can be added after \"Rabbanā wa laka-l-ḥamd\". (Muslim 477, 478)",
  },
  {
    id: "sujud-ala",
    title: "In Sujud",
    arabic:
      "سُبْحَانَ رَبِّيَ الأَعْلَى.",
    repeatCount: 3,
    translation:
      "Glory be to my Lord, the Most High.",
    virtue:
      "Say it three times or more. (Muslim 772, Abū Dāwūd 871, Tirmidhī 262)",
  },
  {
    id: "sujud-all-sins",
    title: "In Sujud: Forgive All My Sins",
    arabic:
      "اللّٰهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ: دِقَّهُ وَجِلَّهُ ، وَأَوَّلَهُ وَآخِرَهُ ، وَعَلَانِيَتَهُ وَسِرَّهُ.",
    repeatCount: 1,
    translation:
      "O Allah, forgive me all my sins: the small and the great, the first and the last, the open and the secret.",
    virtue:
      "The Messenger of Allah ﷺ said this in his sujūd. A person is closest to his Lord in sujūd, so make much duʿā in it. (Muslim 482, 483)",
  },
  {
    id: "sujud-rida",
    title: "In Sujud: I Seek Your Pleasure",
    arabic:
      "اللّٰهُمَّ إِنِّي أَعُوذُ بِرِضَاكَ مِنْ سَخَطِكَ ، وَبِمُعَافَاتِكَ مِنْ عُقوبَتِكَ ، وَأَعُوذُ بِكَ مِنْكَ ، لَا أُحْصِي ثَنَاءً عَلَيْكَ ، أَنْتَ كَمَا أَثْنَيْتَ عَلَى نَفْسِكَ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek protection in Your pleasure from Your anger, and in Your pardon from Your punishment, and I seek protection in You from You. I cannot count Your praises; You are as You have praised Yourself.",
    virtue:
      "ʿĀʾishah (raḍiy Allāhu ʿanhā) heard the Prophet ﷺ say this in sujūd at night. (Muslim 486)",
  },
  {
    id: "sujud-laka",
    title: "In Sujud: To You I Have Prostrated",
    arabic:
      "اللّٰهُمَّ لَكَ سَجَدْتُ وَبِكَ آمَنْتُ ، وَلَكَ أَسْلَمْتُ ، سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ ، وَصَوَّرَهُ ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ ، تَبَارَكَ اللّٰهُ أَحْسَنُ الْخَالِقينَ.",
    repeatCount: 1,
    translation:
      "O Allah, to You I have prostrated, in You I believe and to You I have submitted. My face has prostrated to the One who created it, shaped it, and opened its hearing and its sight. Blessed is Allah, the Best of creators.",
    virtue:
      "(Muslim 771)",
  },
  {
    id: "between-sujud-short",
    title: "Between the Two Sujud",
    arabic:
      "رَبِّ اغْفِرْ لِي ، رَبِّ اغْفِرْ لِي.",
    repeatCount: 1,
    translation:
      "My Lord, forgive me. My Lord, forgive me.",
    virtue:
      "Said while sitting between the two prostrations. (Abū Dāwūd 874, Ibn Mājah 897)",
  },
  {
    id: "between-sujud-long",
    title: "Between the Two Sujud: Longer Dua",
    arabic:
      "اللّٰهُمَّ اغْفِرْ لِي ، وَارْحَمْنِي ، وَاهْدِنِي ، وَاجْبُرْنِي ، وَعَافِنِي ، وَارْزُقْنِي ، وَارْفَعْنِي.",
    repeatCount: 1,
    translation:
      "O Allah, forgive me, have mercy on me, guide me, restore me, grant me well-being, provide for me and raise me in rank.",
    virtue:
      "(Abū Dāwūd 850, Tirmidhī 284, Ibn Mājah 898)",
  },
  {
    id: "sajdah-tilawah",
    title: "In the Sajdah of Recitation",
    arabic:
      "سَجَدَ وَجْهِيَ لِلَّذِي خَلَقَهُ ، وَشَقَّ سَمْعَهُ وَبَصَرَهُ بِحَوْلِهِ وَقُوَّتِهِ ، فَتَبارَكَ اللّٰهُ أَحْسَنُ الْخَالِقِينَ.",
    repeatCount: 1,
    translation:
      "My face has prostrated to the One who created it and opened its hearing and its sight by His might and power. Blessed is Allah, the Best of creators.",
    virtue:
      "Said in sujūd after reciting a verse of prostration. (Abū Dāwūd 1414, Tirmidhī 580)",
  },
  {
    id: "sajdah-tilawah-reward",
    title: "In the Sajdah of Recitation: Record a Reward",
    arabic:
      "اللّٰهُمَّ اكْتُبْ لِي بِهَا عِنْدَكَ أَجْرًا ، وَضَعْ عَنِّي بِهَا وِزْرًا ، وَاجْعَلْهَا لِي عِنْدَكَ ذُخْرًا ، وَتَقَبَّلْهَا مِنِّي كَمَا تَقَبَّلْتَهَا مِنْ عَبْدِكَ دَاوُدَ.",
    repeatCount: 1,
    translation:
      "O Allah, record for me a reward with You for it, remove a burden from me by it, make it a treasure for me with You, and accept it from me as You accepted it from Your slave Dāwūd.",
    virtue:
      "(Tirmidhī 579, Ibn Mājah 1053)",
  },
  {
    id: "tashahhud",
    title: "Tashahhud (At-Tahiyyat)",
    arabic:
      "التَّحِيَّاتُ لِلّٰهِ ، وَالصَّلَواتُ ، وَالطَّيِّباتُ ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللّٰهِ وَبَرَكَاتُهُ ، السَّلَامُ عَلَيْنَا وَعَلَى عِبَادِ اللّٰهِ الصَّالِحِينَ. أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسولُهُ.",
    repeatCount: 1,
    translation:
      "All greetings are for Allah, and all prayers and good things. Peace be upon you, O Prophet, and the mercy of Allah and His blessings. Peace be upon us and upon the righteous slaves of Allah. I bear witness that there is no god worthy of worship but Allah, and I bear witness that Muḥammad is His slave and Messenger.",
    virtue:
      "Said in every sitting of the prayer. The Prophet ﷺ taught it to Ibn Masʿūd (raḍiy Allāhu ʿanhu) as he taught a sūrah of the Qurʾān. (Bukhārī 831, 6265, Muslim 402)",
  },
  {
    id: "salawat-ibrahim",
    title: "Salawat (Durood Ibrahim)",
    arabic:
      "اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ ، وَعَلَى آلِ مُحَمَّدٍ ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ ، وَعَلَى آلِ إِبْرَاهِيمَ ، إِنَّكَ حَمِيدٌ مَجِيدٌ ، اللّٰهُمَّ بَارِكْ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ ، كَمَا بَارَكْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ ، إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    repeatCount: 1,
    translation:
      "O Allah, send blessings upon Muḥammad and the family of Muḥammad, as You sent blessings upon Ibrāhīm and the family of Ibrāhīm. You are Praiseworthy, Glorious. O Allah, bless Muḥammad and the family of Muḥammad, as You blessed Ibrāhīm and the family of Ibrāhīm. You are Praiseworthy, Glorious.",
    virtue:
      "Said after the tashahhud in the final sitting. (Bukhārī 3370)",
  },
  {
    id: "salawat-family",
    title: "Salawat: Another Wording",
    arabic:
      "اللّٰهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى أَزْوَاجِهِ وَذُرِّيَّتِهِ ، كَمَا صَلَّيْتَ عَلَى آلِ إِبْرَاهِيمَ. وَبَارِكْ عَلَى مُحَمَّدٍ وَعَلَى أَزْواجِهِ وَذُرِّيَّتِهِ ، كَمَا بَارَكْتَ عَلَى آلِ إِبْرَاهِيمَ. إِنَّكَ حَمِيدٌ مَجِيدٌ.",
    repeatCount: 1,
    translation:
      "O Allah, send blessings upon Muḥammad and his wives and offspring, as You sent blessings upon the family of Ibrāhīm. And bless Muḥammad and his wives and offspring, as You blessed the family of Ibrāhīm. You are Praiseworthy, Glorious.",
    virtue:
      "(Bukhārī 3369, Muslim 407)",
  },
  {
    id: "before-salam-four",
    title: "Before Salam: Protection From Four Things",
    arabic:
      "اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ ، وَمِنْ عَذَابِ جَهَنَّمَ ، وَمِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ ، وَمِنْ شَرِّ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek Your protection from the punishment of the grave, from the punishment of Hell, from the trials of life and death, and from the evil of the trial of al-Masīḥ al-Dajjāl.",
    virtue:
      "The Messenger of Allah ﷺ told us to seek protection from these four after the final tashahhud. (Bukhārī 1377, Muslim 588)",
  },
  {
    id: "before-salam-debt",
    title: "Before Salam: Protection From Sin and Debt",
    arabic:
      "اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَسِيحِ الدَّجَّالِ ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الْمَحْيَا وَالْمَمَاتِ. اللّٰهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْمَأْثَمِ وَالْمَغْرَمِ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek Your protection from the punishment of the grave, I seek Your protection from the trial of al-Masīḥ al-Dajjāl, and I seek Your protection from the trials of life and death. O Allah, I seek Your protection from sin and debt.",
    virtue:
      "(Bukhārī 832, Muslim 589)",
  },
  {
    id: "before-salam-zalamtu",
    title: "Before Salam: I Have Wronged Myself",
    arabic:
      "اللّٰهُمَّ إِنِّي ظَلَمْتُ نَفْسِي ظُلْمًا كَثِيرًا ، وَلَا يَغْفِرُ الذُّنوبَ إِلَّا أَنْتَ ، فَاغْفِرْ لِي مَغْفِرَةً مِنْ عِنْدِكَ وَارْحَمْنِي ، إِنَّكَ أَنْتَ الغَفورُ الرَّحيمُ.",
    repeatCount: 1,
    translation:
      "O Allah, I have greatly wronged myself, and none forgives sins but You. So grant me forgiveness from Yourself and have mercy on me. You are the Most Forgiving, the Most Merciful.",
    virtue:
      "The Prophet ﷺ taught this to Abū Bakr (raḍiy Allāhu ʿanhu) when he asked for a duʿā to say in his prayer. (Bukhārī 834, Muslim 2705)",
  },
  {
    id: "before-salam-qaddamtu",
    title: "Before Salam: Forgive What I Have Done",
    arabic:
      "اللّٰهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ ، وَمَا أَخَّرْتُ ، وَمَا أَسْرَرْتُ ، وَمَا أَعْلَنْتُ ، وَمَا أَسْرَفْتُ ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي. أَنْتَ الْمُقَدِّمُ ، وَأَنْتَ الْمُؤَخِّرُ لَا إِلٰهَ إِلَّا أَنْتَ.",
    repeatCount: 1,
    translation:
      "O Allah, forgive me what I have sent ahead and what I have left behind, what I have hidden and what I have done openly, what I have done in excess, and what You know better than me. You are the One who brings forward and the One who puts back. There is no god worthy of worship but You.",
    virtue:
      "The Prophet ﷺ said this between the tashahhud and the salām. (Muslim 771)",
  },
  {
    id: "before-salam-jannah",
    title: "Before Salam: Ask for Paradise",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ.",
    repeatCount: 1,
    translation:
      "O Allah, I ask You for Paradise and I seek Your protection from the Fire.",
    virtue:
      "(Abū Dāwūd 792, Ibn Mājah 910)",
  },
  {
    id: "before-salam-ilm",
    title: "Before Salam: By Your Knowledge of the Unseen",
    arabic:
      "اللّٰهُمَّ بِعِلْمِكَ الغَيْبَ وَقُدْرَتِكَ عَلَى الْخَلْقِ أَحْيِنِي مَا عَلِمْتَ الْحَيَاةَ خَيْرًا لِي ، وَتَوَفَّنِي إِذَا عَلِمْتَ الْوَفَاةَ خَيْرًا لِي ، اللّٰهُمَّ إِنِّي أَسْأَلُكَ خَشْيَتَكَ فِي الْغَيْبِ وَالشَّهَادَةِ ، وَأَسْأَلُكَ كَلِمَةَ الْحَقِّ فِي الرِّضَا وَالْغَضَبِ ، وَأَسْأَلُكَ الْقَصْدَ فِي الْغِنَى وَالْفَقْرِ ، وَأَسْأَلُكَ نَعِيمًا لَا يَنْفَدُ ، وَأَسْأَلُكَ قُرَّةَ عَيْنٍ لَا تَنْقَطِعُ ، وَأَسْأَلُكَ الرِّضَا بَعْدَ الْقَضَاءِ ، وَأَسْأَلُكَ بَرْدَ الْعَيْشِ بَعْدَ الْمَوْتِ ، وَأَسْأَلُكَ لَذَّةَ النَّظَرِ إِلَى وَجْهِكَ ، وَالشَّوْقَ إِلَى لِقائِكَ فِي غَيْرِ ضَرَّاءَ مُضِرَّةٍ ، وَلَا فِتْنَةٍ مُضِلَّةٍ ، اللّٰهُمَّ زَيِّنَا بِزِينَةِ الإِيمَانِ ، وَاجْعَلْنَا هُدَاةً مُهْتَدِينَ.",
    repeatCount: 1,
    translation:
      "O Allah, by Your knowledge of the unseen and Your power over creation, keep me alive as long as You know life to be better for me, and take me when You know death to be better for me. O Allah, I ask You for fear of You in secret and in public. I ask You for the word of truth in contentment and anger. I ask You for moderation in wealth and poverty. I ask You for bliss that never ends and a comfort of the eye that never ceases. I ask You for contentment after the decree, and for a life of ease after death. I ask You for the delight of looking at Your Face and the longing to meet You, without harm that injures or a trial that leads astray. O Allah, adorn us with the beauty of faith and make us guides who are rightly guided.",
    virtue:
      "ʿAmmār b. Yāsir (raḍiy Allāhu ʿanhu) said this in his prayer and said he heard it from the Messenger of Allah ﷺ. (Nasāʾī 1305)",
  },
  {
    id: "before-salam-ahad",
    title: "Before Salam: O Allah, the One",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْأَلُكَ يَا أَللَّهُ بِأَنَّكَ الْوَاحِدُ الْأَحَدُ الصَّمَدُ الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ ، وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ ، أَنْ تَغْفِرَ لِي ذُنُوبِي إِنَّكَ أَنْتَ الْغَفُورُ الرَّحِيمُ.",
    repeatCount: 1,
    translation:
      "O Allah, I ask You, O Allah, as You are the One, the Only, the Self-Sufficient Master, who has not given birth and was not born, and to whom no one is equal, to forgive me my sins. You are the Most Forgiving, the Most Merciful.",
    virtue:
      "The Prophet ﷺ heard a man say this in his tashahhud and said three times: \"He has been forgiven.\" (Abū Dāwūd 985, Nasāʾī 1301)",
  },
  {
    id: "before-salam-mannan",
    title: "Before Salam: By Allah's Greatest Name",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْأَلُكَ بِأَنَّ لَكَ الْحَمْدَ لَا إِلٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ ، الْمَنَّانُ ، يَا بَدِيعَ السَّمٰوَاتِ وَالْأَرْضِ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ ، يَا حَيُّ يَا قَيُّومُ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ.",
    repeatCount: 1,
    translation:
      "O Allah, I ask You, as all praise is Yours. There is no god worthy of worship but You, alone, without partner, the Bestower of favours. O Originator of the heavens and the earth, O Possessor of Majesty and Honour, O Ever Living, O Sustainer of all, I ask You for Paradise and I seek Your protection from the Fire.",
    virtue:
      "The Prophet ﷺ said that the man who made duʿā with words like these had called upon Allah by His greatest name. (Abū Dāwūd 1495, Nasāʾī 1300)",
  },
  {
    id: "before-salam-samad",
    title: "Before Salam: I Bear Witness You Are Allah",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْأَلُكَ بِأَنِّي أَشْهَدُ أَنَّكَ أَنْتَ اللّٰهُ لَا إِلٰهَ إِلَّا أَنْتَ الْأَحَدُ الصَّمَدُ الَّذِي لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ.",
    repeatCount: 1,
    translation:
      "O Allah, I ask You, as I bear witness that You are Allah. There is no god worthy of worship but You, the One, the Self-Sufficient Master, who has not given birth and was not born, and to whom no one is equal.",
    virtue:
      "Say this, then ask for what you need. (Abū Dāwūd 1493, Tirmidhī 3475)",
  },
  {
    id: "salam",
    title: "Ending the Prayer",
    arabic:
      "اَلسَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللّٰهِ.",
    repeatCount: 2,
    translation:
      "Peace be upon you, and the mercy of Allah.",
    virtue:
      "Said once turning to the right, then once turning to the left. (Abū Dāwūd 996, Tirmidhī 295)",
  },
  {
    id: "qunut-witr",
    title: "Qunoot in Witr",
    arabic:
      "اللّٰهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ ، وَعَافِنِي فِيمَنْ عَافَيْتَ ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ ، وَقِنِي شَرَّ مَا قَضَيْتَ ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَى عَلَيْكَ ، إِنَّهُ لَا يَذِلُّ مَنْ وَالَيْتَ ، وَلَا يَعِزُّ مَنْ عَادَيْتَ ، تَبارَكْتَ رَبَّنا وَتَعَالَيْتَ.",
    repeatCount: 1,
    translation:
      "O Allah, guide me among those You have guided, grant me well-being among those You have granted well-being, take me into Your care among those You have taken into Your care, bless me in what You have given, and protect me from the evil of what You have decreed. You decree and none decrees over You. The one You befriend is never humiliated, and the one You oppose is never honoured. Blessed are You, our Lord, and Exalted.",
    virtue:
      "The Messenger of Allah ﷺ taught this to al-Ḥasan b. ʿAlī (raḍiy Allāhu ʿanhumā) to say in Witr. (Abū Dāwūd 1425, Tirmidhī 464)",
  },
  {
    id: "qunut-umar",
    title: "Qunoot of Umar",
    arabic:
      "اللّٰهُمَّ إِيَّاكَ نَعْبُدُ ، وَلَكَ نُصَلِّي وَنَسْجُدُ ، وَإِلَيْكَ نَسْعَى وَنَحْفِدُ ، نَرْجُو رَحْمَتَكَ ، وَنَخْشَى عَذَابَكَ ، إِنَّ عَذَابَكَ بِالكَافِرِينَ مُلْحَقٌ. اللّٰهُمَّ إِنَّا نَسْتَعينُكَ ، وَنَسْتَغْفِرُكَ ، وَنُثْنِي عَلَيْكَ الْخَيْرَ ، وَلَا نَكْفُرُكَ ، وَنُؤْمِنُ بِكَ ، وَنَخْضَعُ لَكَ ، وَنَخْلَعُ مَنْ يَكْفُرُكَ.",
    repeatCount: 1,
    translation:
      "O Allah, You alone we worship, to You we pray and prostrate, and to You we strive and hasten. We hope for Your mercy and fear Your punishment; Your punishment will surely reach the disbelievers. O Allah, we ask for Your help and Your forgiveness, we praise You for all good, and we are not ungrateful to You. We believe in You, we humble ourselves before You, and we abandon those who reject You.",
    virtue:
      "A qunoot narrated from ʿUmar (raḍiy Allāhu ʿanhu), not from the Prophet ﷺ directly. The qunoot known in the Ḥanafī school, \"Allāhumma innā nastaʿīnuka\", is a close wording of it. (Bayhaqī: al-Sunan al-Kubrā)",
  },
  {
    id: "istikhara",
    title: "Dua of Istikhara",
    arabic:
      "اللّٰهُمَّ إِنِّي أَسْتَخِيرُكَ بِعِلْمِكَ ، وَأَسْتَقْدِرُكَ بِقُدْرَتِكَ ، وَأَسْأَلُكَ مِنْ فَضْلِكَ العَظِيمِ ، فَإِنَّكَ تَقْدِرُ وَلَا أَقْدِرُ ، وَتَعْلَمُ وَلَا أَعْلَمُ ، وَأَنْتَ عَلَّامُ الغُيُوبِ ، اللّٰهُمَّ إِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ خَيْرٌ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاقْدُرْهُ لِي وَيَسِّرْهُ لِي ثُمَّ بَارِكْ لِي فِيهِ ، وَإِنْ كُنْتَ تَعْلَمُ أَنَّ هَذَا الْأَمْرَ شَرٌّ لِي فِي دِينِي وَمَعَاشِي وَعَاقِبَةِ أَمْرِي فَاصْرِفْهُ عَنِّي وَاصْرِفْنِي عَنْهُ وَاقْدُرْ لِيَ الْخَيْرَ حَيْثُ كَانَ ، ثُمَّ أَرْضِنِي بِهِ.",
    repeatCount: 1,
    translation:
      "O Allah, I seek Your guidance by Your knowledge, I seek ability by Your power, and I ask You of Your great bounty. You have power and I do not, You know and I do not, and You are the Knower of the unseen. O Allah, if You know this matter to be good for me in my religion, my livelihood and the outcome of my affairs, then decree it for me, make it easy for me, and bless me in it. And if You know this matter to be bad for me in my religion, my livelihood and the outcome of my affairs, then turn it away from me and turn me away from it, decree good for me wherever it may be, and make me pleased with it.",
    virtue:
      "When facing a decision, pray two voluntary rakʿahs, then say this, naming your need at \"this matter\" (hādha-l-amr). (Bukhārī 1166)",
  },
  {
    id: "leave-masjid",
    title: "Leaving the Masjid",
    arabic:
      "بِسْمِ اللّٰهِ وَالصَّلَاةُ وَالسَّلَامُ عَلَى رَسُولِ اللّٰهِ ، اللّٰهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ ، اللّٰهُمَّ اعْصِمْنِي مِنَ الشَّيْطَانِ الرَّجِيمِ.",
    repeatCount: 1,
    translation:
      "In the name of Allah, and blessings and peace be upon the Messenger of Allah. O Allah, I ask You of Your bounty. O Allah, protect me from the accursed Shayṭān.",
    virtue:
      "Leave with the left foot first. (Muslim 713, Ibn Mājah 773)",
  },
];
