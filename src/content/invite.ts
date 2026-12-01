export interface FamilyRow {
  label: string;
  honor?: string;
  value: string;
  nick?: string;
}

export interface LocalizedInvite {
  couple: {
    groom: string;
    groomShort: string;
    bride: string;
    brideShort: string;
  };
  opening: {
    deityBlessing: string;
    deityAlt: string;
    blessing: string;
    titleTop: string;
    titleBottom: string;
    names: string;
    date: string;
    hint: string;
    tapHint: string;
    guestLine: string;
  };
  groom: {
    kicker: string;
    title: string;
    nick: string;
    line: string;
    cue: string;
    hatLabel: string;
  };
  bride: {
    kicker: string;
    title: string;
    nick: string;
    line: string;
    lineDoor: string;
    knockPrompt: string;
    knockerLabel: string;
    mukutLabel: string;
  };
  story: {
    title: string;
    line: string;
    beats: {
      label: string;
      text: string;
    }[];
  };
  families: {
    title: string;
    line: string;
    captions: {
      groom: string;
      bride: string;
    };
    ghatLabel: string;
    groom: FamilyRow[];
    bride: FamilyRow[];
  };
  events: {
    title: string;
    hint: string;
    items: {
      id: string;
      image: string;
      name: string;
      day: string;
      time: string;
    }[];
  };
  letter: {
    blessing: string;
    heading: string;
    salutation: string;
    guestSalutation: string;
    paragraphs: string[];
    closing: string;
    signers: string[];
    requestLabel: string;
    requestFrom: string;
  };
  schedule: {
    title: string;
    events: {
      title: string;
      date: string;
      time: string;
      venueLabel: string;
      venue: string;
    }[];
    mapButton: string;
    countdownLabels: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    countdownToday: string;
    countdownDone: string;
    calendarButton: string;
  };
  footer: {
    line: string;
    shower: string;
    share: string;
    shareText: string;
    copied: string;
    names: string;
  };
  music: {
    play: string;
    pause: string;
  };
}

export const invite = {
  receptionMapUrl: 'https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
  countdownTarget: '2027-01-28T19:00:00+05:30',
  meta: {
    bn: {
      title: 'শুভ বউভাত | আদিত্য ও বিমূর্ত্তা',
      description: 'শুভ বউভাত ও প্রীতিভোজ — আদিত্য পাল ও বিমূর্ত্তা মজুমদার। বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩ (২৮শে জানুয়ারি ২০২৭)।',
    },
    en: {
      title: 'Wedding Reception | Aditya & Bimurta',
      description: 'Wedding Reception of Aditya Pal & Bimurta Majumder — Thursday, 28 January 2027 at Alo Tourism, KMDA Park, Chandannagar.',
    },
  },
  ics: [
    {
      uid: 'reception-20270128-aditya-bimurta@gaatchhora',
      summary: 'Wedding Reception — Aditya & Bimurta (আদিত্য ও বিমূর্ত্তার বউভাত)',
      description:
        'Wedding Reception of Aditya Pal & Bimurta Majumder. Directions: https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
      location: 'Alo Tourism - KMDA Park, Chandannagar',
      url: 'https://maps.app.goo.gl/VgiNjNeqxqRPQDCg8?g_st=iwb',
      start: '2027-01-28T13:30:00Z',
      end: '2027-01-28T17:30:00Z',
    },
  ],
  bn: {
    couple: {
      groom: 'আদিত্য পাল',
      groomShort: 'আদিত্য',
      bride: 'বিমূর্ত্তা মজুমদার',
      brideShort: 'বিমূর্ত্তা',
    },
    opening: {
      deityBlessing: 'মা শান্তিশ্বরীর আশীর্বাদে',
      deityAlt: 'মা শান্তিশ্বরী',
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      titleTop: 'শুভ',
      titleBottom: 'বউভাত',
      names: 'আদিত্য ও বিমূর্ত্তা',
      date: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩',
      hint: 'নিচে নামুন',
      tapHint: 'ছুঁয়ে দেখুন',
      guestLine: '{name}, আপনার সাদর নিমন্ত্রণ রইল',
    },
    groom: {
      kicker: 'বর',
      title: 'আমাদের আদিত্য',
      nick: '(রনি)',
      line: 'টোপরটা এখনও সোজা করে পরতে শেখেনি।',
      cue: 'পর্দা সরান',
      hatLabel: 'টোপর সোজা করুন',
    },
    bride: {
      kicker: 'কনে',
      title: 'আমাদের বিমূর্ত্তা',
      nick: '(গুরিয়া)',
      line: 'লজ্জা পাচ্ছে, তাই জানলার আড়ালে।',
      lineDoor: 'লজ্জা পাচ্ছে, তবু হাসিটা লুকোতে পারছে না।',
      knockPrompt: 'কড়া নাড়ুন',
      knockerLabel: 'দরজায় কড়া নাড়ুন',
      mukutLabel: 'মুকুট',
    },
    story: {
      title: 'গাঁটছড়া',
      line: 'দুটি মন, একটি নতুন পথচলা',
      beats: [
        {
          label: 'শুভ সূচনা',
          text: 'দুটি পরিবারের আশীর্বাদ ও ভালোবাসায় দুটি পথের প্রথম মিলন।',
        },
        {
          label: 'একসাথে',
          text: 'হাসি, গল্প আর একসাথে কাটানো হাজারো সুন্দর মুহূর্তের শুরু।',
        },
        {
          label: 'চিরবন্ধন',
          text: 'গাঁটছড়ার এই বাঁধনে বাকি জীবনটা হাতে হাত রেখে এগিয়ে চলা।',
        },
      ],
    },
    families: {
      title: 'দুই বাড়ি',
      line: 'যাঁদের আশীর্বাদে এই আনন্দ-সন্ধ্যা',
      captions: {
        groom: 'বরপক্ষ',
        bride: 'কনেপক্ষ',
      },
      ghatLabel: 'মঙ্গলঘট',
      groom: [
        { label: 'পাত্র', honor: 'কল্যাণীয়', value: 'আদিত্য পাল', nick: 'রনি' },
        { label: 'পিতা', value: 'শ্রী তপন কুমার পাল' },
        { label: 'মাতা', value: 'শ্রীমতী অনিতা পাল' },
        { label: 'বোন', value: 'অর্পিতা পাল', nick: 'সুম্বুল' },
        { label: 'নিবাস', value: 'সাউলি বটতলা, চন্দননগর, হুগলি - ৭১২১৩৬' },
      ],
      bride: [
        { label: 'পাত্রী', honor: 'কল্যাণীয়া', value: 'বিমূর্ত্তা মজুমদার', nick: 'গুরিয়া' },
        { label: 'পিতা', value: 'শ্রী বিশ্বজিৎ মজুমদার' },
        { label: 'মাতা', value: 'শ্রীমতী মিতা মজুমদার' },
        { label: 'নিবাস', value: 'মোরান রোড বাই লেন, চন্দননগর, হুগলি - ৭১২১৩৭' },
      ],
    },
    events: {
      title: 'অনুষ্ঠান',
      hint: 'পট খুলছে, নিচে নামুন',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'আইবুড়ো ভাত',
          day: 'সোমবার, ১০ই মাঘ ১৪৩৩',
          time: 'দুপুর ১টা',
        },
        {
          id: 'mehendi',
          image: 'event-mehendi',
          name: 'মেহেন্দি',
          day: 'সোমবার, ১০ই মাঘ ১৪৩৩',
          time: 'সন্ধে ৬টা',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'গায়ে হলুদ',
          day: 'মঙ্গলবার, ১১ই মাঘ ১৪৩৩',
          time: 'সকাল ৯টা',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'বিয়ে',
          day: 'মঙ্গলবার, ১১ই মাঘ ১৪৩৩',
          time: 'রাত ৮টা',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'বউভাত',
          day: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩',
          time: 'সন্ধে ৭টা থেকে',
        },
      ],
    },
    letter: {
      blessing: '॥ শ্রী শ্রী প্রজাপতয়ে নমঃ ॥',
      heading: 'সবিনয় নিবেদন',
      salutation: 'মহাশয় / মহাশয়া,',
      guestSalutation: 'প্রিয় {name},',
      paragraphs: [
        'প্রজাপতির আশীর্বাদে আমাদের পুত্র কল্যাণীয় আদিত্য পাল (রনি)-র শুভ পরিণয় সম্পন্ন হতে চলেছে মোরান রোড বাই লেন, চন্দননগর নিবাসী শ্রী বিশ্বজিৎ মজুমদার ও শ্রীমতী মিতা মজুমদারের কন্যা কল্যাণীয়া বিমূর্ত্তা মজুমদার (গুরিয়া)-র সঙ্গে।',
        'এই শুভ লগ্নে আগামী ১৩ই মাঘ ১৪৩৩, বৃহস্পতিবার (ইং ২৮শে জানুয়ারি ২০২৭), সন্ধে ৭টা থেকে “আলো ট্যুরিজম” — কে.এম.ডি.এ. পার্ক, চন্দননগর প্রাঙ্গণে নবদম্পতির শুভ বউভাত ও প্রীতিভোজের আয়োজন করা হয়েছে।',
        'উক্ত প্রীতিভোজে আপনি সপরিবারে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করলে আমরা বিশেষভাবে আনন্দিত ও বাধিত হব।',
        'পত্র দ্বারা নিমন্ত্রণের ত্রুটি মার্জনীয়।',
      ],
      closing: 'বিনীত',
      signers: ['শ্রী তপন কুমার পাল', 'শ্রীমতী অনিতা পাল ও পাল পরিবার'],
      requestLabel: 'বিশেষ অনুরোধে',
      requestFrom: 'ঠাকুমা শ্রীমতী স্বর্ণলতা পাল',
    },
    schedule: {
      title: 'দিনক্ষণ',
      events: [
        {
          title: 'প্রীতিভোজ (বউভাত)',
          date: 'বৃহস্পতিবার, ১৩ই মাঘ ১৪৩৩ (২৮শে জানুয়ারি ২০২৭)',
          time: 'সন্ধে ৭টা থেকে',
          venueLabel: 'স্থান',
          venue: '“আলো ট্যুরিজম” — কে.এম.ডি.এ. পার্ক, চন্দননগর',
        },
      ],
      mapButton: 'ম্যাপে অবস্থান দেখুন',
      countdownLabels: {
        days: 'দিন',
        hours: 'ঘণ্টা',
        minutes: 'মিনিট',
        seconds: 'সেকেন্ড',
      },
      countdownToday: 'আজ শুভ বউভাত!',
      countdownDone: 'শুভ বউভাত সম্পন্ন',
      calendarButton: 'ক্যালেন্ডারে রাখুন',
    },
    footer: {
      line: 'আসবেন কিন্তু।',
      shower: 'ফুল ছড়ান',
      share: 'নিমন্ত্রণ পাঠান',
      shareText: 'আদিত্য ও বিমূর্ত্তার বউভাতের সাদর নিমন্ত্রণ',
      copied: 'লিংক কপি হয়েছে',
      names: 'আদিত্য ও বিমূর্ত্তা',
    },
    music: {
      play: 'সঙ্গীত বাজান',
      pause: 'সঙ্গীত থামান',
    },
  } satisfies LocalizedInvite,
  en: {
    couple: {
      groom: 'Aditya Pal',
      groomShort: 'Aditya',
      bride: 'Bimurta Majumder',
      brideShort: 'Bimurta',
    },
    opening: {
      deityBlessing: 'With the Blessings of Maa Shantiswari',
      deityAlt: 'Maa Shantiswari',
      blessing: '|| Sri Sri Prajapataye Namah ||',
      titleTop: 'Wedding',
      titleBottom: 'Reception',
      names: 'Aditya & Bimurta',
      date: 'Thursday, 28 January 2027',
      hint: 'Scroll down',
      tapHint: 'Tap to open',
      guestLine: 'Dear {name}, you are warmly invited',
    },
    groom: {
      kicker: 'Groom',
      title: 'Our Groom Aditya',
      nick: '(Rony)',
      line: "Still hasn't quite mastered wearing the topor straight.",
      cue: 'Part the curtain',
      hatLabel: 'Straighten the topor',
    },
    bride: {
      kicker: 'Bride',
      title: 'Our Bride Bimurta',
      nick: '(Guria)',
      line: 'Shy behind the window, glowing with grace.',
      lineDoor: 'Shy behind the door, yet unable to hide her smile.',
      knockPrompt: 'Knock on the door',
      knockerLabel: 'Knock on the door',
      mukutLabel: 'Mukut',
    },
    story: {
      title: 'Gaatchhora',
      line: 'Two hearts, one timeless journey',
      beats: [
        {
          label: 'The Beginning',
          text: 'Two families coming together with blessings, warmth, and shared joy.',
        },
        {
          label: 'Together',
          text: 'The start of endless conversations, laughter, and cherished memories.',
        },
        {
          label: 'Forever',
          text: 'Tied in the sacred gaatchhora knot, stepping forward hand in hand.',
        },
      ],
    },
    families: {
      title: 'Two Families',
      line: 'With whose blessings this celebration shines',
      captions: {
        groom: "Groom's Family",
        bride: "Bride's Family",
      },
      ghatLabel: 'Mangal Ghat',
      groom: [
        { label: 'Groom', value: 'Aditya Pal', nick: 'Rony' },
        { label: 'Father', value: 'Sri Tapan Kumar Pal' },
        { label: 'Mother', value: 'Smt. Anita Pal' },
        { label: 'Sister', value: 'Arpita Pal', nick: 'Sumbul' },
        { label: 'Residence', value: 'Sauli Battala, Chandannagar, Hooghly 712136' },
      ],
      bride: [
        { label: 'Bride', value: 'Bimurta Majumder', nick: 'Guria' },
        { label: 'Father', value: 'Sri Biswajit Majumder' },
        { label: 'Mother', value: 'Smt. Mita Majumder' },
        { label: 'Residence', value: 'Moran Road Bye Lane, Chandannagar, Hooghly 712137' },
      ],
    },
    events: {
      title: 'Celebration',
      hint: 'Scroll down as the scroll opens',
      items: [
        {
          id: 'aiburobhat',
          image: 'event-aiburobhat',
          name: 'Aiburobhat',
          day: 'Monday, 25 January 2027',
          time: '1:00 PM',
        },
        {
          id: 'mehendi',
          image: 'event-mehendi',
          name: 'Mehendi',
          day: 'Monday, 25 January 2027',
          time: '6:00 PM',
        },
        {
          id: 'gayeholud',
          image: 'event-gayeholud',
          name: 'Gaye Holud',
          day: 'Tuesday, 26 January 2027',
          time: '9:00 AM',
        },
        {
          id: 'biye',
          image: 'event-biye',
          name: 'Wedding',
          day: 'Tuesday, 26 January 2027',
          time: '8:00 PM',
        },
        {
          id: 'bouvat',
          image: 'event-bouvat',
          name: 'Wedding Reception',
          day: 'Thursday, 28 January 2027',
          time: '7:00 PM onwards',
        },
      ],
    },
    letter: {
      blessing: '|| Sri Sri Prajapataye Namah ||',
      heading: 'Cordial Invitation',
      salutation: 'Dear Guest,',
      guestSalutation: 'Dear {name},',
      paragraphs: [
        'With the blessings of the Almighty, we joyfully invite you to celebrate the Wedding Reception of our son Aditya Pal (Rony) and Bimurta Majumder (Guria), daughter of Sri Biswajit Majumder and Smt. Mita Majumder of Moran Road Bye Lane, Chandannagar.',
        'Please join us on Thursday, 28th January 2027 (13th Magh 1433), from 7:00 PM onwards at “Alo Tourism” - KMDA Park, Chandannagar, to bless the newlyweds and share an evening of warmth and celebration.',
        'Your gracious presence with family will make this occasion truly memorable for us.',
        'Kindly treat this invitation as our personal call.',
      ],
      closing: 'Warm regards,',
      signers: ['Sri Tapan Kumar Pal', 'Smt. Anita Pal & Pal Family'],
      requestLabel: 'With Loving Request From',
      requestFrom: 'Grandmother Smt. Swarnalata Pal',
    },
    schedule: {
      title: 'Programme',
      events: [
        {
          title: 'Wedding Reception',
          date: 'Thursday, 28 January 2027 (13th Magh 1433)',
          time: '7:00 PM onwards',
          venueLabel: 'Venue',
          venue: '“Alo Tourism” - KMDA Park, Chandannagar',
        },
      ],
      mapButton: 'Open in Google Maps',
      countdownLabels: {
        days: 'Days',
        hours: 'Hours',
        minutes: 'Minutes',
        seconds: 'Seconds',
      },
      countdownToday: 'Today is the Reception!',
      countdownDone: 'Reception celebrations completed',
      calendarButton: 'Add to calendar',
    },
    footer: {
      line: 'See You There',
      shower: 'Shower Petals',
      share: 'Share Invite',
      shareText: 'Wedding Reception Invitation — Aditya & Bimurta',
      copied: 'Link copied to clipboard',
      names: 'Aditya & Bimurta',
    },
    music: {
      play: 'Play music',
      pause: 'Pause music',
    },
  } satisfies LocalizedInvite,
} as const;
