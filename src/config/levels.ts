export type CharacterPose = 'calm' | 'thoughtful' | 'happy';

export type BackgroundId = 'campus' | 'studio' | 'spotlight';

export interface LevelConfig {
  id: number;
  title: string;
  subtitle: string;
  thesis: string;
  pose: CharacterPose;
  background: BackgroundId;
  xpReward: number;
  timeLimitSec?: number;
  implemented: boolean;
}

export interface ScheduleSlot {
  id: string;
  day: string;
  time: string;
  lecture: string;
  conflictLabel: string;
  isConflict: boolean;
}

export interface ProblemChoice {
  id: string;
  label: string;
  isCorrect: boolean;
  hint: string;
}

export interface ClueChip {
  id: string;
  label: string;
  isGood: boolean;
  rejectHint?: string;
}

export interface ObstacleFilterPair {
  id: string;
  obstacleTitle: string;
  obstacleSub: string;
  filterLabel: string;
  filterSub: string;
  clearedText: string;
}

export interface AdvantageItem {
  id: string;
  label: string;
  isJobly: boolean;
  rejectHint?: string;
}

export interface LaunchChannel {
  id: string;
  label: string;
  hint: string;
}

export const GRANT_GOAL_LABEL = '30 000 ₾';

export const CAMPUS_BACKDROP_SRC =
  '/src/assets/images/jobly_campus_backdrop_1797882278638.jpg';

export const STUDIO_BACKDROP_SRC =
  '/src/assets/images/jobly_studio_backdrop_1797883108095.jpg';

export const SPOTLIGHT_BACKDROP_SRC =
  '/src/assets/images/jobly_spotlight_backdrop_1797883391545.jpg';

export const BACKGROUNDS: Record<BackgroundId, string> = {
  campus: CAMPUS_BACKDROP_SRC,
  studio: STUDIO_BACKDROP_SRC,
  spotlight: SPOTLIGHT_BACKDROP_SRC,
};

export const CHARACTER_POSES: Record<
  CharacterPose,
  { src: string; alt: string; label: string }
> = {
  calm: {
    src: '/assets/character/calm.png',
    alt: 'Jobly სტუდენტი — მშვიდი პოზა',
    label: 'მშვიდი',
  },
  thoughtful: {
    src: '/assets/character/thoughtful.png',
    alt: 'Jobly სტუდენტი — დაფიქრებული პოზა',
    label: 'დაფიქრებული',
  },
  happy: {
    src: '/assets/character/happy.png',
    alt: 'Jobly სტუდენტი — გახარებული პოზა',
    label: 'გახარებული',
  },
};

export const LEVEL_1_SCHEDULE: ScheduleSlot[] = [
  {
    id: 'mon-am',
    day: 'ორშ',
    time: '09:00–12:00',
    lecture: 'ალგორითმების ლექცია',
    conflictLabel: '9-დან 5-მდე',
    isConflict: true,
  },
  {
    id: 'tue-pm',
    day: 'სამ',
    time: '14:00–16:00',
    lecture: 'დიზაინის სემინარი',
    conflictLabel: '',
    isConflict: false,
  },
  {
    id: 'wed-pm',
    day: 'ოთხ',
    time: '12:00–17:00',
    lecture: 'ბიზნესის პრაქტიკუმი',
    conflictLabel: '5/2-ზე',
    isConflict: true,
  },
  {
    id: 'thu-am',
    day: 'ხუთ',
    time: '10:00–12:00',
    lecture: 'მარკეტინგის კურსი',
    conflictLabel: '',
    isConflict: false,
  },
  {
    id: 'fri-am',
    day: 'პარ',
    time: '09:00–11:00',
    lecture: 'ინგლისურის სემინარი',
    conflictLabel: '',
    isConflict: false,
  },
];

export const LEVEL_1_REQUIRED_CONFLICTS = 2;

export const LEVEL_1_CHOICES: ProblemChoice[] = [
  {
    id: 'fixed-shifts',
    label: 'ფიქსირებული ცვლები ხელს უშლის სწავლას',
    isCorrect: true,
    hint: 'სწორია! გრაფიკის შეუსაბამობა მთავარი პრობლემაა.',
  },
  {
    id: 'too-many-books',
    label: 'უნივერსიტეტში ძალიან ბევრი საგანია',
    isCorrect: false,
    hint: 'ლექციები გეგმით მიდის; პრობლემა ხისტი ცვლებია.',
  },
  {
    id: 'no-backpack',
    label: 'სტუდენტს კამპუსში ტრანსპორტი სჭირდება',
    isCorrect: false,
    hint: 'წითელი მონიშვნები სამუშაო ცვლების შეჯახებას აჩვენებს.',
  },
];

export const LEVEL_2_CLUES: ClueChip[] = [
  {
    id: 'flex-schedule',
    label: 'ლექციებზე მორგებული ცვალებადი გრაფიკი',
    isGood: true,
  },
  {
    id: 'fixed-9-5',
    label: '9-5 სამსახური ყოველდღე',
    isGood: false,
    rejectHint: '9-5 სამსახური ლექციებს ემთხვევა.',
  },
  {
    id: 'paid-one-day',
    label: 'ერთდღიანი ანაზღაურებადი ცვლები სტუდენტისთვის',
    isGood: true,
  },
  {
    id: 'contract-12m',
    label: '12-თვიანი უცვლელი კონტრაქტი',
    isGood: false,
    rejectHint: 'უცვლელი კონტრაქტი გამოცდებისას გბოჭავს.',
  },
  {
    id: 'easy-swap',
    label: 'ცვლის მარტივი ჩანაცვლება გამოცდების დროს',
    isGood: true,
  },
  {
    id: 'full-time',
    label: 'სრული განაკვეთი კვირაში 5 დღე',
    isGood: false,
    rejectHint: 'სრული განაკვეთი სწავლას დროს ართმევს.',
  },
];

export const LEVEL_2_REQUIRED_CLUES = 3;

export const LEVEL_3_OBSTACLES: ObstacleFilterPair[] = [
  {
    id: 'schedule',
    obstacleTitle: 'ფიქსირებული 9-5 გრაფიკი',
    obstacleSub: 'ლექციების შეჯახება',
    filterLabel: 'გრაფიკის ფილტრი',
    filterSub: 'თავისუფალ საათებზე მორგება',
    clearedText: 'გრაფიკი მოერგო ლექციებს!',
  },
  {
    id: 'one-day',
    obstacleTitle: '12-თვიანი კონტრაქტი',
    obstacleSub: 'ხისტი ვალდებულება',
    filterLabel: 'ერთდღიანი ცვლები',
    filterSub: 'მოქნილი მოკლე ცვლა',
    clearedText: 'ერთდღიანი ცვლა გააქტიურდა!',
  },
  {
    id: 'verify',
    obstacleTitle: 'არასანდო დამსაქმებლები',
    obstacleSub: 'რისკიანი განცხადება',
    filterLabel: 'სტუდენტური ვერიფიკაცია',
    filterSub: 'აჩვენებს სანდო დამსაქმებლებს',
    clearedText: 'სანდო დამსაქმებლები ჩანს!',
  },
];

export const LEVEL_4_REQUIRED_PER_SIDE = 3;

export const LEVEL_4_ITEMS: AdvantageItem[] = [
  {
    id: 'flex-shifts',
    label: 'მოქნილი ცვლები',
    isJobly: true,
    rejectHint: 'მოქნილი ცვლები JOBLY-ის უპირატესობაა.',
  },
  {
    id: 'full-time-board',
    label: 'სრული განაკვეთი',
    isJobly: false,
    rejectHint: 'სრული განაკვეთი ტრადიციული დაფების მოთხოვნაა.',
  },
  {
    id: 'one-day-format',
    label: 'ერთდღიანი ფორმატი',
    isJobly: true,
    rejectHint: 'ერთდღიანი ფორმატი JOBLY-ის უპირატესობაა.',
  },
  {
    id: 'long-contract',
    label: 'გრძელი კონტრაქტი',
    isJobly: false,
    rejectHint: 'გრძელი კონტრაქტი ტრადიციული დაფების მოთხოვნაა.',
  },
  {
    id: 'fast-apply',
    label: 'სწრაფი აპლიკაცია',
    isJobly: true,
    rejectHint: 'სწრაფი აპლიკაცია JOBLY-ის უპირატესობაა.',
  },
  {
    id: 'fixed-9-5-board',
    label: 'ფიქსირებული 9-5 გრაფიკი',
    isJobly: false,
    rejectHint: 'ფიქსირებული 9-5 გრაფიკი ტრადიციული დაფის ფორმატია.',
  },
];

export const LEVEL_5_USER_GOAL = 100;
export const LEVEL_5_BUDGET_TOTAL = 10000;
export const LEVEL_5_BUDGET_STEP = 1000;
export const LEVEL_5_MIN_CHANNELS = 3;

export const LEVEL_5_CHANNELS: LaunchChannel[] = [
  {
    id: 'feed-boost',
    label: 'სოც. მედიის რეკლამები (Boost)',
    hint: 'მეტ ადამიანთან გავარდნა feed-ზე',
  },
  {
    id: 'video-ads',
    label: 'ვიდეო რეკლამები და მსახიობები',
    hint: 'მაღალხარისხიანი გადაღება და მსახიობების დაქირავება',
  },
  {
    id: 'banners',
    label: 'მარკეტინგული ბანერები და პოსტერები',
    hint: 'ბეჭდვა და ხილულ ლოკაციებზე განთავსება',
  },
  {
    id: 'campaigns',
    label: 'სარეკლამო კამპანიები',
    hint: 'გაშვების ფასიანი ციფრული კამპანიები',
  },
  {
    id: 'subscriptions',
    label: 'სოც. მედიის პრემიუმ გამოწერები',
    hint: 'კონტენტისა და ანალიტიკის ფასიანი პაკეტები',
  },
];

export interface ExpenseNode {
  id: string;
  label: string;
  initialWeight: number;
}

export interface GrantSliderItem {
  id: string;
  label: string;
  shortLabel: string;
  target: number;
  initial: number;
  max: number;
  step: number;
}

export const LEVEL_6_REVENUE_LABEL =
  'საკომისიო დამსაქმებლისგან შესრულებულ ცვლაზე';
export const LEVEL_6_MILESTONES = [50, 100, 200, 500, 700, 1000] as const;
export const LEVEL_6_INITIAL_REVENUE = 1;
export const LEVEL_6_MAX_REVENUE = LEVEL_6_MILESTONES.length;

export const LEVEL_6_EXPENSES: ExpenseNode[] = [
  { id: 'server', label: 'სერვერი', initialWeight: 1 },
  { id: 'verification', label: 'ვერიფიკაცია', initialWeight: 1 },
  { id: 'support', label: 'მხარდაჭერა', initialWeight: 1 },
];

export const LEVEL_7_GRANT_TOTAL = 30000;
export const LEVEL_7_IMPACT_LABEL = '6 თვეში 1000+ კმაყოფილი სტუდენტი';

export const LEVEL_7_SLIDERS: GrantSliderItem[] = [
  {
    id: 'product',
    label: 'მობილური და ვებ აპლიკაციის დამუშავება',
    shortLabel: 'პროდუქტი',
    target: 15000,
    initial: 10000,
    max: 20000,
    step: 1000,
  },
  {
    id: 'marketing',
    label: 'მარკეტინგი და პარტნიორი დამსაქმებლის მოზიდვა',
    shortLabel: 'მარკეტინგი',
    target: 10000,
    initial: 8000,
    max: 20000,
    step: 1000,
  },
  {
    id: 'operations',
    label: 'სერვერები, იურიდიული და საოპერაციო ხარჯები',
    shortLabel: 'ოპერაციები',
    target: 5000,
    initial: 7000,
    max: 15000,
    step: 1000,
  },
];

export const LEVELS: LevelConfig[] = [
  {
    id: 1,
    title: 'პრობლემა',
    subtitle: 'მონიშნე 2 კონფლიქტი და აირჩიე მთავარი პრობლემა.',
    thesis: 'ფიქსირებული ცვლები სტუდენტებს ლექციებს აცდენინებს.',
    pose: 'thoughtful',
    background: 'campus',
    xpReward: 100,
    implemented: true,
  },
  {
    id: 2,
    title: 'იდეის ყუთი',
    subtitle: 'ჩააგდე 3 სწორი მინიშნება იდეის ყუთში.',
    thesis: 'სტუდენტს მოქნილი გრაფიკი და მარტივი ცვლა სჭირდება.',
    pose: 'calm',
    background: 'campus',
    xpReward: 100,
    implemented: true,
  },
  {
    id: 3,
    title: 'გადაწყვეტა',
    subtitle: 'ჩართე 3 ფილტრი დაბრკოლებების მოსახსნელად.',
    thesis: 'Jobly-ის ფილტრები სტუდენტს სანდო და მოქნილ გზას უხსნის.',
    pose: 'happy',
    background: 'campus',
    xpReward: 150,
    implemented: true,
  },
  {
    id: 4,
    title: 'უპირატესობა',
    subtitle: 'ჩასვი 3-3 ფუნქცია კონკურენტებისა და Jobly-ის ყუთებში.',
    thesis: 'კონკურენტები სრულ განაკვეთს ითხოვენ, JOBLY კი მოქნილ ცვლებს!',
    pose: 'thoughtful',
    background: 'studio',
    xpReward: 150,
    implemented: true,
  },
  {
    id: 5,
    title: 'პირველი 100',
    subtitle: 'გაანაწილე 10 000 ₾ ფასიან მარკეტინგულ არხებში.',
    thesis: 'პირველ მომხმარებლებს ფასიანი რეკლამებით და კამპანიებით ვპოულობთ',
    pose: 'calm',
    background: 'studio',
    xpReward: 150,
    implemented: true,
  },
  {
    id: 6,
    title: 'ბალანსი',
    subtitle: 'გადახარე სასწორი დადებით მხარეს და ჩაკეტე ბალანსი.',
    thesis: 'დამსაქმებელი იხდის ცვლის საკომისიოს',
    pose: 'thoughtful',
    background: 'studio',
    xpReward: 150,
    implemented: true,
  },
  {
    id: 7,
    title: 'გრანტის ფინალი',
    subtitle: '3 სლაიდერით დაადასტურე 30 000 ₾ განაწილება.',
    thesis: '30 000 ლარი: პროდუქტი, მარკეტინგი, ოპერაციები = 6 თვეში 1000+ კმაყოფილი სტუდენტი.',
    pose: 'happy',
    background: 'spotlight',
    xpReward: 200,
    timeLimitSec: 20,
    implemented: true,
  },
];
