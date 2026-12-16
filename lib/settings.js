import 'server-only';
import { cache } from 'react';
import { dbConfigured, many, query } from './db';

// Everything the Site Editor can change, with the values the old site used.
export const DEFAULT_SETTINGS = {
  // School details
  school_name: 'Our Lady of Fatima Vocational Training Centre',
  school_email: 'info@ourladyoffatima.co.zw',
  school_reg_email: 'registration@ourladyoffatimavtc.co.zw',
  school_phone: '+263 773 833 645',
  school_address: 'Stand No. 24574 Pumula South, Bulawayo',
  school_facebook: 'https://www.facebook.com/people/Our-Lady-Of-Fatima-VTC/61583791887969/',
  school_twitter: '',
  school_youtube: '',
  office_hours: 'Mon–Fri: 8:00 AM – 5:00 PM\nSaturday: 8:00 AM – 12:00 PM',

  // Branding
  logo_img: '/img/logo.png',

  // Homepage slides
  slide1_tag: 'Vocational Training',
  slide1_title: 'Empowering Skills for a Brighter Future',
  slide1_text: 'Join Our Lady of Fatima Vocational Training Centre and learn practical skills for professional success in bakery, design, decor, hairdressing, and carpentry.',
  slide1_btn1_text: 'Read More',
  slide1_btn1_link: '/about',
  slide1_btn2_text: 'Enroll Now',
  slide1_btn2_link: '/enroll',
  slide1_img: '/img/carousel-1.jpg',
  slide2_tag: 'Practical Skills',
  slide2_title: 'Hands-On Training to Boost Your Career',
  slide2_text: 'We offer specialized courses in bakery, cutting and design, home decor, events decor, hairdressing, and carpentry to prepare you for the workforce.',
  slide2_btn1_text: 'Learn More',
  slide2_btn1_link: '/courses',
  slide2_btn2_text: 'Enroll Now',
  slide2_btn2_link: '/enroll',
  slide2_img: '/img/carousel-2.jpg',

  // Homepage services and about
  service1_icon: 'fa-graduation-cap',
  service1_title: 'Skilled Instructors',
  service1_text: 'Learn from highly experienced instructors dedicated to your success.',
  service2_icon: 'fa-tools',
  service2_title: 'Practical Training',
  service2_text: 'Hands-on experience in bakery, design, decor, hairdressing, and carpentry.',
  service3_icon: 'fa-certificate',
  service3_title: 'International Certificate',
  service3_text: 'Receive recognized certificates that enhance employability and credibility.',
  service4_icon: 'fa-home',
  service4_title: 'Career Opportunities',
  service4_text: 'We prepare students for self-employment and local business opportunities.',
  home_about_title: 'Welcome to Our Lady of Fatima Vocational Training Centre',
  home_about_text1: 'Our mission is to empower youth and adults with practical skills for employability and entrepreneurship. We provide a range of vocational courses designed to equip students with real-world experience.',
  home_about_text2: 'Our programs include bakery, cutting and design, home decor, events decor, hairdressing, and carpentry. Students learn from experienced instructors and gain hands-on training.',

  // About page
  about_subtitle: 'Who We Are',
  about_title: 'Empowering Skills, Building Futures',
  about_text1: 'Our Lady of Fatima Vocational Training Centre is dedicated to equipping students with practical skills that empower them to build sustainable livelihoods and contribute meaningfully to society. We offer a diverse range of hands-on training programs designed to prepare learners for employment, entrepreneurship, and community development.',
  about_text2: 'Established with a vision of transforming lives through education, our institution promotes excellence, discipline, and creativity — guided by Christian values and a strong commitment to service.',
  about_img: '/img/about.jpg',
  mission_text: 'To provide quality vocational and technical training that empowers students with life-changing skills, enabling them to become self-reliant, responsible citizens who contribute positively to their communities.',
  vision_text: 'To be a leading centre of excellence in vocational education and training, nurturing creativity, innovation, and entrepreneurship for a better and more productive society.',
  values_text: 'Faith, Integrity, Excellence, Service, Discipline, and Compassion — these values guide our teaching, learning, and community engagement.',
  principal_name: 'Mr Augustine Ncube',
  principal_title: 'Principal, Our Lady of Fatima Vocational Training Centre',
  principal_message: 'At Our Lady of Fatima Vocational Training Centre, we believe every student has the potential to succeed. Our programmes are designed to provide not only technical skills but also the confidence and character needed to thrive. We welcome learners from all backgrounds and look forward to supporting your learning journey.',
  principal_img: '',
  deputy_name: '',
  deputy_img: '',
  administrator_name: 'Mrs Nyathi',
  administrator_img: '',

  // Student portal launch date (YYYY-MM-DD); empty hides the countdown.
  portal_launch_date: '',
};

export const SETTING_KEYS = new Set(Object.keys(DEFAULT_SETTINGS));

// Old values were saved as "img/x.jpg" or "x.jpg"; new ones are full URLs.
export function imageUrl(value, fallback = '') {
  const v = (value || '').trim();
  if (!v) return fallback;
  if (/^https?:\/\//.test(v) || v.startsWith('/')) return v;
  return v.startsWith('img/') ? `/${v}` : `/img/${v}`;
}

export const getSettings = cache(async () => {
  const s = { ...DEFAULT_SETTINGS };
  if (!dbConfigured) return s;
  try {
    const rows = await many('SELECT key, value FROM site_settings');
    for (const r of rows) s[r.key] = r.value;
  } catch (err) {
    console.error('Could not load site settings:', err.message);
  }
  return s;
});

export async function saveSettings(values) {
  for (const [key, value] of Object.entries(values)) {
    await query(
      `INSERT INTO site_settings (key, value, updated_at) VALUES ($1, $2, now())
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`,
      [key, String(value ?? '')]
    );
  }
}
