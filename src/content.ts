import type { SymptomId } from './study';

export type Language = 'en' | 'bn';

export const LINKS = {
  email: 'niajulnaim@gmail.com',
  phone: '+880 1521-778159',
  whatsapp: 'https://wa.me/8801521778159',
  github: 'https://github.com/Niazul11',
  linkedin: 'https://www.linkedin.com/in/niazulnaim',
  cv: '/assets/docs/Md_Niazul_Islam_Naim_CV.pdf',
  studySite: 'https://dengue-ml-website.vercel.app',
  studyCode: 'https://github.com/Niazul11/dengue-symptom-ml',
  studyData: 'https://doi.org/10.17632/t2h5528tc4.1',
};

const en = {
  title: 'Md. Niazul Islam Naim, full-stack developer',
  skip: 'Skip to content',
  nav: { label: 'On this page', study: 'Dengue study', more: 'More projects', about: 'About', contact: 'Contact', cv: 'CV' },
  switchTo: 'বাংলা',
  hero: {
    name: 'Md. Niazul Islam Naim',
    email: 'Email',
    intro:
      'Full-stack developer in Dhaka. I work with React, Node.js and PostgreSQL, and I’m open to developer jobs.',
  },
  study: {
    heading: 'Can you spot dengue from symptoms alone?',
    intro:
      'That was my thesis question. We asked 1,018 patients at Dhaka Medical College Hospital how their illness started. Every dot below is one patient.',
    canvasLabel: '1,018 dots, one for each patient.',
    positive: 'Dengue positive',
    negative: 'Dengue negative',
    people: (count: string) => `${count} people`,
    share: (percent: string, count: string, total: string) => `${percent}% (${count} of ${total})`,
    together: (count: string) => `${count} people were tested for dengue.`,
    choose: 'Choose what the dots show',
    testResult: 'Test result',
    symptoms: {
      fatigue: 'Tiredness',
      appetite: 'No appetite',
      nausea: 'Nausea',
      belly: 'Belly pain',
      rash: 'Rash',
      bleeding: 'Bleeding',
    } as Record<SymptomId, string>,
    findings: {
      result: 'Now pick a symptom from their first three days of illness.',
      fatigue: 'Nearly everyone with dengue said they were tired. In the other group it was fewer than half.',
      appetite: 'Losing your appetite was the other big difference between the groups.',
      nausea: 'Nausea was common in both groups, so it says less by itself.',
      belly: 'Belly pain was more common in people who did not have dengue.',
      rash: 'Rash was about as common in both groups. In our data it did not help.',
      bleeding: 'Bleeding was rare in the first three days, but more common with dengue.',
    } as Record<SymptomId | 'result', string>,
    result:
      'We trained five models on these answers. The best ones were right for 196 of 198 patients we had kept aside. When we took out the answers a diagnosis can change in someone’s memory, such as tiredness, fever and pain, accuracy fell to 79%.',
    caution: 'Patients already knew their test result when we asked. This is research, not medical advice.',
    links: { site: 'Try the demo', code: 'Code', data: 'Dataset' },
  },
  work: {
    moreHeading: 'More projects',
    hard: 'The hard part',
    live: 'Open the app',
    code: 'Code',
    main: [
      {
        id: 'threadflow',
        name: 'ThreadFlow',
        image: '/assets/projects/threadflow-preview.png',
        imageAlt: 'The ThreadFlow dashboard with pieces ordered, sewn, checked and shipped',
        about:
          'Order tracking for a garment export factory. It follows each buyer’s order from booking to shipment and marks the ones that will be late at the current sewing pace.',
        hard: 'Two people can save output for the same order at the same moment. The order is locked while one of them saves, so no entry is lost, and a shipment can never be larger than the pieces that passed quality check.',
        stack: 'React, TypeScript, Express, PostgreSQL',
        live: 'https://threadflow.niajulnaim.workers.dev',
        code: 'https://github.com/Niazul11/threadflow',
      },
      {
        id: 'techpulse',
        name: 'TechPulse',
        image: '/assets/projects/techpulse-preview.png',
        imageAlt: 'The TechPulse shop front page with a phone on offer',
        about:
          'An online electronics shop for Bangladesh with search, a wishlist, cash on delivery and order history.',
        hard: 'Two customers can go for the last phone together. Checking the stock and taking it is one single database update, so only one of them gets it. Prices are worked out on the server, so nobody can change one in the browser.',
        stack: 'React, TypeScript, Express, PostgreSQL',
        live: 'https://techpulse.niajulnaim.workers.dev',
        code: 'https://github.com/Niazul11/techpulse',
      },
    ],
    more: [
      {
        name: 'File System Simulator',
        image: '/assets/projects/file-system-preview.png',
        about: 'A small Unix-style file system in the browser. Cut the power in the middle of a write and watch it repair itself.',
        live: 'https://niazul11.github.io/file-system-simulator/',
        code: 'https://github.com/Niazul11/file-system-simulator',
      },
      {
        name: 'Drop Tower',
        image: '/assets/projects/drop-tower-preview.png',
        about: 'A 3D drop tower on Earth, the Moon, Mars or Jupiter, with live speed and g-force.',
        live: 'https://drop-tower-niazul.pages.dev',
        code: 'https://github.com/Niazul11/drop-tower-telemetry-lab',
      },
      {
        name: 'Hut Bazar',
        image: '/assets/projects/hut-bazar-preview.png',
        about: 'A village market drawn in C++ and OpenGL, with day, night, rain and lightning.',
        live: '',
        code: 'https://github.com/Niazul11/Hut-Bazar-OpenGL',
      },
    ],
  },
  about: {
    heading: 'About',
    photoAlt: 'Niazul Naim in a blue suit on the university campus',
    text: 'I studied Computer Science and Engineering at Daffodil International University and graduated in December 2026. I speak Bangla, English and some Hindi.',
    education: {
      heading: 'Education',
      items: [
        { name: 'B.Sc. in Computer Science and Engineering', place: 'Daffodil International University', detail: '2026, CGPA 3.65 of 4.00' },
        { name: 'HSC, Science', place: 'Niamatpur Govt. College', detail: '2021' },
        { name: 'SSC, Science', place: 'Niamatpur Govt. Model High School', detail: '2019' },
      ],
    },
    skills: {
      heading: 'What I use, and where',
      items: [
        { name: 'React, TypeScript, Tailwind CSS', where: 'ThreadFlow, TechPulse, Drop Tower' },
        { name: 'Node.js, Express, PostgreSQL', where: 'The APIs and databases of ThreadFlow and TechPulse' },
        { name: 'Python, pandas, scikit-learn', where: 'The dengue study' },
        { name: 'Three.js', where: 'Drop Tower' },
        { name: 'C++, OpenGL', where: 'Hut Bazar and programming contests' },
        { name: 'MySQL', where: 'University database course' },
      ],
    },
    certificates: {
      heading: 'Certificates',
      items: [
        { name: 'AWS Academy Cloud Foundations', by: 'Amazon Web Services, 2025', file: '' },
        { name: 'Career Essentials in Generative AI', by: 'Microsoft and LinkedIn, 2026', file: '/assets/certificates/career-essentials-generative-ai.pdf' },
        { name: 'Fundamentals of Agents', by: 'Hugging Face, 2026', file: '/assets/certificates/fundamentals-of-agents.webp' },
        { name: 'AI+ Prompt Engineer Level 1', by: 'AI CERTs, 2026', file: '/assets/certificates/prompt-engineer-level1.jpg' },
      ],
    },
  },
  contact: {
    heading: 'Let’s talk',
    text: 'I’m open to developer jobs and freelance work. Email is the best way to reach me.',
    copy: 'Copy email',
    copied: 'Copied',
    cv: 'Download CV',
  },
};

export type Content = typeof en;

const bn: Content = {
  title: 'মোঃ নিয়াজুল ইসলাম নাঈম, ফুল-স্ট্যাক ডেভেলপার',
  skip: 'মূল লেখায় যান',
  nav: { label: 'এই পাতায় আছে', study: 'ডেঙ্গু গবেষণা', more: 'আরও প্রজেক্ট', about: 'পরিচয়', contact: 'যোগাযোগ', cv: 'সিভি' },
  switchTo: 'English',
  hero: {
    name: 'মোঃ নিয়াজুল ইসলাম নাঈম',
    email: 'ইমেইল',
    intro:
      'ঢাকার ফুল-স্ট্যাক ডেভেলপার। React, Node.js আর PostgreSQL দিয়ে কাজ করি। ডেভেলপার চাকরির জন্য প্রস্তুত আছি।',
  },
  study: {
    heading: 'শুধু উপসর্গ দেখে কি ডেঙ্গু চেনা যায়?',
    intro:
      'এটাই ছিল আমার থিসিসের প্রশ্ন। ঢাকা মেডিকেল কলেজ হাসপাতালে ১,০১৮ জন রোগীর কাছে জানতে চেয়েছি, তাঁদের অসুস্থতা কীভাবে শুরু হয়েছিল। নিচের প্রতিটি বিন্দু একজন রোগী।',
    canvasLabel: '১,০১৮টি বিন্দু, প্রতি রোগীর জন্য একটি।',
    positive: 'ডেঙ্গু পজিটিভ',
    negative: 'ডেঙ্গু নেগেটিভ',
    people: (count) => `${count} জন`,
    share: (percent, count, total) => `${percent}% (${total} জনে ${count} জন)`,
    together: (count) => `${count} জনের ডেঙ্গু পরীক্ষা হয়েছিল।`,
    choose: 'বিন্দুগুলো কী দেখাবে তা বেছে নিন',
    testResult: 'পরীক্ষার ফল',
    symptoms: {
      fatigue: 'ক্লান্তি',
      appetite: 'অরুচি',
      nausea: 'বমি ভাব',
      belly: 'পেটব্যথা',
      rash: 'র‍্যাশ',
      bleeding: 'রক্তপাত',
    },
    findings: {
      result: 'এবার অসুস্থতার প্রথম তিন দিনের একটি উপসর্গ বেছে নিন।',
      fatigue: 'ডেঙ্গু রোগীদের প্রায় সবাই ক্লান্তির কথা বলেছেন। অন্য দলে অর্ধেকেরও কম।',
      appetite: 'দুই দলের আরেকটি বড় পার্থক্য হলো খাবারে অরুচি।',
      nausea: 'বমি ভাব দুই দলেই বেশি ছিল, তাই শুধু এটি দেখে কম বোঝা যায়।',
      belly: 'যাঁদের ডেঙ্গু ছিল না, তাঁদের মধ্যেই পেটব্যথা বেশি ছিল।',
      rash: 'র‍্যাশ দুই দলেই প্রায় সমান। আমাদের তথ্যে এটি আলাদা করতে সাহায্য করেনি।',
      bleeding: 'প্রথম তিন দিনে রক্তপাত কম ছিল, তবে ডেঙ্গু রোগীদের মধ্যে বেশি।',
    },
    result:
      'এই উত্তরগুলো দিয়ে আমরা পাঁচটি মডেল তৈরি করেছি। আলাদা করে রাখা ১৯৮ জনের মধ্যে সেরা মডেলগুলো ১৯৬ জনের ক্ষেত্রে ঠিক ছিল। রোগ জানার পর যেসব উত্তর মানুষ অন্যভাবে মনে করতে পারেন, যেমন ক্লান্তি, জ্বর ও ব্যথা, সেগুলো বাদ দিলে নির্ভুলতা ৭৯%-এ নেমে আসে।',
    caution: 'প্রশ্ন করার সময় রোগীরা পরীক্ষার ফল জানতেন। এটি গবেষণা, চিকিৎসা পরামর্শ নয়।',
    links: { site: 'ডেমো দেখুন', code: 'কোড', data: 'ডেটাসেট' },
  },
  work: {
    moreHeading: 'আরও প্রজেক্ট',
    hard: 'কঠিন অংশ',
    live: 'অ্যাপ খুলুন',
    code: 'কোড',
    main: [
      {
        ...en.work.main[0],
        imageAlt: 'ThreadFlow-এর ড্যাশবোর্ড',
        about:
          'পোশাক রপ্তানি কারখানার অর্ডার ট্র্যাকিং। প্রতিটি অর্ডার বুকিং থেকে শিপমেন্ট পর্যন্ত দেখা যায়, আর সেলাইয়ের বর্তমান গতিতে কোনটি দেরি হবে তা আগেই জানা যায়।',
        hard: 'একই অর্ডারে দুজন একসঙ্গে হিসাব সেভ করতে পারেন। একজন সেভ করার সময় অর্ডারটি লক থাকে, তাই কারও হিসাব হারায় না। আর কোয়ালিটি চেকে পাস করা সংখ্যার চেয়ে বেশি শিপমেন্ট করা যায় না।',
      },
      {
        ...en.work.main[1],
        imageAlt: 'TechPulse দোকানের প্রথম পাতা',
        about: 'বাংলাদেশের জন্য অনলাইন ইলেকট্রনিকস দোকান। আছে সার্চ, উইশলিস্ট, ক্যাশ অন ডেলিভারি আর আগের অর্ডারের তালিকা।',
        hard: 'শেষ ফোনটি দুজন একসঙ্গে কিনতে চাইতে পারেন। স্টক দেখা ও কমানো ডেটাবেসের একটিমাত্র আপডেটে হয়, তাই একজনই পান। দাম হিসাব হয় সার্ভারে, ব্রাউজার থেকে তা বদলানো যায় না।',
      },
    ],
    more: [
      { ...en.work.more[0], about: 'ব্রাউজারে ছোট একটি ইউনিক্স ধরনের ফাইল সিস্টেম। লেখার মাঝখানে বিদ্যুৎ বন্ধ করে দেখুন, নিজেই ঠিক হয়ে যায়।' },
      { ...en.work.more[1], about: 'পৃথিবী, চাঁদ, মঙ্গল বা বৃহস্পতিতে একটি ৩ডি ড্রপ টাওয়ার, সঙ্গে চলমান গতি ও জি-ফোর্স।' },
      { ...en.work.more[2], about: 'C++ আর OpenGL দিয়ে আঁকা গ্রামের হাট, দিন, রাত, বৃষ্টি ও বিদ্যুৎ চমকসহ।' },
    ],
  },
  about: {
    heading: 'পরিচয়',
    photoAlt: 'বিশ্ববিদ্যালয় ক্যাম্পাসে নীল স্যুটে নিয়াজুল নাঈম',
    text: 'আমি ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটিতে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং পড়েছি এবং ২০২৬ সালের ডিসেম্বরে স্নাতক হয়েছি। বাংলা, ইংরেজি ও কিছুটা হিন্দি বলতে পারি।',
    education: {
      heading: 'শিক্ষা',
      items: [
        { name: 'বি.এসসি. ইন কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং', place: 'ড্যাফোডিল ইন্টারন্যাশনাল ইউনিভার্সিটি', detail: '২০২৬, সিজিপিএ ৪.০০-এর মধ্যে ৩.৬৫' },
        { name: 'এইচএসসি, বিজ্ঞান', place: 'নিয়ামতপুর সরকারি কলেজ', detail: '২০২১' },
        { name: 'এসএসসি, বিজ্ঞান', place: 'নিয়ামতপুর সরকারি মডেল উচ্চ বিদ্যালয়', detail: '২০১৯' },
      ],
    },
    skills: {
      heading: 'কী ব্যবহার করি, কোথায়',
      items: [
        { name: 'React, TypeScript, Tailwind CSS', where: 'ThreadFlow, TechPulse, Drop Tower' },
        { name: 'Node.js, Express, PostgreSQL', where: 'ThreadFlow ও TechPulse-এর API ও ডেটাবেস' },
        { name: 'Python, pandas, scikit-learn', where: 'ডেঙ্গু গবেষণা' },
        { name: 'Three.js', where: 'Drop Tower' },
        { name: 'C++, OpenGL', where: 'Hut Bazar ও প্রোগ্রামিং প্রতিযোগিতা' },
        { name: 'MySQL', where: 'বিশ্ববিদ্যালয়ের ডেটাবেস কোর্স' },
      ],
    },
    certificates: { ...en.about.certificates, heading: 'সার্টিফিকেট' },
  },
  contact: {
    heading: 'কথা বলি',
    text: 'ডেভেলপার চাকরি ও ফ্রিল্যান্স কাজের জন্য প্রস্তুত আছি। ইমেইল করলেই সবচেয়ে সহজে পাবেন।',
    copy: 'ইমেইল কপি করুন',
    copied: 'কপি হয়েছে',
    cv: 'সিভি ডাউনলোড',
  },
};

export const CONTENT: Record<Language, Content> = { en, bn };
