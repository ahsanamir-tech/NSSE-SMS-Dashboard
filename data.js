/* =============================================
   NSSE SMS — Mock Data Layer
   Simulates database records for demo purposes
   ============================================= */

'use strict';

const NSSE_DATA = {

  /* ── School Info ──────────────────────────── */
  school: {
    name: 'Nawaz Sharif School of Eminence',
    short: 'NSSE',
    motto: 'Excellence Through Knowledge',
    address: 'Main Boulevard, Lahore, Punjab, Pakistan',
    phone: '+92-42-3580-0001',
    estYear: 1998,
    currentSession: '2025–2026',
  },

  /* ── Users / Credentials ──────────────────── */
  users: [
    { id: 'U001', name: 'Dr. Imran Qureshi',    role: 'super_admin', username: 'superadmin', password: 'admin123',   avatar: 'IQ', email: 'admin@nsse.edu.pk'   },
    { id: 'U002', name: 'Prof. Khalid Mehmood', role: 'director',    username: 'director',   password: 'dir123',     avatar: 'KM', email: 'director@nsse.edu.pk' },
    { id: 'U003', name: 'Mrs. Sadia Malik',     role: 'principal',   username: 'principal',  password: 'prin123',    avatar: 'SM', email: 'principal@nsse.edu.pk'},
    { id: 'U004', name: 'Mr. Asad Noor',        role: 'teacher',     username: 'teacher',    password: 'teach123',   avatar: 'AN', email: 'asad@nsse.edu.pk'     },
    { id: 'U005', name: 'Ms. Fatima Zahra',     role: 'accounts',    username: 'accounts',   password: 'acc123',     avatar: 'FZ', email: 'accounts@nsse.edu.pk' },
    { id: 'U006', name: 'Mr. Bilal Hassan',     role: 'admission',   username: 'admission',  password: 'adm123',     avatar: 'BH', email: 'admission@nsse.edu.pk'},
    { id: 'U007', name: 'Ahmed Nawaz',          role: 'student',     username: 'student',    password: 'stu123',     avatar: 'AN', rollNo: 'NSSE-2026-0047', class: 'Grade 9', section: 'A', email: 'ahmed@nsse.edu.pk' },
  ],

  /* ── Classes / Grades ─────────────────────── */
  classes: [
    { id: 'C01', name: 'ECE',     fullName: 'Early Childhood Education', sections: ['A','B'],    students: 42, teacher: 'Mrs. Ayesha Khan',   icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">eco</span>', status: 'Active' },
    { id: 'C02', name: 'Prep',    fullName: 'Prep / KG',                 sections: ['A','B'],    students: 48, teacher: 'Mrs. Nadia Tariq',   icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">backpack</span>', status: 'Active' },
    { id: 'C03', name: 'Grade 1', fullName: 'Grade One',                 sections: ['A','B','C'],students: 75, teacher: 'Mr. Zafar Iqbal',    icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">menu_book</span>', status: 'Active' },
    { id: 'C04', name: 'Grade 2', fullName: 'Grade Two',                 sections: ['A','B','C'],students: 72, teacher: 'Mrs. Hina Baig',     icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">menu_book</span>', status: 'Active' },
    { id: 'C05', name: 'Grade 3', fullName: 'Grade Three',               sections: ['A','B'],    students: 66, teacher: 'Mr. Usman Ali',      icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">menu_book</span>', status: 'Active' },
    { id: 'C06', name: 'Grade 4', fullName: 'Grade Four',                sections: ['A','B'],    students: 60, teacher: 'Mrs. Sana Rauf',     icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">menu_book</span>', status: 'Active' },
    { id: 'C07', name: 'Grade 5', fullName: 'Grade Five',                sections: ['A','B'],    students: 64, teacher: 'Mr. Tariq Hassan',   icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">import_contacts</span>', status: 'Active' },
    { id: 'C08', name: 'Grade 6', fullName: 'Grade Six',                 sections: ['A','B'],    students: 58, teacher: 'Mrs. Rabia Noor',    icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">import_contacts</span>', status: 'Active' },
    { id: 'C09', name: 'Grade 7', fullName: 'Grade Seven',               sections: ['A','B'],    students: 55, teacher: 'Mr. Kamran Shah',    icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">import_contacts</span>', status: 'Active' },
    { id: 'C10', name: 'Grade 8', fullName: 'Grade Eight',               sections: ['A','B'],    students: 52, teacher: 'Mrs. Amna Riaz',     icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">school</span>', status: 'Exam'   },
    { id: 'C11', name: 'Grade 9', fullName: 'Grade Nine',                sections: ['A','B'],    students: 50, teacher: 'Mr. Asad Noor',      icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">school</span>', status: 'Exam'   },
    { id: 'C12', name: 'Grade 10',fullName: 'Grade Ten (Matriculation)', sections: ['A','B'],    students: 48, teacher: 'Mrs. Shazia Parveen',icon: '<span class="material-symbols-outlined" style="font-size: inherit; vertical-align: middle;">emoji_events</span>', status: 'Exam'   },
  ],

  /* ── Teacher's Assigned Classes ──────────── */
  teacherClasses: [
    { id: 'TC01', class: 'Grade 9', section: 'A', subject: 'Mathematics',       period: '08:00 AM', room: 'Room 12', nextExam: '2026-06-20', students: 26 },
    { id: 'TC02', class: 'Grade 9', section: 'B', subject: 'Mathematics',       period: '09:45 AM', room: 'Room 08', nextExam: '2026-06-20', students: 24 },
    { id: 'TC03', class: 'Grade 8', section: 'A', subject: 'Mathematics',       period: '11:30 AM', room: 'Room 05', nextExam: '2026-06-18', students: 28 },
    { id: 'TC04', class: 'Grade 7', section: 'A', subject: 'General Science',   period: '01:15 PM', room: 'Room 03', nextExam: '2026-06-22', students: 30 },
  ],

  /* ── Students (Grade 9-A for attendance demo) */
  students_9A: [
    { roll: '001', name: 'Ahmed Nawaz',       avatar: 'AN' },
    { roll: '002', name: 'Bilal Hussain',     avatar: 'BH' },
    { roll: '003', name: 'Fatima Akhtar',     avatar: 'FA' },
    { roll: '004', name: 'Hassan Raza',       avatar: 'HR' },
    { roll: '005', name: 'Iqra Yaseen',       avatar: 'IY' },
    { roll: '006', name: 'Junaid Malik',      avatar: 'JM' },
    { roll: '007', name: 'Kiran Shahzadi',    avatar: 'KS' },
    { roll: '008', name: 'Luqman Farooq',     avatar: 'LF' },
    { roll: '009', name: 'Mahrukh Tariq',     avatar: 'MT' },
    { roll: '010', name: 'Noman Iftikhar',    avatar: 'NI' },
  ],

  /* ── Finance Data ─────────────────────────── */
  finance: {
    totalCollection: 2847500,
    totalExpenses:   1923000,
    pendingFees:      386000,
    months: ['Jan','Feb','Mar','Apr','May','Jun'],
    collections: [420000, 395000, 510000, 480000, 465000, 577500],
    expenses:    [310000, 285000, 380000, 340000, 305000, 303000],
  },

  /* ── Student Academic Data (Ahmed Nawaz) ──── */
  studentAcademics: {
    rollNo: 'NSSE-2026-0047',
    class: 'Grade 9 – Section A',
    session: '2025–2026',
    gpa: 3.72,
    percentage: 85.4,
    attendance: 92,
    rank: 4,
    totalStudents: 26,
    subjects: [
      { name: 'Mathematics',     marks: 88, total: 100, grade: 'A', teacher: 'Mr. Asad Noor'       },
      { name: 'English',         marks: 82, total: 100, grade: 'B+', teacher: 'Mrs. Saira Ahmed'   },
      { name: 'Urdu',            marks: 90, total: 100, grade: 'A+', teacher: 'Mr. Riaz Hussain'   },
      { name: 'General Science', marks: 84, total: 100, grade: 'A', teacher: 'Mr. Asad Noor'       },
      { name: 'Islamiat',        marks: 95, total: 100, grade: 'A+', teacher: 'Maulana Zubair'     },
      { name: 'Pakistan Studies',marks: 79, total: 100, grade: 'B+', teacher: 'Mrs. Abida Shah'    },
      { name: 'Computer',        marks: 88, total: 100, grade: 'A',  teacher: 'Mr. Farhan Khan'    },
    ],
  },

  /* ── Diary / Homework ─────────────────────── */
  diary: [
    { subject: 'Mathematics',     date: '15 Jun 2026', text: 'Complete Exercise 7.4 (Q1–Q10). Review Chapter 7 summary for tomorrow\'s quiz.' },
    { subject: 'English',         date: '15 Jun 2026', text: 'Write a 300-word essay on "Benefits of Education". Due tomorrow.' },
    { subject: 'General Science', date: '14 Jun 2026', text: 'Read Chapter 12: Thermal Energy. Practice MCQs from the past paper.' },
    { subject: 'Urdu',            date: '13 Jun 2026', text: 'حمد اور نعت کا حفظ مکمل کریں۔ باب پنج کی خلاصہ لکھیں۔' },
  ],

  /* ── Fee Voucher ──────────────────────────── */
  feeVoucher: {
    voucherNo: 'FV-2026-06-0047',
    studentName: 'Ahmed Nawaz',
    rollNo: 'NSSE-2026-0047',
    class: 'Grade 9 – Section A',
    month: 'June 2026',
    dueDate: '25 June 2026',
    items: [
      { label: 'Tuition Fee',        amount: 3500 },
      { label: 'Computer Lab Fee',   amount:  500 },
      { label: 'Library Fee',        amount:  200 },
      { label: 'Sports Fund',        amount:  150 },
      { label: 'Exam Fee',           amount:  350 },
    ],
    fine: 0,
  },

  /* ── Pending Admissions ───────────────────── */
  pendingAdmissions: [
    { id: 'ADM001', name: 'Zainab Arif',    applyDate: '10 Jun 2026', applyClass: 'Grade 3', guardian: 'Mr. Arif Hussain',   status: 'Pending'  },
    { id: 'ADM002', name: 'Hamza Saleem',   applyDate: '11 Jun 2026', applyClass: 'Grade 1', guardian: 'Mr. Saleem Raza',    status: 'Pending'  },
    { id: 'ADM003', name: 'Nimra Farooqi',  applyDate: '12 Jun 2026', applyClass: 'Grade 7', guardian: 'Mr. Tariq Farooqi',  status: 'Review'   },
    { id: 'ADM004', name: 'Umar Farhan',    applyDate: '13 Jun 2026', applyClass: 'Grade 9', guardian: 'Mr. Farhan Ahmed',   status: 'Pending'  },
    { id: 'ADM005', name: 'Ameera Bashir',  applyDate: '14 Jun 2026', applyClass: 'Grade 5', guardian: 'Mrs. Bashir Sultana',status: 'Approved' },
  ],

  /* ── Recent Staff ─────────────────────────── */
  staff: [
    { id: 'ST001', name: 'Mr. Asad Noor',        dept: 'Mathematics',  designation: 'Senior Teacher', join: '2019', status: 'Active' },
    { id: 'ST002', name: 'Mrs. Saira Ahmed',      dept: 'English',      designation: 'Teacher',         join: '2021', status: 'Active' },
    { id: 'ST003', name: 'Mr. Farhan Khan',       dept: 'Computer',     designation: 'Lab In-Charge',   join: '2022', status: 'Active' },
    { id: 'ST004', name: 'Mrs. Rabia Noor',       dept: 'Urdu',         designation: 'Teacher',         join: '2020', status: 'Active' },
    { id: 'ST005', name: 'Maulana Zubair',        dept: 'Islamiat',     designation: 'Teacher',         join: '2018', status: 'Active' },
  ],

  /* ── Quick Stats for Admin ────────────────── */
  adminStats: {
    totalStudents: 690,
    totalStaff: 42,
    absenteesToday: 27,
    attendancePct: 96.1,
    pendingResults: 5,
    totalCollection: 2847500,
    collectionChange: '+12.4%',
    totalExpenses: 1923000,
  },

  /* ── Schedule (Teacher) ───────────────────── */
  schedule: {
    today: 'Monday',
    periods: [
      { time: '08:00–08:45', subject: 'Mathematics', class: 'Grade 9-A', room: 'Room 12', status: 'done'    },
      { time: '09:45–10:30', subject: 'Mathematics', class: 'Grade 9-B', room: 'Room 08', status: 'done'    },
      { time: '11:30–12:15', subject: 'Mathematics', class: 'Grade 8-A', room: 'Room 05', status: 'current' },
      { time: '01:15–02:00', subject: 'Gen. Science', class: 'Grade 7-A', room: 'Room 03', status: 'upcoming' },
    ],
  },

  /* ── Leave Applications (student) ────────── */
  leaveHistory: [
    { id: 'LV001', fromDate: '05 Jun 2026', toDate: '05 Jun 2026', reason: 'Medical appointment',       status: 'Approved' },
    { id: 'LV002', fromDate: '20 May 2026', toDate: '21 May 2026', reason: 'Family function',           status: 'Approved' },
    { id: 'LV003', fromDate: '18 Jun 2026', toDate: '19 Jun 2026', reason: 'Urgent family matter',     status: 'Pending'  },
  ],

};

/* Compute voucher total */
NSSE_DATA.feeVoucher.total = NSSE_DATA.feeVoucher.items.reduce((s, i) => s + i.amount, 0) + NSSE_DATA.feeVoucher.fine;

/* ── LocalStorage Database Wrapper ── */
const DB_KEY = 'nsse_db_v1';
let localDB = localStorage.getItem(DB_KEY);
if (localDB) {
  try {
    const parsed = JSON.parse(localDB);
    Object.assign(NSSE_DATA, parsed);
  } catch (e) {
    console.error("Failed to parse local DB", e);
  }
}

function saveDB() {
  localStorage.setItem(DB_KEY, JSON.stringify(NSSE_DATA));
}

window.saveDB = saveDB;

/* Export for module usage */
if (typeof module !== 'undefined') module.exports = NSSE_DATA;
