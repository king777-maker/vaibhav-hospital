export type ServiceSlug =
  | 'painless-normal-delivery'
  | 'laparoscopic-surgery'
  | 'geriatric-care'
  | 'pain-palliative-care';

export interface DoctorInfo {
  id: 'shreyanka' | 'vaibhav';
  name: string;
  qualifications: string;
  role: string;
  side: 'left' | 'right';
  imageAvif: string;
  imageAvif480: string;
  imageWebp: string;
  imageWebp480: string;
  imagePng: string;
  imageWidth: number;
  imageHeight: number;
  approvedFocus: readonly string[];
  relatedServiceSlugs: readonly ServiceSlug[];
}

export interface ServiceDetail {
  slug: ServiceSlug;
  title: string;
  shortDescription: string;
  stageLabel: string;
  leadDoctorId: DoctorInfo['id'];
  consultationPrompts: readonly string[];
}

export const HOSPITAL_INFO = {
  name: 'Vaibhav Hospital',
  tagline: 'Caring for every stage of life',
  heroHeadline: 'Specialist care for every stage of life.',
  heroSupporting:
    'Direct consultant care across obstetrics & gynaecology, minimally invasive surgery, critical care, geriatric medicine, and pain & palliative care in Kalaburagi.',
  address:
    '1st Floor, Old Jewargi Road, beside Chincholi Eye Hospital, Kalaburagi, Karnataka, India.',
  landmark: '1st Floor, Old Jewargi Road, beside Chincholi Eye Hospital',
  cityRegion: 'Kalaburagi, Karnataka, India',
  phoneRaw: '+91 8951806316',
  phoneDisplay: '+91 89518 06316',
  phoneHref: 'tel:+918951806316',
  directionsHref:
    'https://www.google.com/maps/search/?api=1&query=Vaibhav+Hospital%2C+1st+Floor%2C+Old+Jewargi+Road%2C+beside+Chincholi+Eye+Hospital%2C+Kalaburagi%2C+Karnataka%2C+India',
  instagramHref: 'https://www.instagram.com/p/DfBuojSTmdQ/',
} as const;

export const DOCTORS: readonly DoctorInfo[] = [
  {
    id: 'shreyanka',
    name: 'Dr. Shreyanka Nanda Badsheshi',
    qualifications: 'MBBS | DGO | DNB',
    role: 'Consultant Obstetrics & Gynaecology',
    side: 'left',
    imageAvif: '/images/dr-shreyanka.avif',
    imageAvif480: '/images/dr-shreyanka-480.avif',
    imageWebp: '/images/dr-shreyanka.webp',
    imageWebp480: '/images/dr-shreyanka-480.webp',
    imagePng: '/images/dr-shreyanka.png',
    imageWidth: 1100,
    imageHeight: 1150,
    approvedFocus: [
      'Consultant Obstetrics & Gynaecology',
      'Painless Normal Delivery — Safe & Comfortable Delivery Care',
      'Laparoscopic Surgery — Minimally Invasive Procedures',
    ],
    relatedServiceSlugs: ['painless-normal-delivery', 'laparoscopic-surgery'],
  },
  {
    id: 'vaibhav',
    name: 'Dr. Vaibhav Badsheshi',
    qualifications: 'MBBS | MD | IDCCM',
    role: 'Consultant Critical Care & Geriatric Physician',
    side: 'right',
    imageAvif: '/images/dr-vaibhav.avif',
    imageAvif480: '/images/dr-vaibhav-480.avif',
    imageWebp: '/images/dr-vaibhav.webp',
    imageWebp480: '/images/dr-vaibhav-480.webp',
    imagePng: '/images/dr-vaibhav.png',
    imageWidth: 1100,
    imageHeight: 1132,
    approvedFocus: [
      'Consultant Critical Care & Geriatric Physician',
      'Geriatric Care — Specialized Care for Elderly Patients',
      'Pain & Palliative Care — Compassionate Pain Management & Support',
    ],
    relatedServiceSlugs: ['geriatric-care', 'pain-palliative-care'],
  },
] as const;

export const SERVICES: readonly ServiceDetail[] = [
  {
    slug: 'painless-normal-delivery',
    title: 'Painless Normal Delivery',
    shortDescription: 'Safe & Comfortable Delivery Care.',
    stageLabel: 'Maternal & Beginnings',
    leadDoctorId: 'shreyanka',
    consultationPrompts: [
      'Antenatal consultation schedule with Dr. Shreyanka Nanda Badsheshi',
      'Individualized guidance on safe & comfortable delivery care',
      'Required clinical records to bring to your visit',
    ],
  },
  {
    slug: 'laparoscopic-surgery',
    title: 'Laparoscopic Surgery',
    shortDescription: 'Minimally Invasive Procedures.',
    stageLabel: 'Surgical Precision',
    leadDoctorId: 'shreyanka',
    consultationPrompts: [
      'Surgical evaluation and procedure suitability assessment',
      'Pre-consultation imaging or medical history to bring',
      'Appointment scheduling via the hospital desk',
    ],
  },
  {
    slug: 'geriatric-care',
    title: 'Geriatric Care',
    shortDescription: 'Specialized Care for Elderly Patients.',
    stageLabel: 'Senior Wellness',
    leadDoctorId: 'vaibhav',
    consultationPrompts: [
      'Comprehensive physician review with Dr. Vaibhav Badsheshi',
      'Current medication list and prior discharge summaries to carry',
      'Coordinated elderly patient visit planning',
    ],
  },
  {
    slug: 'pain-palliative-care',
    title: 'Pain & Palliative Care',
    shortDescription: 'Compassionate Pain Management & Support.',
    stageLabel: 'Comfort & Support',
    leadDoctorId: 'vaibhav',
    consultationPrompts: [
      'Pain management and supportive care consultation',
      'Symptom history and ongoing prescriptions to share with the doctor',
      'Family guidance and appointment scheduling',
    ],
  },
] as const;

export const PHILOSOPHY_STAGES = [
  {
    stage: 'Beginnings',
    title: 'Maternal & Delivery Care',
    detail:
      'Attentive obstetrics & gynaecology focused on safe, comfortable delivery care.',
  },
  {
    stage: 'Recovery',
    title: 'Minimally Invasive Surgery',
    detail:
      'Laparoscopic procedures designed around careful evaluation and patient clarity.',
  },
  {
    stage: 'Longevity',
    title: 'Critical & Geriatric Care',
    detail:
      'Specialized physician support tailored to elderly patients and critical care needs.',
  },
  {
    stage: 'Dignity',
    title: 'Pain & Palliative Support',
    detail:
      'Compassionate pain management and steady guidance for patients and families.',
  },
] as const;

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getDoctorById(id: DoctorInfo['id']): DoctorInfo {
  return DOCTORS.find((d) => d.id === id) ?? DOCTORS[0];
}
