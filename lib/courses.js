// The ten courses. Title, description and picture can be changed in the
// admin Site Editor; the rest is fixed here.
export const COURSES = [
  { slug: 'hairdressing', anchor: 'hairdressing', icon: 'fa-cut', color: '#e91e8c',
    title: 'Hairdressing', img: '/img/hairdressing_b873c0c204da.jpg',
    desc: 'Learn modern professional hair styling and cutting techniques.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Professional salon styling', 'Hair colouring & treatments', 'Client consultation', 'Business & hygiene practices'] },
  { slug: 'bakerystudies', anchor: 'bakerystudies', icon: 'fa-bread-slice', color: '#ff8c00',
    title: 'Bakery Studies', img: '/img/bakerystudies_948484d6ca83.jpg',
    desc: 'Master baking techniques for bread, pastries, and cakes.',
    duration: '12 months', level: 'Beginner – Intermediate',
    outcomes: ['Bread & pastry production', 'Cake decoration', 'Food safety & hygiene', 'Costing & small business skills'] },
  { slug: 'catering', anchor: 'catering', icon: 'fa-utensils', color: '#e53935',
    title: 'Catering', img: '/img/catering_0d598c530c99.jpg',
    desc: 'Professional catering skills for events, parties, and restaurants.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Menu planning & costing', 'Food preparation & presentation', 'Event catering logistics', 'Customer service'] },
  { slug: 'cuttingdesigning', anchor: 'cuttingdesigning', icon: 'fa-cut', color: '#8e24aa',
    title: 'Cutting and Designing', img: '/img/cuttingdesigning_13d702bf53a5.jpg',
    desc: 'Professional fashion cutting and garment design techniques.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Pattern drafting & cutting', 'Garment construction', 'Fashion design principles', 'Alterations & repairs'] },
  { slug: 'interiorhome_decor', anchor: 'interiorhomedecor', icon: 'fa-couch', color: '#00897b',
    title: 'Interior Home Decor', img: '/img/interiorhome_decor_e4c5c8612119.jpg',
    desc: 'Learn interior styling, decoration, and space planning techniques.',
    duration: '12 months', level: 'Beginner – Intermediate',
    outcomes: ['Space planning & layout', 'Colour & texture selection', 'Window treatments', 'Client presentations'] },
  { slug: 'beautytherapy', anchor: 'beautytherapy', icon: 'fa-spa', color: '#d81b60',
    title: 'Beauty Therapy', img: '/img/beautytherapy_0d08f64686b2.gif',
    desc: 'Learn skincare, massage, and beauty treatments professionally.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Facial & skin treatments', 'Nail care & extensions', 'Professional make-up', 'Aromatherapy & massage'] },
  { slug: 'computers', anchor: 'computers', icon: 'fa-laptop-code', color: '#1565c0',
    title: 'Computers', img: '/img/computers_5dc7f84a9e31.gif',
    desc: 'Gain skills in IT, programming, and software applications.',
    duration: '6 months', level: 'Beginner – Intermediate',
    outcomes: ['Microsoft Office Suite', 'Internet & email', 'Data entry & spreadsheets', 'Intro to programming'] },
  { slug: 'weldingsheet_metalwork', anchor: 'welding', icon: 'fa-fire', color: '#bf360c',
    title: 'Welding & Sheet Metalwork', img: '/img/weldingsheet_metalwork_0df86f54bbe4.gif',
    desc: 'Professional welding and metal fabrication skills for industry.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Arc & MIG welding', 'Sheet metal cutting & bending', 'Fabrication projects', 'Safety practices'] },
  { slug: 'woodwork', anchor: 'woodwork', icon: 'fa-hammer', color: '#6d4c41',
    title: 'Woodwork', img: '/img/woodwork_897e368f8ab3.gif',
    desc: 'Learn carpentry, furniture making, and woodworking techniques.',
    duration: '12 months', level: 'Beginner – Advanced',
    outcomes: ['Furniture design & construction', 'Joinery & cabinet making', 'Wood finishing & polishing', 'Estimation & costing'] },
  { slug: 'eventsdecor', anchor: 'eventsdecor', icon: 'fa-star', color: '#f9a825',
    title: 'Events Decor', img: '/img/eventsdecor_b5419ea84f93.gif',
    desc: 'Learn professional event decoration and styling techniques.',
    duration: '6 months', level: 'Beginner – Intermediate',
    outcomes: ['Event concept & design', 'Floral & centrepiece arrangements', 'Venue styling & setup', 'Client management'] },
];

// Gallery categories: the ten courses plus graduation.
export const GALLERY_CATEGORIES = [
  ...COURSES.map((c) => ({ slug: c.slug, label: c.title })),
  { slug: 'graduation', label: 'Graduation' },
];

// Merge Site Editor overrides into the course list.
export function coursesWithSettings(settings) {
  return COURSES.map((c) => {
    const img = (settings[`course_${c.slug}_img`] || '').trim();
    return {
      ...c,
      title: settings[`course_${c.slug}_title`] || c.title,
      desc: settings[`course_${c.slug}_desc`] || c.desc,
      img: img ? (/^https?:|^\//.test(img) ? img : `/${img.replace(/^\/?/, '')}`) : c.img,
    };
  });
}
