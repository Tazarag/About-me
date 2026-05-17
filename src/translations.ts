
export type Language = 'en' | 'jp';

export interface Translation {
  nav: {
    about: string;
    skills: string;
    experience: string;
    portfolio: string;
    contact: string;
  };
  hero: {
    greeting: string;
    role: string;
    description: string;
    cta: string;
    viewWork: string;
  };
  about: {
    title: string;
    content: string;
    coreFocusTitle: string;
    coreFocusSubtitle: string;
    coreFocusContent: string;
    creativeEyeTitle: string;
    creativeEyeSubtitle: string;
    creativeEyeContent: string;
    details: {
      label: string;
      value: string;
    }[];
  };
  skills: {
    title: string;
    proficiency: string;
    level: string;
    editing: string;
    frontend: string;
    backend: string;
  };
  experience: {
    title: string;
    items: {
      title: string;
      company: string;
      period: string;
    }[];
  };
  portfolio: {
    title: string;
    subtitle: string;
    viewBtn: string;
    projects: {
      name: string;
      description: string;
      tech: string;
    }[];
  };
  certifications: {
    title: string;
    description: string;
    list: string[];
  };
  contact: {
    title: string;
    description: string;
    nameLabel: string;
    emailLabel: string;
    messageLabel: string;
    sendBtn: string;
    whatsapp: string;
  };
  footer: {
    description: string;
    rights: string;
  };
}

export const translations: Record<Language, Translation> = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      portfolio: 'Portfolio',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm Tazar Al Ghaffar",
      role: 'Frontend Developer & Videographer',
      description: 'IT graduate with a high passion for web/mobile development and professional videography.',
      cta: 'Contact Me',
      viewWork: 'View Work',
    },
    about: {
      title: 'About Me',
      content: 'I am an IT graduate with a passion for web and mobile development. I am always enthusiastic about learning new things and current technological challenges. Besides IT, I am also a professional videographer with extensive experience in video editing.',
      coreFocusTitle: 'Core Focus',
      coreFocusSubtitle: 'Web & Mobile Passion',
      coreFocusContent: 'Dedicated to creating intuitive and engaging digital experiences using the latest technologies.',
      creativeEyeTitle: 'Creative Eye',
      creativeEyeSubtitle: 'Professional Videography',
      creativeEyeContent: 'Combining visual storytelling with modern editing techniques to produce high-impact content.',
      details: [
        { label: 'Origin', value: 'Special Region of Yogyakarta' },
        { label: 'Graduated', value: 'SMKN 5 Surakarta (2023)' },
        { label: 'Study', value: 'Adisudjipto Aerospace University' },
        { label: 'Interest', value: 'Web & Mobile Dev' },
      ],
    },
    skills: {
      title: 'Core Skills',
      proficiency: 'Technical Proficiency',
      level: 'Professional Level',
      editing: 'Video Editing',
      frontend: 'Frontend Development',
      backend: 'Backend Development',
    },
    experience: {
      title: 'Work Experience',
      items: [
        { title: 'Ads Video Creator (Intern)', company: 'PT. Ratakan', period: 'Internship' },
        { title: 'Editor', company: 'Sakanca Visual', period: 'Sakanca Team' },
        { title: 'Freelance Frontend Developer', company: 'Self-employed', period: 'Current' },
      ],
    },
    portfolio: {
      title: 'Portfolio Projects',
      subtitle: 'Selected works from collaboration and technology exploration.',
      viewBtn: 'View Project',
      projects: [
        { name: 'Banana Homestay Website', description: 'Homestay reservation website with responsive design.', tech: 'React, Tailwind' },
        { name: 'Sakanca Mobile Apps', description: 'Mobile application for Sakanca team internal needs.', tech: 'React Native' },
        { name: 'Short Movie by Sakanca Visual', description: 'Professional short film production.', tech: 'Adobe After Effects' },
      ],
    },
    certifications: {
      title: 'Certifications',
      description: 'Proof of my dedication in honing technical and professional skills in the digital industry.',
      list: [
        'Java Fundamental by Oracle',
        'Python by Netacad',
        'Professional Videography Adobe After Effects',
      ],
    },
    contact: {
      title: 'Contact Me',
      description: "I'm always open to new collaborations. Don't hesitate to send a message or look for partnership opportunities.",
      nameLabel: 'Your Name',
      emailLabel: 'Your Email',
      messageLabel: 'Message',
      sendBtn: 'Send Message',
      whatsapp: 'Chat via WhatsApp',
    },
    footer: {
      description: 'Building a digital future through relentless creativity and technological dedication.',
      rights: '© 2024 Tazar Al Ghaffar. All Rights Reserved.',
    },
  },
  jp: {
    nav: {
      about: 'プロフィール',
      skills: 'スキル',
      experience: '職歴',
      portfolio: '実績',
      contact: 'お問い合わせ',
    },
    hero: {
      greeting: 'タザール・アル・ガファールです',
      role: 'フロントエンドエンジニア & ビデオグラファー',
      description: 'Web・モバイルアプリ開発への情熱と、プロフェッショナルな映像制作技術を兼ね備えたITエンジニア。',
      cta: 'コンタクトを取る',
      viewWork: '制作実績を見る',
    },
    about: {
      title: '私について',
      content: 'IT系学科を卒業し、現在はWebおよびモバイルアプリの開発に強い情熱を持って取り組んでいます。最新技術の習得や課題解決に常に意欲的です。エンジニアとしての活動に加え、映像編集の豊富な経験を持つプロのビデオグラファーとしても活動しています。',
      coreFocusTitle: '中心的な注力点',
      coreFocusSubtitle: 'Web・モバイルへの情熱',
      coreFocusContent: '最新技術を活用し、直感的で魅力的なデジタル体験を創造することに専念しています。',
      creativeEyeTitle: 'クリエイティブな視点',
      creativeEyeSubtitle: 'プロフェッショナル映像制作',
      creativeEyeContent: '視覚的なストーリーテリングと現代的な編集技術を組み合わせ、インパクトのあるコンテンツを制作します。',
      details: [
        { label: '拠点', value: 'インドネシア、ジョグジャカルタ' },
        { label: '学歴', value: 'SMKN 5 Surakarta (2023年卒)' },
        { label: '在籍校', value: 'アディスジプト航空宇宙大学' },
        { label: '専門', value: 'Web & モバイル開発' },
      ],
    },
    skills: {
      title: 'スキルセット',
      proficiency: '技術的習熟度',
      level: 'プロフェッショナルレベル',
      editing: '映像編集',
      frontend: 'フロントエンド開発',
      backend: 'バックエンド開発',
    },
    experience: {
      title: '職務経験',
      items: [
        { title: '広告動画制作 (インターン)', company: 'PT. Ratakan', period: 'インターンシップ' },
        { title: '映像エディター', company: 'Sakanca Visual', period: 'Sakancaチーム' },
        { title: 'フリーランス・エンジニア', company: '自営業', period: '現在' },
      ],
    },
    portfolio: {
      title: '制作実績',
      subtitle: 'コラボレーションと技術探求から生まれた厳選された作品。',
      viewBtn: 'プロジェクトを見る',
      projects: [
        { name: 'Banana Homestay Webサイト', description: 'レスポンシブデザインを採用したホームステイ予約管理サイト。', tech: 'React, Tailwind' },
        { name: 'Sakanca モバイルアプリ', description: 'Sakancaチーム内部向けの業務効率化モバイルアプリケーション。', tech: 'React Native' },
        { name: 'Sakanca Visual 短編映画', description: 'プロフェッショナルな映像技術を駆使した短編映画制作。', tech: 'Adobe After Effects' },
      ],
    },
    certifications: {
      title: '資格・認定',
      description: 'デジタル業界における技術的・専門的スキルの研鑽に対する献身の証。',
      list: [
        'Java Fundamental (Oracle)',
        'Python (Netacad)',
        'Professional Videography (Adobe After Effects)',
      ],
    },
    contact: {
      title: 'お問い合わせ',
      description: '新しいコラボレーションを常に歓迎しています。メッセージの送信やパートナーシップのご提案など、お気軽にご連絡ください。',
      nameLabel: 'お名前',
      emailLabel: 'メールアドレス',
      messageLabel: 'メッセージ内容',
      sendBtn: '送信する',
      whatsapp: 'WhatsAppでチャットする',
    },
    footer: {
      description: '絶え間ない創造性と技術への献身を通じて、デジタルの未来を築きます。',
      rights: '© 2024 Tazar Al Ghaffar. All Rights Reserved.',
    },
  },
};
