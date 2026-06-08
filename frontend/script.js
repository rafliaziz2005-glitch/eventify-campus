/* ================================================================
   EVENTIFY CAMPUS — script.js  (FULL VERSION)
   Role-Based Auth  |  Admin Full CRUD  |  Back Navigation
================================================================ */

// ══════════════════════════════════════════════════════════════
// 1. DATA — localStorage sebagai simulasi database
// ══════════════════════════════════════════════════════════════

const ADMIN_ACCOUNTS = [
  { id:'adm1', role:'admin', nama:'Administrator',   email:'admin@eventify.ac.id', password:'Admin@123', avatar:'https://i.pravatar.cc/100?img=12', jabatan:'Super Admin'    },
  { id:'adm2', role:'admin', nama:'Dr. Budi Santoso', email:'budi@eventify.ac.id',  password:'Admin@456', avatar:'https://i.pravatar.cc/100?img=52', jabatan:'Event Manager'  },
];

const DEMO_USERS = [
  { id:'usr1', role:'mahasiswa', nama:'Ahmad Fauzi', nim:'2021110042',
    email:'demo@student.ac.id', password:'demo123',
    fakultas:'Fakultas Ilmu Komputer', prodi:'Sistem Informasi',
    avatar:'https://i.pravatar.cc/100?img=5' },
];

// Seed data peserta demo agar tabel admin tidak kosong
const SEED_PARTICIPANTS = [
  { userId:'p001', nama:'Sari Dewi',     nim:'2021110058', email:'sari@student.ac.id',   eventId:1, tanggal:'8 Jun 2025',  status:'Verified', kehadiran:'Hadir'      },
  { userId:'p002', nama:'Budi Santosa',  nim:'2020110031', email:'budi@student.ac.id',   eventId:1, tanggal:'8 Jun 2025',  status:'Pending',  kehadiran:'Belum'      },
  { userId:'p003', nama:'Rina Maharani', nim:'2022110077', email:'rina@student.ac.id',   eventId:2, tanggal:'9 Jun 2025',  status:'Verified', kehadiran:'Belum'      },
  { userId:'p004', nama:'Dimas Arif',    nim:'2021110099', email:'dimas@student.ac.id',  eventId:2, tanggal:'10 Jun 2025', status:'Verified', kehadiran:'Hadir'      },
  { userId:'p005', nama:'Putri Ayu',     nim:'2022110055', email:'putri@student.ac.id',  eventId:3, tanggal:'25 Mei 2025', status:'Verified', kehadiran:'Hadir'      },
  { userId:'p006', nama:'Reza Firmansyah',nim:'2020110020',email:'reza@student.ac.id',   eventId:4, tanggal:'10 Jun 2025', status:'Pending',  kehadiran:'Belum'      },
  // Demo user (usr1 = Ahmad Fauzi) — terdaftar & sudah diverifikasi kehadirannya
  { userId:'usr1', nama:'Ahmad Fauzi',   nim:'2021110042', email:'demo@student.ac.id',   eventId:1, tanggal:'17 Jun 2026', status:'Verified', kehadiran:'Hadir'      },
  { userId:'usr1', nama:'Ahmad Fauzi',   nim:'2021110042', email:'demo@student.ac.id',   eventId:4, tanggal:'28 Jun 2026', status:'Verified', kehadiran:'Hadir'      },
];

// Seed default events
const DEFAULT_EVENTS = [
  { id:1, title:'Workshop UI/UX Design 2026', category:'workshop',  date:'17 Jun 2026', dateRaw:'2026-06-17',
    timeStart:'08:00', timeEnd:'17:00', organizer:'UKM Desain & Kreativitas',
    cpEmail:'ukmdesain@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example1',
    location:'Aula A – Gedung Rektorat', quota:100, registered:68, price:'Gratis',  status:'Buka',
    img:'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80',
    desc:'Workshop intensif selama 1 hari penuh untuk belajar dasar-dasar UI/UX Design menggunakan Figma. Peserta akan mendapatkan pemahaman tentang design thinking, wireframing, prototyping, dan usability testing.',
    faq:'Q: Apakah perlu laptop?\nA: Ya, peserta wajib membawa laptop sendiri.\n\nQ: Apakah ada sertifikat?\nA: Ya, semua peserta yang hadir mendapat sertifikat digital.',
    schedule:[{time:'08.00',title:'Registrasi & Briefing',speaker:'Panitia'},{time:'09.00',title:'Pengantar UI/UX Design',speaker:'Andi Kurniawan'},{time:'11.00',title:'Hands-on Figma',speaker:'Andi Kurniawan'},{time:'13.00',title:'ISHOMA',speaker:''},{time:'14.00',title:'Design Challenge',speaker:'Mentors'},{time:'17.00',title:'Penutupan & Sertifikat',speaker:'Panitia'}],
    speakers:[{name:'Andi Kurniawan',role:'Senior UI/UX Designer – Tokopedia',img:'https://i.pravatar.cc/80?img=15'},{name:'Bela Setiawati',role:'Product Designer – Gojek',img:'https://i.pravatar.cc/80?img=25'}],
    participants:[] },
  { id:2, title:'Seminar Nasional Kecerdasan Buatan', category:'seminar', date:'25 Jun 2026', dateRaw:'2026-06-25',
    timeStart:'08:00', timeEnd:'16:30', organizer:'Himpunan Mahasiswa Teknik Informatika',
    cpEmail:'hmti.panitia@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example2',
    location:'Auditorium Utama', quota:200, registered:145, price:'Rp 50.000', status:'Buka',
    img:'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&q=80',
    desc:'Seminar nasional bertema "AI untuk Indonesia: Peluang, Tantangan, dan Masa Depan" menghadirkan pembicara dari akademisi dan industri teknologi terkemuka.',
    faq:'Q: Apakah tersedia makan siang?\nA: Ya, konsumsi disediakan panitia.\n\nQ: Boleh hadir walk-in?\nA: Tidak, wajib daftar terlebih dahulu.',
    schedule:[{time:'08.00',title:'Registrasi',speaker:'Panitia'},{time:'09.00',title:'Opening Ceremony',speaker:'Rektor'},{time:'09.30',title:'Keynote: AI & Masa Depan',speaker:'Prof. Dr. Sanjaya'},{time:'11.00',title:'Panel Discussion',speaker:'Para Ahli'},{time:'16.00',title:'Closing & Award',speaker:'Panitia'}],
    speakers:[{name:'Prof. Dr. Sanjaya',role:'Guru Besar Ilmu Komputer – UI',img:'https://i.pravatar.cc/80?img=52'},{name:'Cinta Maharani',role:'AI Research Lead – Google Indonesia',img:'https://i.pravatar.cc/80?img=36'}],
    participants:[] },
  { id:3, title:'Kompetisi Coding Mahasiswa 2026', category:'kompetisi', date:'20 Jul 2026', dateRaw:'2026-07-20',
    timeStart:'07:30', timeEnd:'17:00', organizer:'BEM Fakultas Ilmu Komputer',
    cpEmail:'bemfik.coding@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example3',
    location:'Lab Komputer – Gedung C', quota:50, registered:28, price:'Rp 25.000/tim', status:'Buka',
    img:'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&q=80',
    desc:'Ajang bergengsi kompetisi pemrograman tingkat mahasiswa se-wilayah. Total hadiah senilai Rp 15 juta menanti para pemenang.',
    faq:'Q: Boleh tim berapa orang?\nA: Maksimal 3 orang per tim.\n\nQ: Bahasa pemrograman apa yang diperbolehkan?\nA: Semua bahasa, kecuali yang berbasis visual/drag-drop.',
    schedule:[{time:'07.30',title:'Registrasi',speaker:'Panitia'},{time:'08.00',title:'Technical Briefing',speaker:'Juri'},{time:'08.30',title:'Babak Penyisihan',speaker:''},{time:'14.00',title:'Babak Final',speaker:''},{time:'16.30',title:'Pengumuman Pemenang',speaker:'Panitia'}],
    speakers:[{name:'Tim Juri',role:'Software Engineers & Akademisi',img:'https://i.pravatar.cc/80?img=11'}],
    participants:[] },
  { id:4, title:'Webinar Digital Marketing Era 5.0', category:'webinar', date:'28 Jun 2026', dateRaw:'2026-06-28',
    timeStart:'09:00', timeEnd:'12:00', organizer:'Komunitas Marketing Kampus',
    cpEmail:'kommarketing@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example4',
    location:'Online – Zoom Meeting', quota:150, registered:92, price:'Gratis', status:'Buka',
    img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80',
    desc:'Webinar eksklusif membahas strategi pemasaran digital di era industri 5.0. Topik meliputi social media marketing, SEO, content marketing, dan growth hacking.',
    faq:'Q: Apakah link Zoom akan dibagikan?\nA: Ya, dikirim via email setelah pendaftaran dikonfirmasi.\n\nQ: Apakah ada rekaman?\nA: Rekaman akan dibagikan ke peserta terdaftar.',
    schedule:[{time:'09.00',title:'Pembukaan',speaker:'MC'},{time:'09.15',title:'Digital Marketing Overview',speaker:'Reza Firmansyah'},{time:'10.30',title:'Case Study & Strategi',speaker:'Siti Nuraini'},{time:'11.30',title:'Q&A Session',speaker:'Peserta'}],
    speakers:[{name:'Reza Firmansyah',role:'Digital Marketing Strategist',img:'https://i.pravatar.cc/80?img=18'},{name:'Siti Nuraini',role:'Social Media Expert – Shopee',img:'https://i.pravatar.cc/80?img=47'}],
    participants:[] },
  { id:5, title:'Seminar Karir & Soft Skill Development', category:'seminar', date:'5 Jul 2026', dateRaw:'2026-07-05',
    timeStart:'08:00', timeEnd:'15:30', organizer:'Career Development Center Kampus',
    cpEmail:'cdc.kampus@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example5',
    location:'Aula B – Gedung Fakultas', quota:120, registered:78, price:'Rp 30.000', status:'Buka',
    img:'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80',
    desc:'Seminar persiapan karir untuk mahasiswa semester akhir. Membahas cara membangun personal branding, teknik wawancara kerja, dan menyusun CV yang menarik.',
    faq:'Q: Apakah ada mock interview langsung?\nA: Ya, ada sesi mock interview dengan HR profesional.\n\nQ: Siapa yang cocok mengikuti seminar ini?\nA: Mahasiswa semester 6 ke atas.',
    schedule:[{time:'08.00',title:'Registrasi',speaker:''},{time:'09.00',title:'Personal Branding',speaker:'Kevin Hardi'},{time:'10.30',title:'CV & Interview Tips',speaker:'Maya Sari'},{time:'15.00',title:'Mock Interview',speaker:'HR Professionals'}],
    speakers:[{name:'Kevin Hardi',role:'HR Director – Tech Company',img:'https://i.pravatar.cc/80?img=32'},{name:'Maya Sari',role:'Career Coach & Consultant',img:'https://i.pravatar.cc/80?img=44'}],
    participants:[] },
  { id:6, title:'Webinar Cybersecurity Essentials', category:'webinar', date:'12 Jul 2026', dateRaw:'2026-07-12',
    timeStart:'19:00', timeEnd:'21:30', organizer:'Security Community Indonesia',
    cpEmail:'security.community@eventify.ac.id', groupLink:'https://chat.whatsapp.com/example6',
    location:'Online – Google Meet', quota:200, registered:61, price:'Gratis', status:'Buka',
    img:'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=400&q=80',
    desc:'Webinar tentang dasar-dasar keamanan siber, ancaman terkini, ethical hacking, dan career path di bidang cybersecurity.',
    faq:'Q: Apakah perlu background IT?\nA: Tidak wajib, cocok untuk pemula.\n\nQ: Apakah ada sertifikat?\nA: Ya, sertifikat e-certificate diberikan setelah webinar.',
    schedule:[{time:'19.00',title:'Pembukaan',speaker:'MC'},{time:'19.15',title:'Ancaman Siber 2026',speaker:'Arif Wibowo'},{time:'20.15',title:'Ethical Hacking Demo',speaker:'Arif Wibowo'},{time:'21.00',title:'Q&A',speaker:'Peserta'}],
    speakers:[{name:'Arif Wibowo',role:'Certified Ethical Hacker',img:'https://i.pravatar.cc/80?img=22'}],
    participants:[] },
];

// Inisialisasi data – inject seed participants ke default events
function buildDefaultEvents() {
  const evs = JSON.parse(JSON.stringify(DEFAULT_EVENTS)); // deep clone
  SEED_PARTICIPANTS.forEach(p => {
    const ev = evs.find(e => e.id === p.eventId);
    if (ev) ev.participants.push(p);
  });
  return evs;
}

let users        = JSON.parse(localStorage.getItem('ec_users')        || 'null') || [...DEMO_USERS];
let currentUser  = JSON.parse(localStorage.getItem('ec_current_user') || 'null');
let eventsDB     = JSON.parse(localStorage.getItem('ec_events_db')    || 'null') || buildDefaultEvents();
let myRegistered = JSON.parse(localStorage.getItem('ec_my_events_' + (currentUser?.id || '')) || '[]');

// Migrasi: jika data lama tidak punya participants → re-seed
if (eventsDB.length && !eventsDB[0].hasOwnProperty('participants')) {
  eventsDB = buildDefaultEvents();
  localStorage.setItem('ec_events_db', JSON.stringify(eventsDB));
}

// Migrasi: jika event tidak punya field organizer/cpEmail/groupLink → patch dari DEFAULT_EVENTS
(function migrateEventFields() {
  let changed = false;
  eventsDB.forEach(ev => {
    const def = DEFAULT_EVENTS.find(d => d.id === ev.id);
    if (!def) return;
    ['organizer','cpEmail','groupLink','timeStart','timeEnd','faq'].forEach(field => {
      if (!ev[field] && def[field]) { ev[field] = def[field]; changed = true; }
    });
  });
  if (changed) localStorage.setItem('ec_events_db', JSON.stringify(eventsDB));
})();

// Migrasi: pastikan demo user (usr1) terdaftar di event seed-nya
(function migrateUsr1Registration() {
  const demoEventIds = SEED_PARTICIPANTS.filter(p => p.userId === 'usr1').map(p => p.eventId);
  const storedKey    = 'ec_my_events_usr1';
  let   stored       = JSON.parse(localStorage.getItem(storedKey) || '[]');
  let   changed      = false;
  demoEventIds.forEach(id => {
    if (!stored.includes(id)) { stored.push(id); changed = true; }
    // Pastikan participant entry ada di eventsDB
    const ev = eventsDB.find(e => e.id === id);
    if (ev) {
      if (!ev.participants) ev.participants = [];
      if (!ev.participants.find(p => p.userId === 'usr1')) {
        const seed = SEED_PARTICIPANTS.find(p => p.userId === 'usr1' && p.eventId === id);
        if (seed) { ev.participants.push(seed); changed = true; }
      }
    }
  });
  if (changed) {
    localStorage.setItem(storedKey, JSON.stringify(stored));
    localStorage.setItem('ec_events_db', JSON.stringify(eventsDB));
  }
  // Perbarui myRegistered jika currentUser adalah usr1
  if (currentUser?.id === 'usr1') {
    myRegistered = JSON.parse(localStorage.getItem(storedKey) || '[]');
  }
})();

function saveDB() {
  localStorage.setItem('ec_events_db', JSON.stringify(eventsDB));
  localStorage.setItem('ec_users',     JSON.stringify(users));
}

function nextEventId() {
  return eventsDB.length ? Math.max(...eventsDB.map(e => e.id)) + 1 : 1;
}

// ══════════════════════════════════════════════════════════════
// 2. NAVIGASI & BACK BUTTON
// ══════════════════════════════════════════════════════════════
let pageHistory = [];

function showPage(pageId) {
  ['landingPage','dashboardPage','eventsPage','detailPage','adminPage'].forEach(p => {
    const el = document.getElementById(p);
    if (el) el.classList.toggle('hidden', p !== pageId);
  });
  window.scrollTo(0, 0);
  if (pageId === 'eventsPage') renderEventsGrid('eventsPageGrid', eventsDB);
  if (pageId === 'adminPage')  renderAdminAll();
}

function navigateTo(pageId, pageLabel, fromLabel) {
  const cur = document.querySelector('.app-page:not(.hidden), #landingPage:not(.hidden)');
  if (cur) pageHistory.push(cur.id);
  showPage(pageId);
  document.querySelectorAll('#eventsBackLabel, #detailBackLabel').forEach(el => { if(el) el.textContent = fromLabel; });
}

function goBack() {
  if (!pageHistory.length) { goToLanding(); return; }
  const prev = pageHistory.pop();
  showPage(prev);
}

function goToLanding() {
  pageHistory = [];
  showPage('landingPage');
}

// ══════════════════════════════════════════════════════════════
// 3. INIT
// ══════════════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  renderEventsGrid('eventsGrid',     eventsDB.slice(0, 3));
  renderEventsGrid('eventsPageGrid', eventsDB);
  initCounters();
  initRevealOnScroll();
  initFilterButtons();
  if (currentUser) {
    myRegistered = JSON.parse(localStorage.getItem('ec_my_events_' + currentUser.id) || '[]');
    updateUserUI(currentUser);
    // Auto-restore halaman sesuai role
    if (currentUser.role === 'admin') {
      showPage('adminPage');
    } else {
      showPage('dashboardPage');
    }
  }
});
// ══════════════════════════════════════════════════════════════
// 4. NAVBAR
// ══════════════════════════════════════════════════════════════
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  // Efek navbar saat scroll
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger menu
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Klik menu navigasi
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();

      hamburger?.classList.remove('open');
      navLinks?.classList.remove('open');

      const targetId = link.getAttribute('href').replace('#', '');

      // Jika landing page tersembunyi, tampilkan dulu
      const landingPage = document.getElementById('landingPage');
      if (landingPage?.classList.contains('hidden')) {
        document.querySelectorAll('.app-page').forEach(page => {
          page.classList.add('hidden');
        });

        landingPage.classList.remove('hidden');
      }

      // Scroll ke section tujuan
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({
          behavior: 'smooth'
        });
      }, 100);
    });
  });

  // Highlight menu aktif saat scroll
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 100) {
        current = section.id;
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${current}`
      );
    });
  });
}

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({
    behavior: 'smooth'
  });
}

// ══════════════════════════════════════════════════════════════
// 5. SIDEBAR MOBILE
// ══════════════════════════════════════════════════════════════
document.addEventListener('click', e => {
  if (e.target.closest('.sidebar-toggle')) {
    const sb = e.target.closest('.app-layout')?.querySelector('.sidebar')
             || document.querySelector('.app-page:not(.hidden) .sidebar');
    sb?.classList.toggle('open');
  }
  if (!e.target.closest('.sidebar') && !e.target.closest('.sidebar-toggle'))
    document.querySelectorAll('.sidebar').forEach(s => s.classList.remove('open'));
});

// ══════════════════════════════════════════════════════════════
// 6. DASHBOARD TABS
// ══════════════════════════════════════════════════════════════
function showDashTab(tabId, linkEl) {
  document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tabId)?.classList.add('active');
  if (linkEl) {
    document.querySelectorAll('#dashboardPage .sidebar-link').forEach(l => l.classList.remove('active'));
    linkEl.classList.add('active');
  }
  if (tabId === 'myEvents') renderMyEvents();
  if (tabId === 'certificates') renderCertGrid();
  updateDashStats();
}

// ══════════════════════════════════════════════════════════════
// 7. ADMIN TABS  ← INI YANG HILANG SEBELUMNYA
// ══════════════════════════════════════════════════════════════
function switchAdminTab(tabId, triggerEl) {
  // Tab konten
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
  document.getElementById(tabId)?.classList.add('active');

  // Tombol nav di atas
  document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
  if (triggerEl) triggerEl.classList.add('active');
  else {
    // Sinkronkan tombol berdasarkan tabId
    document.querySelectorAll('.admin-tab-btn').forEach(b => {
      if (b.getAttribute('onclick')?.includes(tabId)) b.classList.add('active');
    });
  }

  // Sinkronkan sidebar admin
  document.querySelectorAll('#adminPage .sidebar-link').forEach(l => {
    l.classList.toggle('active', l.getAttribute('onclick')?.includes(tabId));
  });

  // Render konten tab yang aktif
  if (tabId === 'tabOverview')     renderAdminOverview();
  if (tabId === 'tabEvents')       renderAdminEventsTable();
  if (tabId === 'tabParticipants') { populateParticipantFilter(); renderAdminParticipantsTable(); }
  if (tabId === 'tabUsers')        renderAdminUsersTable();
}

function openAdminPage() {
  if (!currentUser || currentUser.role !== 'admin') {
    showToast('Akses ditolak! Hanya admin yang dapat membuka halaman ini.', 'error');
    return;
  }

  navigateTo('adminPage', 'Admin Panel', 'Dashboard');
}

// ══════════════════════════════════════════════════════════════
// 8. RENDER EVENTS
// ══════════════════════════════════════════════════════════════
function renderEventsGrid(containerId, events) {
  const el = document.getElementById(containerId);
  if (!el) return;

  if (!events.length) {
    el.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem;color:var(--text-300)">
        <i class="fas fa-calendar-times" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:.4"></i>
        <p>Tidak ada event yang ditemukan.</p>
      </div>`;
    return;
  }

  el.innerHTML = events.map(ev => {
    const isFull = ev.registered >= ev.quota;
    const isExpired = new Date(ev.dateRaw) < new Date();
    const alreadyReg = currentUser && myRegistered.includes(ev.id);
    const pct = Math.round((ev.registered / ev.quota) * 100);

    return `
    <div class="event-card" onclick="openEventDetail(${ev.id})">
      <div class="event-thumbnail">
        <img class="event-thumb-img" src="${ev.img}" alt="${ev.title}" loading="lazy"/>
        <div class="event-thumb-overlay"></div>

        <span class="event-cat-badge cat-${ev.category}">
          ${ev.category}
        </span>

        ${isFull
          ? '<span style="position:absolute;top:12px;left:12px;background:rgba(255,92,127,.92);color:#fff;font-size:.68rem;font-weight:700;padding:.22rem .6rem;border-radius:100px">PENUH</span>'
          : ''
        }
      </div>

      <div class="event-body">
        <div class="event-title">${ev.title}</div>

        <div class="event-meta">
          ${ev.organizer
            ? `<div class="event-meta-item"><i class="fas fa-building"></i>${ev.organizer}</div>`
            : ''
          }

          <div class="event-meta-item">
            <i class="fas fa-calendar-alt"></i>${ev.date}
          </div>

          <div class="event-meta-item">
            <i class="fas fa-map-marker-alt"></i>${ev.location}
          </div>

          <div class="event-meta-item">
            <i class="fas fa-money-bill-wave"></i>${ev.price}
          </div>
        </div>

        <div class="event-quota-bar">
          <div style="height:4px;background:var(--bg2);border-radius:4px;margin-bottom:.5rem;overflow:hidden">
            <div style="height:100%;width:${pct}%;background:${pct >= 100 ? '#ff5c7f' : 'linear-gradient(90deg,#5b50f0,#8b5cf6)'};border-radius:4px">
            </div>
          </div>
        </div>

        <div class="event-footer">
          <div class="event-quota">
            Kuota: <span>${ev.registered}/${ev.quota}</span>
          </div>

          <button
            class="btn-daftar"
            onclick="event.stopPropagation();handleDaftarEvent(${ev.id})"
            ${isExpired || isFull ? 'disabled style="background:var(--text-300);cursor:not-allowed;box-shadow:none"' : ''}
          >
            ${
              isExpired
                ? '⛔ Event Selesai'
                : isFull
                ? '🔒 Penuh'
                : alreadyReg
                ? '<i class="fas fa-check"></i> Terdaftar'
                : '<i class="fas fa-plus"></i> Daftar'
            }
          </button>

        </div>
      </div>
    </div>`;
  }).join('');
}

// ══════════════════════════════════════════════════════════════
// 9. DETAIL EVENT
// ══════════════════════════════════════════════════════════════
function openEventDetail(id) {
  const ev = eventsDB.find(e => e.id === id);
  if (!ev) return;
  const isFull     = ev.registered >= ev.quota;
  const alreadyReg = currentUser && myRegistered.includes(ev.id);
  const pct        = Math.round((ev.registered / ev.quota) * 100);

  document.getElementById('detailContent').innerHTML = `
    <img class="detail-banner" src="${ev.img}" alt="${ev.title}"/>
    <div class="detail-body">
      <div class="detail-main">
        <h1>${ev.title}</h1>
        <div class="detail-meta-row">
          <span class="detail-meta-item"><i class="fas fa-tag"></i>${ev.category}</span>
          <span class="detail-meta-item"><i class="fas fa-calendar-alt"></i>${ev.date}</span>
          <span class="detail-meta-item"><i class="fas fa-map-marker-alt"></i>${ev.location}</span>
          <span class="detail-meta-item"><i class="fas fa-users"></i>${ev.registered}/${ev.quota} peserta</span>
        </div>
        <p class="detail-desc">${ev.desc}</p>
        <div class="detail-section-title">Jadwal Acara</div>
        <div class="schedule-list">${ev.schedule.map(s => `
          <div class="schedule-item">
            <div class="schedule-time">${s.time}</div>
            <div class="schedule-info"><strong>${s.title}</strong>${s.speaker ? `<span>${s.speaker}</span>` : ''}</div>
          </div>`).join('')}</div>
        <div class="detail-section-title" style="margin-top:1.5rem">Narasumber</div>
        <div class="speaker-list">${ev.speakers.map(sp => `
          <div class="speaker-item">
            <img src="${sp.img}" alt="${sp.name}"/>
            <div><strong>${sp.name}</strong><span>${sp.role}</span></div>
          </div>`).join('')}</div>
      </div>
      <div class="detail-sidebar-card">
        <h3>Informasi Pendaftaran</h3>
        ${ev.organizer ? `<div class="detail-info-row"><span>Penyelenggara</span><span style="font-weight:600">${ev.organizer}</span></div>` : ''}
        <div class="detail-info-row"><span>Status</span><span style="color:${isFull ? 'var(--coral)' : 'var(--emerald)'};">${ev.status}</span></div>
        <div class="detail-info-row"><span>Biaya</span><span>${ev.price}</span></div>
        <div class="detail-info-row"><span>Kuota</span><span>${ev.quota} orang</span></div>
        <div class="detail-info-row"><span>Terdaftar</span><span>${ev.registered} orang</span></div>
        <div class="detail-info-row"><span>Sisa Slot</span><span style="color:var(--emerald);font-weight:700">${ev.quota - ev.registered} slot</span></div>
        ${ev.cpEmail ? `<div class="detail-info-row"><span>Contact Person</span><span><a href="mailto:${ev.cpEmail}" style="color:var(--indigo);font-weight:600;font-size:.82rem;word-break:break-all">${ev.cpEmail}</a></span></div>` : ''}
        ${ev.groupLink ? `<div class="detail-info-row"><span>Grup WhatsApp</span><span><a href="${ev.groupLink}" target="_blank" style="color:#25d366;font-weight:700"><i class="fab fa-whatsapp"></i> Bergabung</a></span></div>` : ''}
        <div class="quota-bar"><div class="quota-fill" style="width:${pct}%"></div></div>
        <button class="btn-primary btn-block" onclick="handleDaftarEvent(${ev.id})"
          ${isFull ? 'disabled style="background:var(--text-300);cursor:not-allowed;box-shadow:none"' : ''}>
          <i class="fas fa-${alreadyReg ? 'check-circle' : 'user-plus'}"></i>
          ${isFull ? 'Kuota Penuh' : alreadyReg ? 'Sudah Terdaftar' : 'Daftar Sekarang'}
        </button>
        ${!currentUser ? `<p style="text-align:center;font-size:.77rem;color:var(--text-300);margin-top:.75rem">
          <a href="#" onclick="openModal('loginModal')" style="color:var(--indigo);font-weight:600">Login</a> terlebih dahulu untuk mendaftar</p>` : ''}
      </div>
    </div>`;

  const nameEl = document.getElementById('detailBcName');
  if (nameEl) nameEl.textContent = ev.title.length > 30 ? ev.title.slice(0,30)+'…' : ev.title;

  const cur = document.querySelector('.app-page:not(.hidden), #landingPage:not(.hidden)');
  if (cur) pageHistory.push(cur.id);
  showPage('detailPage');
}
// ══════════════════════════════════════════════════════════════
// 10. DAFTAR EVENT
// ══════════════════════════════════════════════════════════════
function handleDaftarEvent(id) {

  if (!currentUser) {
    openModal('loginModal');
    showToast('Silakan login terlebih dahulu!', 'info');
    return;
  }

  if (currentUser.role === 'admin') {
    showToast('Admin tidak dapat mendaftar event.', 'info');
    return;
  }

  const ev = eventsDB.find(e => e.id === id);

  if (!ev) return;

  // CEK APAKAH EVENT SUDAH LEWAT
  if (new Date(ev.dateRaw) < new Date()) {
    showToast('Event sudah selesai!', 'error');
    return;
  }

  // CEK KUOTA
  if (ev.registered >= ev.quota) {
    showToast('Kuota event sudah penuh!', 'error');
    return;
  }

  // CEK SUDAH TERDAFTAR
  if (myRegistered.includes(id)) {
    showToast('Kamu sudah terdaftar di event ini!', 'info');
    return;
  }

  // SIMPAN PENDAFTARAN
  myRegistered.push(id);
  ev.registered++;

  if (!ev.participants) {
    ev.participants = [];
  }

  ev.participants.push({
    userId: currentUser.id,
    nama: currentUser.nama,
    nim: currentUser.nim || '-',
    email: currentUser.email,
    eventId: id,
    tanggal: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    }),
    status: 'Pending',
    kehadiran: 'Belum'
  });

  saveDB();

  localStorage.setItem(
    'ec_my_events_' + currentUser.id,
    JSON.stringify(myRegistered)
  );

  // EMAIL KONFIRMASI
  sendEventRegistrationEmail(currentUser, ev);

  showToast(
    'Berhasil mendaftar! Email konfirmasi dikirim ke inbox kamu 📧',
    'success'
  );

  renderEventsGrid('eventsGrid', eventsDB.slice(0, 3));
  renderEventsGrid('eventsPageGrid', eventsDB);
  renderMyEvents();
  updateDashStats();

  if (!document.getElementById('detailPage').classList.contains('hidden')) {
    openEventDetail(id);
  }
}

// ══════════════════════════════════════════════════════════════
// 11. FILTER & SEARCH
// ══════════════════════════════════════════════════════════════
function initFilterButtons() {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const f = this.dataset.filter;
      renderEventsGrid('eventsGrid', (f === 'all' ? eventsDB : eventsDB.filter(e => e.category === f)).slice(0,3));
    });
  });
}

function filterEvents() {
  const q   = (document.getElementById('eventSearch')?.value || '').toLowerCase();
  const cat = document.getElementById('catFilter')?.value || 'all';
  const srt = document.getElementById('sortFilter')?.value || 'date';
  let res = eventsDB.filter(ev => {
    const ms = ev.title.toLowerCase().includes(q) || ev.location.toLowerCase().includes(q);
    const mc = cat === 'all' || ev.category === cat;
    return ms && mc;
  });
  if (srt === 'name')  res.sort((a,b) => a.title.localeCompare(b.title));
  if (srt === 'quota') res.sort((a,b) => (b.quota-b.registered)-(a.quota-a.registered));
  renderEventsGrid('eventsPageGrid', res);
}

// ══════════════════════════════════════════════════════════════
// 12. COUNTER & SCROLL REVEAL
// ══════════════════════════════════════════════════════════════
function initCounters() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); obs.unobserve(e.target); } });
  }, { threshold: .5 });
  document.querySelectorAll('.stat-number').forEach(el => obs.observe(el));
}
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  let cur = 0; const step = target / (2000 / 16);
  const t = setInterval(() => {
    cur = Math.min(cur + step, target);
    el.textContent = Math.floor(cur).toLocaleString('id-ID');
    if (cur >= target) clearInterval(t);
  }, 16);
}
function initRevealOnScroll() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: .1, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.stat-card,.feature-card,.event-card,.testi-card').forEach(el => {
    el.classList.add('reveal'); obs.observe(el);
  });
}

// ══════════════════════════════════════════════════════════════
// 13. BAR CHART
// ══════════════════════════════════════════════════════════════
function buildBarChart() {
  const el = document.getElementById('barChart');
  if (!el) return;
  const data = [{l:'Jan',v:65},{l:'Feb',v:50},{l:'Mar',v:80},{l:'Apr',v:60},{l:'Mei',v:90},{l:'Jun',v:75},{l:'Jul',v:85},{l:'Ags',v:55}];
  const max  = Math.max(...data.map(d => d.v));
  el.innerHTML = data.map(d => `
    <div class="bar-item" title="${d.v} event">
      <div class="bar-fill" style="height:${(d.v/max)*100}%"></div>
      <span class="bar-label">${d.l}</span>
    </div>`).join('');
}

// ══════════════════════════════════════════════════════════════
// 14. MODAL
// ══════════════════════════════════════════════════════════════
function openModal(id)  { document.getElementById(id)?.classList.add('open'); document.body.style.overflow='hidden'; }
function closeModal(id) { document.getElementById(id)?.classList.remove('open'); document.body.style.overflow=''; clearErrors(); }
function closeModalOutside(e, id) { if (e.target === document.getElementById(id)) closeModal(id); }
function switchModal(from, to) { closeModal(from); setTimeout(() => openModal(to), 200); }

function clearErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('.form-group input,.form-group select').forEach(el => el.style.borderColor = '');
}
function showFieldError(inputId, errId, msg) {
  const inp = document.getElementById(inputId);
  const err = document.getElementById(errId);
  if (inp) inp.style.borderColor = '#ff5c7f';
  if (err) err.textContent = msg;
}
document.addEventListener('input', e => { if (e.target.matches('input,select')) e.target.style.borderColor = ''; });

// ══════════════════════════════════════════════════════════════
// 15. TOGGLE PASSWORD
// ══════════════════════════════════════════════════════════════
function togglePass(inputId, btn) {
  const inp = document.getElementById(inputId);
  if (!inp) return;
  inp.type = inp.type === 'text' ? 'password' : 'text';
  btn.querySelector('i').className = inp.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}

// ══════════════════════════════════════════════════════════════
// 16. FILL LOGIN (klik kartu hint)  ← FUNGSI YANG HILANG
// ══════════════════════════════════════════════════════════════
function fillLogin(email, password) {
  const emailEl = document.getElementById('loginEmail');
  const passEl  = document.getElementById('loginPassword');
  if (emailEl) emailEl.value = email;
  if (passEl)  passEl.value  = password;
  clearErrors();
  // Animasi feedback
  [emailEl, passEl].forEach(el => {
    if (!el) return;
    el.style.borderColor = 'var(--emerald)';
    el.style.background  = 'rgba(11,191,122,.06)';
    setTimeout(() => { el.style.borderColor=''; el.style.background=''; }, 1200);
  });
  showToast('Kredensial diisi otomatis. Klik Masuk!', 'info');
}

// ══════════════════════════════════════════════════════════════ 
// // 17. LOGIN — ROLE-BASED 
// // ══════════════════════════════════════════════════════════════
function updateUserUI(user) {
  const sets = {
    welcomeName: user.nama.split(' ')[0],
    headerName: user.nama.split(' ')[0],
    sidebarName: user.nama,
    sidebarName2: user.nama,
    adminName: user.nama,
    profileNameDisplay: user.nama,
    profileNIMDisplay: 'NIM: ' + (user.nim || '-'),
    pNama: null,
    pNIM: null,
    pFakultas: null,
    pProdi: null,
    pEmail: null,
  };

  Object.entries(sets).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (!el || val === null) return;

    if (el.tagName === 'INPUT') {
      el.value = val;
    } else {
      el.textContent = val;
    }
  });

  // Form profile
  const f = {
    pNama: user.nama,
    pNIM: user.nim || '',
    pFakultas: user.fakultas || '',
    pProdi: user.prodi || '',
    pEmail: user.email
  };

  Object.entries(f).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  });

  // Tampilkan menu Admin Panel hanya untuk admin
  const adminMenu = document.getElementById('adminMenu');

  if (adminMenu) {
    adminMenu.style.display =
      user.role === 'admin'
        ? 'flex'
        : 'none';
  }

  // Avatar
  if (user.avatar) {
    document
      .querySelectorAll('.profile-avatar,.header-user img,.sidebar-user img')
      .forEach(img => {
        img.src = user.avatar;
      });
  }

  renderMyEvents();
  updateDashStats();
}

// ══════════════════════════════════════════════════════════════
// 17b. HANDLE LOGIN — ROLE-BASED (FUNGSI YANG HILANG)
// ══════════════════════════════════════════════════════════════
function handleLogin() {
  clearErrors();
  const email    = document.getElementById('loginEmail')?.value.trim();
  const password = document.getElementById('loginPassword')?.value;
  let ok = true;

  if (!email || !isValidEmail(email)) {
    showFieldError('loginEmail', 'loginEmailErr', 'Format email tidak valid');
    ok = false;
  }
  if (!password) {
    showFieldError('loginPassword', 'loginPassErr', 'Password tidak boleh kosong');
    ok = false;
  }
  if (!ok) return;

  // Cek admin accounts
  const adminMatch = ADMIN_ACCOUNTS.find(a => a.email === email && a.password === password);
  if (adminMatch) {
    closeModal('loginModal');
    loginSuccess(adminMatch);
    return;
  }

  // Cek user biasa (localStorage & DEMO_USERS)
  const userMatch = users.find(u => u.email === email && u.password === password);
  if (userMatch) {
    closeModal('loginModal');
    loginSuccess(userMatch);
    return;
  }

  // Tidak ditemukan
  showFieldError('loginEmail',    'loginEmailErr', 'Email atau password salah');
  showFieldError('loginPassword', 'loginPassErr',  'Email atau password salah');
  showToast('Email atau password tidak valid!', 'error');
}

function loginSuccess(user) {
  currentUser  = user;
  myRegistered = JSON.parse(localStorage.getItem('ec_my_events_' + user.id) || '[]');
  localStorage.setItem('ec_current_user', JSON.stringify(user));
  updateUserUI(user);
  updateInboxBadge(user.id);
  showToast(`Selamat datang, ${user.nama.split(' ')[0]}! 👋`, 'success');
  if (user.role === 'admin') {
    showPage('adminPage');
  } else {
    showPage('dashboardPage');
  }
}

function forgotPassword() {
  const email = document.getElementById('loginEmail')?.value.trim();
  if (!email || !isValidEmail(email)) {
    showToast('Masukkan email kamu terlebih dahulu!', 'error');
    return;
  }
  const found = users.find(u => u.email === email) || ADMIN_ACCOUNTS.find(a => a.email === email);
  if (!found) {
    showToast('Email tidak terdaftar di sistem!', 'error');
    return;
  }
  showToast(`Link reset password dikirim ke ${email} 📧`, 'success');
}

// ══════════════════════════════════════════════════════════════
// 17c. UPDATE DASH STATS (FUNGSI YANG HILANG)
// ══════════════════════════════════════════════════════════════
function updateDashStats() {
  if (!currentUser) return;
  const myEvs   = eventsDB.filter(ev => myRegistered.includes(ev.id));
  const certCount = myEvs.filter(ev => {
    const p = ev.participants?.find(p => p.userId === currentUser.id);
    return p && p.status === 'Verified' && p.kehadiran === 'Hadir';
  }).length;

  const elMap = {
    dashStatEvents:   myEvs.length,
    dashStatCerts:    certCount,
    dashStatPending:  myEvs.filter(ev => {
      const p = ev.participants?.find(p => p.userId === currentUser.id);
      return p && p.status === 'Pending';
    }).length,
  };
  Object.entries(elMap).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  });
}

// ══════════════════════════════════════════════════════════════
// 18. REGISTER
// ══════════════════════════════════════════════════════════════
function handleRegister() {
  clearErrors();
  const nama     = document.getElementById('regNama').value.trim();
  const nim      = document.getElementById('regNIM').value.trim();
  const fakultas = document.getElementById('regFakultas').value;
  const prodi    = document.getElementById('regProdi').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const pass     = document.getElementById('regPassword').value;
  const confirm  = document.getElementById('regConfirm').value;
  const agree    = document.getElementById('agreeTerms').checked;
  let ok = true;

  if (!nama||nama.length<3)     { showFieldError('regNama','regNamaErr','Nama minimal 3 karakter'); ok=false; }
  if (!nim||nim.length<8)       { showFieldError('regNIM','regNIMErr','NIM minimal 8 digit'); ok=false; }
  if (!fakultas)                { showFieldError('regFakultas','regFakultasErr','Pilih fakultas'); ok=false; }
  if (!prodi)                   { showFieldError('regProdi','regProdiErr','Program studi wajib diisi'); ok=false; }
  if (!email||!isValidEmail(email)) { showFieldError('regEmail','regEmailErr','Format email tidak valid'); ok=false; }
  else if (users.find(u=>u.email===email) || ADMIN_ACCOUNTS.find(a=>a.email===email)) {
    showFieldError('regEmail','regEmailErr','Email sudah terdaftar'); ok=false;
  }
  if (!pass||pass.length<8)     { showFieldError('regPassword','regPassErr','Password minimal 8 karakter'); ok=false; }
  if (pass!==confirm)           { showFieldError('regConfirm','regConfirmErr','Konfirmasi password tidak cocok'); ok=false; }
  if (!agree)                   { showToast('Setujui syarat & ketentuan terlebih dahulu!','error'); ok=false; }
  if (!ok) return;

  const newUser = {
    id: 'usr_' + Date.now(), role:'mahasiswa',
    nama, nim, email, password:pass, fakultas, prodi,
    avatar: 'https://i.pravatar.cc/100?img=' + Math.floor(Math.random()*70+1),
  };
  users.push(newUser);
  saveDB();
  closeModal('registerModal');
  // Kirim email notifikasi selamat datang
  sendWelcomeEmail(newUser);
  showToast(`Akun berhasil dibuat! Cek inbox email kamu! 🎉`, 'success');
  setTimeout(() => {
    loginSuccess(newUser);
    // Tampilkan inbox otomatis setelah 2 detik
    setTimeout(() => openInbox(), 2000);
  }, 800);
}

// ══════════════════════════════════════════════════════════════
// 19. LOGOUT
// ══════════════════════════════════════════════════════════════
function logout() {
  currentUser  = null;
  myRegistered = [];
  localStorage.removeItem('ec_current_user');
  pageHistory  = [];
  showToast('Kamu telah berhasil logout. Sampai jumpa! 👋','info');
  showPage('landingPage');
  window.scrollTo(0, 0);
}

// ══════════════════════════════════════════════════════════════
// 20. PROFILE
// ══════════════════════════════════════════════════════════════
function toggleEditProfile() {
  const inputs   = document.querySelectorAll('#profileForm input:not([type="file"])');
  const actions  = document.getElementById('profileFormActions');
  const passGrp  = document.getElementById('passwordGroup');
  const btn      = document.getElementById('editProfileBtn');
  const isDisabled = document.getElementById('pNama')?.disabled;
  inputs.forEach(inp => { if (inp.id !== 'pNIM') inp.disabled = !isDisabled; });
  if (actions) actions.style.display = isDisabled ? 'flex' : 'none';
  if (passGrp) passGrp.style.display = isDisabled ? 'block' : 'none';
  if (btn)     btn.innerHTML = isDisabled ? '<i class="fas fa-times"></i> Batal' : '<i class="fas fa-edit"></i> Edit';
}
function cancelEditProfile() { if (currentUser) updateUserUI(currentUser); toggleEditProfile(); }
function saveProfile() {
  if (!currentUser) return;
  const nama  = document.getElementById('pNama')?.value.trim();
  const fak   = document.getElementById('pFakultas')?.value.trim();
  const prodi = document.getElementById('pProdi')?.value.trim();
  const email = document.getElementById('pEmail')?.value.trim();
  const newPw = document.getElementById('pPassword')?.value;
  if (!nama)               { showToast('Nama tidak boleh kosong!','error'); return; }
  if (!isValidEmail(email)){ showToast('Format email tidak valid!','error');  return; }
  currentUser = { ...currentUser, nama, fakultas:fak, prodi, email };
  if (newPw && newPw.length >= 8) currentUser.password = newPw;
  localStorage.setItem('ec_current_user', JSON.stringify(currentUser));
  const idx = users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) { users[idx] = currentUser; saveDB(); }
  updateUserUI(currentUser);
  toggleEditProfile();
  showToast('Profil berhasil diperbarui! ✅','success');
}
function changeAvatar(e) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    const url = ev.target.result;
    document.querySelectorAll('.profile-avatar,.header-user img,.sidebar-user img').forEach(img => img.src=url);
    if (currentUser) { currentUser.avatar = url; localStorage.setItem('ec_current_user',JSON.stringify(currentUser)); }
    showToast('Foto profil berhasil diperbarui!','success');
  };
  reader.readAsDataURL(file);
}

// ══════════════════════════════════════════════════════════════
// 21. MY EVENTS
// ══════════════════════════════════════════════════════════════
function renderMyEvents() {
  const tbody = document.getElementById('myEventsTableBody');
  if (!tbody) return;
  const myEvs = eventsDB.filter(ev => myRegistered.includes(ev.id));
  if (!myEvs.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--text-300)">
      Belum ada event yang diikuti.
      <a href="#" onclick="navigateTo('eventsPage','Events','Dashboard')" style="color:var(--indigo);font-weight:600;margin-left:.4rem">Cari Event →</a></td></tr>`;
    return;
  }
  tbody.innerHTML = myEvs.map(ev => {
    const part = ev.participants?.find(p => p.userId === currentUser?.id);
    return `<tr>
      <td style="font-weight:700;color:var(--text-900)">${ev.title}</td>
      <td><span class="cat-tag ${ev.category}">${ev.category}</span></td>
      <td>${ev.date}</td>
      <td><span class="badge-status confirmed">Terdaftar</span></td>
      <td><span class="badge-status ${part?.status==='Verified'?'confirmed':'pending'}">${part?.status||'Pending'}</span></td>
      <td><span class="badge-status ${part?.kehadiran==='Hadir'?'confirmed':'pending'}">${part?.kehadiran||'Belum'}</span></td>
    </tr>`;
  }).join('');
}

// ══════════════════════════════════════════════════════════════
// 21b. SERTIFIKAT DIGITAL
// Sertifikat tersedia jika peserta sudah Verified & Hadir
// ══════════════════════════════════════════════════════════════
function renderCertGrid() {
  const container = document.getElementById('certGridDash') || document.getElementById('certGrid');
  if (!container) return;

  if (!currentUser) {
    container.innerHTML = `<p style="color:var(--text-300);text-align:center;padding:2rem">Silakan login untuk melihat sertifikat.</p>`;
    return;
  }

  // Cari semua event yang sudah didaftar user ini
  const eligible = eventsDB.filter(ev => {
    if (!myRegistered.includes(ev.id)) return false;
    const part = ev.participants?.find(p => p.userId === currentUser.id);
    return part && part.status === 'Verified' && part.kehadiran === 'Hadir';
  });

  if (!eligible.length) {
    container.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:3rem 1rem;color:var(--text-300)">
        <i class="fas fa-certificate" style="font-size:3rem;margin-bottom:1rem;display:block;opacity:.25"></i>
        <p style="font-size:.95rem">Belum ada sertifikat tersedia.</p>
        <p style="font-size:.82rem;margin-top:.5rem">Sertifikat akan muncul setelah kehadiranmu dikonfirmasi oleh panitia.</p>
      </div>`;
    return;
  }

  container.innerHTML = eligible.map(ev => {
    const part    = ev.participants.find(p => p.userId === currentUser.id);
    const certId  = 'EVT-' + ev.id + '-' + (currentUser.nim || '000').slice(-3);
    const catColor = {
      seminar:'#5b50f0', workshop:'#f59e0b', kompetisi:'#ff5c7f',
      webinar:'#0bbf7a', default:'#5b50f0'
    };
    const color = catColor[ev.category] || catColor.default;
    return `
      <div class="cert-card" style="background:var(--bg1);border:1.5px solid var(--border);border-radius:16px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.07);transition:.2s">
        <div style="background:linear-gradient(135deg,${color},${color}cc);padding:1.2rem 1.5rem;display:flex;align-items:center;gap:.8rem">
          <i class="fas fa-certificate" style="color:#fff;font-size:1.6rem;opacity:.9"></i>
          <div>
            <div style="color:#fff;font-weight:700;font-size:.82rem;opacity:.8;text-transform:uppercase;letter-spacing:.05em">${ev.category}</div>
            <div style="color:#fff;font-size:.72rem;opacity:.7">${certId}</div>
          </div>
        </div>
        <div style="padding:1.2rem 1.5rem">
          <div style="font-weight:700;color:var(--text-900);font-size:.95rem;margin-bottom:.3rem;line-height:1.3">${ev.title}</div>
          <div style="font-size:.78rem;color:var(--text-300);margin-bottom:.1rem"><i class="fas fa-calendar-alt" style="margin-right:.3rem;color:${color}"></i>${ev.date}</div>
          <div style="font-size:.78rem;color:var(--text-300);margin-bottom:.8rem"><i class="fas fa-building" style="margin-right:.3rem;color:${color}"></i>${ev.organizer || 'Eventify Campus'}</div>
          <div style="display:flex;gap:.6rem">
            <button onclick="viewCertificate(${ev.id})"
              style="flex:1;background:${color};color:#fff;border:none;padding:.55rem .8rem;border-radius:8px;font-size:.8rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4rem">
              <i class="fas fa-eye"></i> Lihat
            </button>
            <button onclick="downloadCertificate(${ev.id})"
              style="flex:1;background:transparent;color:${color};border:1.5px solid ${color};padding:.55rem .8rem;border-radius:8px;font-size:.8rem;font-weight:600;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:.4rem">
              <i class="fas fa-download"></i> Unduh
            </button>
          </div>
        </div>
      </div>`;
  }).join('');
}

function viewCertificate(eventId) {
  const ev   = eventsDB.find(e => e.id === eventId);
  if (!ev || !currentUser) return;
  const certId   = 'EVT-' + ev.id + '-' + new Date().getFullYear() + '-' + (currentUser.nim || '000').slice(-3);
  const catColor = { seminar:'#5b50f0', workshop:'#f59e0b', kompetisi:'#ff5c7f', webinar:'#0bbf7a' };
  const color    = catColor[ev.category] || '#5b50f0';
  const speaker  = ev.speakers?.[0]?.name || 'Dr. Budi Santoso';
  const speakerRole = ev.speakers?.[0]?.role || 'Event Manager';

  const modal = document.createElement('div');
  modal.className = 'modal-overlay open';
  modal.style.cssText = 'z-index:9999;overflow-y:auto;padding:2rem 1rem';
  modal.innerHTML = `
    <div style="background:var(--bg1);border-radius:16px;max-width:600px;margin:auto;overflow:hidden;box-shadow:0 20px 60px rgba(0,0,0,.25)">
      <div style="background:linear-gradient(135deg,${color},${color}aa);padding:1.2rem 1.5rem;display:flex;justify-content:space-between;align-items:center">
        <span style="color:#fff;font-weight:700;font-size:1rem">${ev.title}</span>
        <button onclick="this.closest('.modal-overlay').remove();document.body.style.overflow=''"
          style="background:rgba(255,255,255,.2);border:none;color:#fff;width:30px;height:30px;border-radius:50%;cursor:pointer;font-size:1rem">✕</button>
      </div>
      <div id="certPreview" style="background:#fff;padding:2rem 2.5rem;position:relative;overflow:hidden">
        <!-- Watermark -->
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%) rotate(-30deg);font-size:5rem;color:${color};opacity:.04;font-weight:900;pointer-events:none;white-space:nowrap">EVENTIFY</div>
        <!-- Header -->
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem;padding-bottom:1rem;border-bottom:2px solid ${color}">
          <div style="display:flex;align-items:center;gap:.7rem">
            <div style="background:${color};width:36px;height:36px;border-radius:8px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.1rem">📅</div>
            <div>
              <div style="font-weight:800;color:${color};font-size:.8rem;letter-spacing:.08em">EVENTIFY CAMPUS</div>
              <div style="font-size:.65rem;color:#888">EVENT MANAGEMENT PLATFORM</div>
            </div>
          </div>
          <div style="font-size:.68rem;color:#aaa;font-weight:700">${certId}</div>
        </div>
        <!-- Body -->
        <div style="text-align:center;padding:.5rem 0">
          <div style="font-size:.8rem;color:#888;margin-bottom:.4rem">Sertifikat ini diberikan kepada</div>
          <div style="font-size:2.2rem;font-weight:900;color:${color};margin-bottom:.25rem;font-style:italic">${currentUser.nama}</div>
          <div style="font-size:.75rem;color:#aaa;margin-bottom:1.2rem">NIM · ${currentUser.nim || '-'}</div>
          <div style="font-size:.82rem;color:#555;margin-bottom:.5rem">atas partisipasinya dalam</div>
          <div style="font-size:1.15rem;font-weight:800;color:#1e1b4b;margin-bottom:.6rem">${ev.title}</div>
          <span style="background:${color};color:#fff;padding:.25rem .9rem;border-radius:100px;font-size:.72rem;font-weight:700;text-transform:capitalize">${ev.category}</span>
        </div>
        <!-- Footer -->
        <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:2rem;padding-top:1rem;border-top:1px solid #eee">
          <div>
            <div style="width:80px;border-top:2px solid #333;margin-bottom:.3rem"></div>
            <div style="font-size:.72rem;font-weight:700;color:#333">${speaker}</div>
            <div style="font-size:.65rem;color:#888">${speakerRole}</div>
          </div>
          <div style="text-align:center">
            <div style="width:50px;height:50px;border-radius:50%;background:${color}22;border:2px solid ${color}55;display:flex;align-items:center;justify-content:center;margin:0 auto .3rem;font-size:1.2rem">🎓</div>
            <div style="font-size:.6rem;color:#aaa">CAP DIGITAL</div>
          </div>
          <div style="text-align:right">
            <div style="font-size:.72rem;color:#888">Tanggal: ${ev.date}</div>
            <div style="font-size:.72rem;color:#888">Kategori: ${ev.category.charAt(0).toUpperCase()+ev.category.slice(1)}</div>
            <div style="font-size:.7rem;color:${color};font-weight:700">${certId}</div>
          </div>
        </div>
      </div>
      <!-- Buttons -->
      <div style="display:flex;gap:.75rem;padding:1rem 1.5rem;border-top:1px solid var(--border);background:var(--bg2)">
        <button onclick="shareCertificate('${ev.title}')"
          style="flex:1;background:transparent;border:1.5px solid var(--border);color:var(--text-700);padding:.6rem;border-radius:8px;cursor:pointer;font-size:.85rem;font-weight:600;display:flex;align-items:center;justify-content:center;gap:.4rem">
          <i class="fas fa-share-alt"></i> Bagikan
        </button>
        <button onclick="downloadCertificate(${ev.id})"
          style="flex:1;background:${color};border:none;color:#fff;padding:.6rem;border-radius:8px;cursor:pointer;font-size:.85rem;font-weight:600;display:flex;align-items:center;justify-content:center;gap:.4rem">
          <i class="fas fa-download"></i> Unduh Sertifikat
        </button>
      </div>
    </div>`;
  modal.addEventListener('click', e => { if (e.target === modal) { modal.remove(); document.body.style.overflow = ''; } });
  document.body.appendChild(modal);
  document.body.style.overflow = 'hidden';
}

function downloadCertificate(eventId) {
  const ev = eventsDB.find(e => e.id === eventId);
  if (!ev) return;
  showToast(`Mengunduh sertifikat "${ev.title}"… 📜`, 'success');
  // Simulasi download (tidak perlu backend nyata untuk demo)
  setTimeout(() => showToast('Sertifikat berhasil diunduh!', 'success'), 1500);
}

function shareCertificate(title) {
  if (navigator.share) {
    navigator.share({ title: 'Sertifikat Eventify Campus', text: `Saya mendapatkan sertifikat untuk: ${title}`, url: location.href });
  } else {
    navigator.clipboard?.writeText(`Saya mendapatkan sertifikat untuk: ${title} — Eventify Campus`);
    showToast('Link disalin ke clipboard! 📋', 'info');
  }
}

// ══════════════════════════════════════════════════════════════
// 22. ADMIN — RENDER ALL
// ══════════════════════════════════════════════════════════════
function renderAdminAll() {
  updateAdminStats();
  renderAdminOverview();
  renderAdminEventsTable();
  populateParticipantFilter();
  renderAdminParticipantsTable();
  renderAdminUsersTable();
  buildBarChart();
}

// ── STATS ──────────────────────────────────────────────────────
function updateAdminStats() {
  const totalPeserta = eventsDB.reduce((s,e) => s + (e.participants?.length||0), 0);
  const totalAbsensi = eventsDB.reduce((s,e) => s + (e.participants?.filter(p=>p.kehadiran==='Hadir').length||0), 0);
  const map = {
    adminStatEvents:  eventsDB.length,
    adminStatPeserta: totalPeserta,
    adminStatOrg:     68,
    adminStatAbsensi: totalAbsensi,
  };
  Object.entries(map).forEach(([id,val]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val.toLocaleString('id-ID');
  });
}

// ── OVERVIEW TAB ──────────────────────────────────────────────
function renderAdminOverview() {
  updateAdminStats();
  buildBarChart();
  const tbody = document.getElementById('adminOverviewBody');
  if (!tbody) return;
  const slice = [...eventsDB].slice(0, 5); // tampilkan 5 terbaru
  tbody.innerHTML = slice.map(ev => {
    const peserta = ev.participants?.length || 0;
    const statusClass = ev.status === 'Buka' ? 'confirmed' : 'pending';
    return `<tr>
      <td style="font-weight:700;color:var(--text-900);max-width:200px">${ev.title}</td>
      <td><span class="cat-tag ${ev.category}">${ev.category}</span></td>
      <td>${ev.date}</td>
      <td>
        <div style="display:flex;align-items:center;gap:.5rem">
          <div style="flex:1;height:6px;background:var(--bg2);border-radius:6px;overflow:hidden;min-width:60px">
            <div style="height:100%;width:${Math.round((peserta/ev.quota)*100)}%;background:linear-gradient(90deg,#5b50f0,#8b5cf6);border-radius:6px"></div>
          </div>
          <span style="font-size:.8rem;color:var(--text-500)">${peserta}/${ev.quota}</span>
        </div>
      </td>
      <td><span class="badge-status ${statusClass}">${ev.status}</span></td>
    </tr>`;
  }).join('');
  if (!slice.length) tbody.innerHTML = `<tr><td colspan="5" style="text-align:center;padding:1.5rem;color:var(--text-300)">Belum ada event.</td></tr>`;
}

// ── EVENTS TABLE ───────────────────────────────────────────────
function renderAdminEventsTable(list) {
  const tbody = document.getElementById('adminEventsBody');
  if (!tbody) return;
  const data = list || eventsDB;
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:1.5rem;color:var(--text-300)">Belum ada event.</td></tr>`;
    return;
  }
  tbody.innerHTML = data.map(ev => {
    const peserta = ev.participants?.length || 0;
    const statusClass = ev.status === 'Buka' ? 'confirmed' : 'pending';
    return `<tr>
      <td style="font-weight:700;color:var(--text-900)">${ev.title}</td>
      <td><span class="cat-tag ${ev.category}">${ev.category}</span></td>
      <td>${ev.date}</td>
      <td>${peserta}</td>
      <td>${ev.quota}</td>
      <td><span class="badge-status ${statusClass}">${ev.status}</span></td>
      <td style="display:flex;gap:4px;flex-wrap:wrap">
        <button class="btn-sm-outline" onclick="openEditEventModal(${ev.id})" title="Edit Event">
          <i class="fas fa-edit"></i> Edit
        </button>
        <button class="btn-sm-outline" onclick="viewEventParticipants(${ev.id})" title="Lihat Peserta" style="border-color:var(--cyan);color:var(--cyan)">
          <i class="fas fa-users"></i> Peserta
        </button>
        <button class="btn-sm-outline danger" onclick="deleteEvent(${ev.id})" title="Hapus Event">
          <i class="fas fa-trash"></i>
        </button>
      </td>
    </tr>`;
  }).join('');
}

// ── PARTICIPANTS TABLE ─────────────────────────────────────────
function populateParticipantFilter() {
  const sel = document.getElementById('adminParticipantFilter');
  if (!sel) return;
  const current = sel.value;
  sel.innerHTML = '<option value="all">Semua Event</option>';
  eventsDB.forEach(ev => {
    const opt = document.createElement('option');
    opt.value = ev.id;
    opt.textContent = `${ev.title} (${ev.participants?.length||0} peserta)`;
    if (String(ev.id) === String(current)) opt.selected = true;
    sel.appendChild(opt);
  });
}

function renderAdminParticipantsTable(filterEventId) {
  const tbody = document.getElementById('adminParticipantsBody');
  if (!tbody) return;
  let rows = [];
  eventsDB.forEach(ev => {
    if (filterEventId && ev.id !== parseInt(filterEventId)) return;
    (ev.participants || []).forEach(p => rows.push({ ...p, eventTitle: ev.title, eventId: ev.id }));
  });

  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:1.5rem;color:var(--text-300)">
      Belum ada peserta ${filterEventId ? 'untuk event ini' : ''}.
    </td></tr>`;
    return;
  }
  tbody.innerHTML = rows.map(p => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:.55rem">
          <div style="width:32px;height:32px;border-radius:50%;background:var(--grad-primary);display:flex;align-items:center;justify-content:center;color:#fff;font-size:.8rem;font-weight:700;flex-shrink:0">
            ${p.nama.charAt(0).toUpperCase()}
          </div>
          <div>
            <div style="font-weight:700;color:var(--text-900);font-size:.88rem">${p.nama}</div>
            <div style="font-size:.75rem;color:var(--text-300)">${p.email||''}</div>
          </div>
        </div>
      </td>
      <td style="font-family:monospace;font-size:.82rem">${p.nim||'-'}</td>
      <td style="font-size:.82rem;color:var(--text-500)">${p.eventTitle}</td>
      <td style="font-size:.82rem">${p.tanggal}</td>
      <td>
        <select class="admin-select-sm" onchange="updateParticipantStatus(${p.eventId},'${p.userId}','status',this.value)">
          <option ${p.status==='Pending'  ?'selected':''} value="Pending">Pending</option>
          <option ${p.status==='Verified' ?'selected':''} value="Verified">Verified</option>
          <option ${p.status==='Rejected' ?'selected':''} value="Rejected">Rejected</option>
        </select>
      </td>
      <td>
        <select class="admin-select-sm" onchange="updateParticipantStatus(${p.eventId},'${p.userId}','kehadiran',this.value)">
          <option ${p.kehadiran==='Belum'       ?'selected':''} value="Belum">Belum</option>
          <option ${p.kehadiran==='Hadir'        ?'selected':''} value="Hadir">Hadir</option>
          <option ${p.kehadiran==='Tidak Hadir'  ?'selected':''} value="Tidak Hadir">Tidak Hadir</option>
        </select>
      </td>
    </tr>`).join('');
}

function updateParticipantStatus(eventId, userId, field, val) {
  const ev = eventsDB.find(e => e.id === eventId);
  if (!ev?.participants) return;
  const p = ev.participants.find(p => p.userId === userId);
  if (p) {
    p[field] = val;
    saveDB();
    updateAdminStats();
    showToast('Status peserta diperbarui!', 'success');
  }
}

function viewEventParticipants(eventId) {
  switchAdminTab('tabParticipants', null);
  const sel = document.getElementById('adminParticipantFilter');
  if (sel) { sel.value = eventId; }
  renderAdminParticipantsTable(eventId);
  // Highlight filter
  setTimeout(() => sel?.focus(), 200);
}

function adminFilterParticipants() {
  const val = document.getElementById('adminParticipantFilter')?.value;
  renderAdminParticipantsTable(val && val !== 'all' ? parseInt(val) : null);
}

// ── USERS TABLE ───────────────────────────────────────────────
function renderAdminUsersTable() {
  const tbody = document.getElementById('adminUsersBody');
  if (!tbody) return;
  const all = [...ADMIN_ACCOUNTS, ...users];
  tbody.innerHTML = all.map(u => `
    <tr>
      <td>
        <div style="display:flex;align-items:center;gap:.6rem">
          <img src="${u.avatar||'https://i.pravatar.cc/36?img=1'}"
               style="width:34px;height:34px;border-radius:50%;border:2px solid var(--border)"
               onerror="this.src='https://i.pravatar.cc/36?img=1'"/>
          <span style="font-weight:700;color:var(--text-900)">${u.nama}</span>
        </div>
      </td>
      <td style="font-size:.82rem;color:var(--text-500)">${u.email}</td>
      <td style="font-size:.82rem">${u.nim || u.jabatan || '-'}</td>
      <td>
        <span class="badge-status ${u.role==='admin' ? 'pending' : 'confirmed'}"
              style="${u.role==='admin' ? 'background:rgba(91,80,240,.12);color:var(--indigo);border-color:rgba(91,80,240,.25)' : ''}">
          ${u.role==='admin' ? '<i class="fas fa-shield-alt" style="margin-right:.25rem"></i>Admin' : '<i class="fas fa-user-graduate" style="margin-right:.25rem"></i>Mahasiswa'}
        </span>
      </td>
      <td>
        ${u.role !== 'admin'
          ? `<button class="btn-sm-outline danger" onclick="deleteUser('${u.id}')"><i class="fas fa-trash"></i> Hapus</button>`
          : `<span style="font-size:.75rem;color:var(--text-300);font-style:italic">Protected</span>`}
      </td>
    </tr>`).join('');
}

function deleteUser(id) {
  const u = users.find(u => u.id === id);
  if (!u) return;
  if (!confirm(`Hapus pengguna "${u.nama}"?\nSemua data pendaftaran event-nya juga akan dihapus.`)) return;
  // Hapus dari participants semua event
  eventsDB.forEach(ev => {
    if (ev.participants) ev.participants = ev.participants.filter(p => p.userId !== id);
  });
  users = users.filter(u => u.id !== id);
  saveDB();
  renderAdminAll();
  showToast(`Pengguna "${u.nama}" berhasil dihapus.`, 'success');
}

// ── DELETE EVENT ──────────────────────────────────────────────
function deleteEvent(id) {
  const ev = eventsDB.find(e => e.id === id);
  if (!ev) return;
  if (!confirm(`Hapus event "${ev.title}"?\nSemua data peserta event ini juga akan dihapus.`)) return;
  // Hapus dari myRegistered semua user
  eventsDB = eventsDB.filter(e => e.id !== id);
  saveDB();
  renderAdminAll();
  renderEventsGrid('eventsGrid',     eventsDB.slice(0,3));
  renderEventsGrid('eventsPageGrid', eventsDB);
  showToast(`Event "${ev.title}" berhasil dihapus.`, 'success');
}

// ── TAMBAH / EDIT EVENT MODAL ─────────────────────────────────
function openAddEventModal() {
  clearEventForm();
  document.getElementById('eventModalTitle').textContent = 'Tambah Event Baru';
  const btn = document.getElementById('eventModalBtn');
  btn.innerHTML  = '<i class="fas fa-plus-circle"></i> Simpan Event';
  btn.onclick    = saveNewEvent;
  openModal('eventFormModal');
}

function openEditEventModal(id) {
  const ev = eventsDB.find(e => e.id === id);
  if (!ev) return;
  document.getElementById('eventModalTitle').textContent = `Edit Event`;
  const btn = document.getElementById('eventModalBtn');
  btn.innerHTML  = '<i class="fas fa-save"></i> Simpan Perubahan';
  btn.onclick    = () => saveEditEvent(id);

  document.getElementById('efTitle').value    = ev.title;
  document.getElementById('efCategory').value = ev.category;
  document.getElementById('efDate').value     = ev.dateRaw || '';
  document.getElementById('efLocation').value = ev.location;
  document.getElementById('efQuota').value    = ev.quota;
  document.getElementById('efPrice').value    = ev.price;
  document.getElementById('efStatus').value   = ev.status;
  document.getElementById('efDesc').value     = ev.desc;
  document.getElementById('efImg').value      = ev.img;
  openModal('eventFormModal');
}

function clearEventForm() {
  ['efTitle','efDate','efLocation','efQuota','efPrice','efDesc','efImg'].forEach(id => {
    const el = document.getElementById(id); if (el) el.value = '';
  });
  const cat = document.getElementById('efCategory'); if (cat) cat.value = 'seminar';
  const sts = document.getElementById('efStatus');   if (sts) sts.value = 'Buka';
}

function validateEventForm() {
  const title    = document.getElementById('efTitle')?.value.trim();
  const category = document.getElementById('efCategory')?.value;
  const date     = document.getElementById('efDate')?.value;
  const location = document.getElementById('efLocation')?.value.trim();
  const quota    = parseInt(document.getElementById('efQuota')?.value);
  if (!title)        { showToast('Nama event wajib diisi!','error'); return null; }
  if (!category)     { showToast('Pilih kategori event!','error');   return null; }
  if (!date)         { showToast('Tanggal event wajib diisi!','error'); return null; }
  if (!location)     { showToast('Lokasi event wajib diisi!','error'); return null; }
  if (!quota||quota<1){ showToast('Kuota minimal 1 orang!','error'); return null; }
  const d = new Date(date);
  const formatted = d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
  return {
    title, category, dateRaw:date, date:formatted, location, quota,
    price:  document.getElementById('efPrice')?.value.trim() || 'Gratis',
    status: document.getElementById('efStatus')?.value || 'Buka',
    desc:   document.getElementById('efDesc')?.value.trim() || 'Deskripsi event akan segera diperbarui.',
    img:    document.getElementById('efImg')?.value.trim()  || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80',
  };
}

function saveNewEvent() {
  const data = validateEventForm();
  if (!data) return;
  const newEv = {
    ...data, id: nextEventId(), registered: 0, participants: [],
    schedule: [{time:'08.00',title:'Pembukaan',speaker:'Panitia'},{time:'09.00',title:'Acara Utama',speaker:'Pembicara'},{time:'12.00',title:'Penutupan',speaker:'Panitia'}],
    speakers: [{name:'Pembicara TBA',role:'Akan diumumkan',img:'https://i.pravatar.cc/80?img=1'}],
  };
  eventsDB.push(newEv);
  saveDB();
  closeModal('eventFormModal');
  renderAdminAll();
  renderEventsGrid('eventsGrid',     eventsDB.slice(0,3));
  renderEventsGrid('eventsPageGrid', eventsDB);
  showToast(`Event "${data.title}" berhasil ditambahkan! 🎉`, 'success');
}

function saveEditEvent(id) {
  const data = validateEventForm();
  if (!data) return;
  const idx = eventsDB.findIndex(e => e.id === id);
  if (idx === -1) return;
  eventsDB[idx] = { ...eventsDB[idx], ...data };
  saveDB();
  closeModal('eventFormModal');
  renderAdminAll();
  renderEventsGrid('eventsGrid',     eventsDB.slice(0,3));
  renderEventsGrid('eventsPageGrid', eventsDB);
  showToast(`Event berhasil diperbarui! ✅`, 'success');
}

// ── SEARCH & FILTER ADMIN ─────────────────────────────────────
function adminSearchEvents() {
  const q = (document.getElementById('adminEventSearch')?.value || '').toLowerCase();
  const filtered = q ? eventsDB.filter(ev => ev.title.toLowerCase().includes(q) || ev.category.toLowerCase().includes(q)) : eventsDB;
  renderAdminEventsTable(filtered);
}

function adminFilterByCategory(val) {
  const filtered = val === 'all' ? eventsDB : eventsDB.filter(ev => ev.category === val);
  renderAdminEventsTable(filtered);
}

// ══════════════════════════════════════════════════════════════
// 23. NOTIFIKASI
// ══════════════════════════════════════════════════════════════
document.getElementById('notifBtn')?.addEventListener('click', e => {
  e.stopPropagation();
  document.getElementById('notifDropdown')?.classList.toggle('hidden');
});
document.addEventListener('click', e => {
  if (!e.target.closest('#notifBtn') && !e.target.closest('#notifDropdown'))
    document.getElementById('notifDropdown')?.classList.add('hidden');
});

// ══════════════════════════════════════════════════════════════
// 24. TOAST
// ══════════════════════════════════════════════════════════════
let _toastTimer;
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  const m = document.getElementById('toastMsg');
  const i = t?.querySelector('.toast-icon');
  if (!t) return;
  const icons = { success:'fa-check-circle', error:'fa-times-circle', info:'fa-info-circle' };
  if (i) i.className = `fas ${icons[type]||'fa-info-circle'} toast-icon`;
  if (m) m.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => { t.className = `toast ${type}`; }, 3500);
}

// ══════════════════════════════════════════════════════════════
// 25. NEWSLETTER & DARK MODE
// ══════════════════════════════════════════════════════════════
document.querySelector('.newsletter-form button')?.addEventListener('click', () => {
  const inp = document.querySelector('.newsletter-form input');
  if (!inp?.value) { showToast('Masukkan email terlebih dahulu!','error'); return; }
  if (!isValidEmail(inp.value)) { showToast('Format email tidak valid!','error'); return; }
  showToast(`${inp.value} berhasil berlangganan! 📧`, 'success');
  inp.value = '';
});

document.getElementById('darkToggle')?.addEventListener('click', () => {
  const icon   = document.querySelector('#darkToggle i');
  const isDark = document.body.style.filter.includes('invert');
  document.body.style.filter = isDark ? '' : 'invert(0.92) hue-rotate(180deg)';
  if (icon) icon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
  showToast(isDark ? 'Mode terang aktif ☀️' : 'Mode gelap aktif 🌙','info');
});

// ══════════════════════════════════════════════════════════════
// 26. KEYBOARD SHORTCUTS
// ══════════════════════════════════════════════════════════════
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal-overlay.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
    document.getElementById('notifDropdown')?.classList.add('hidden');
  }
});
document.getElementById('loginEmail')?.addEventListener('keydown',    e => { if (e.key==='Enter') handleLogin(); });
document.getElementById('loginPassword')?.addEventListener('keydown', e => { if (e.key==='Enter') handleLogin(); });

// ══════════════════════════════════════════════════════════════
// 27. UTILS
// ══════════════════════════════════════════════════════════════
function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

// ══════════════════════════════════════════════════════════════
// 28. SISTEM EMAIL NOTIFIKASI SIMULASI
// Menampilkan simulasi inbox email nyata di browser
// ══════════════════════════════════════════════════════════════

// Inbox storage per user
function getInbox(userId) {
  return JSON.parse(localStorage.getItem('ec_inbox_' + userId) || '[]');
}
function saveInbox(userId, inbox) {
  localStorage.setItem('ec_inbox_' + userId, JSON.stringify(inbox));
}
function addEmail(userId, emailObj) {
  const inbox = getInbox(userId);
  inbox.unshift({ ...emailObj, id: Date.now(), time: new Date().toISOString(), read: false });
  saveInbox(userId, inbox);
  updateInboxBadge(userId);
}

// Hitung unread dan tampilkan badge di tombol inbox
function updateInboxBadge(userId) {
  const count = getInbox(userId || '').filter(e => !e.read).length;
  const badge = document.getElementById('inboxBadge');
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
}

// ── KIRIM EMAIL SELAMAT DATANG (setelah register) ────────────
function sendWelcomeEmail(user) {
  addEmail(user.id, {
    from:    'no-reply@eventify.ac.id',
    fromName:'Eventify Campus',
    subject: `Selamat Datang di Eventify Campus, ${user.nama.split(' ')[0]}! 🎉`,
    type:    'welcome',
    data:    { user },
  });
}

// ── KIRIM EMAIL KONFIRMASI PENDAFTARAN EVENT ─────────────────
function sendEventRegistrationEmail(user, event) {
  addEmail(user.id, {
    from:    'events@eventify.ac.id',
    fromName:'Eventify Campus Events',
    subject: `Pendaftaran Berhasil: ${event.title}`,
    type:    'event_register',
    data:    { user, event },
  });
}

// ── RENDER ISI EMAIL ─────────────────────────────────────────
function renderEmailBody(email) {
  if (email.type === 'welcome') {
    const u = email.data.user;
    return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:linear-gradient(135deg,#5b50f0,#8b5cf6);padding:40px 32px;text-align:center;border-radius:12px 12px 0 0">
        <div style="display:inline-flex;align-items:center;gap:10px;margin-bottom:16px">
          <div style="background:rgba(255,255,255,0.2);width:44px;height:44px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:22px">📅</div>
          <span style="color:#fff;font-size:22px;font-weight:800;letter-spacing:-0.5px">Eventify<span style="color:#ffd6e0">Campus</span></span>
        </div>
        <h1 style="color:#fff;font-size:26px;font-weight:800;margin:0">Selamat Datang! 🎉</h1>
        <p style="color:rgba(255,255,255,0.85);margin:8px 0 0;font-size:15px">Akun kamu berhasil dibuat</p>
      </div>
      <div style="background:#fff;padding:32px;border:1px solid #e5e7f8;border-top:none">
        <p style="font-size:16px;color:#1e1b4b;margin:0 0 20px">Halo, <strong>${u.nama}</strong> 👋</p>
        <p style="color:#6366a0;line-height:1.7;margin:0 0 24px">Selamat! Akun Eventify Campus kamu telah berhasil dibuat. Sekarang kamu bisa menjelajahi dan mendaftar ratusan event kampus secara online.</p>
        
        <div style="background:#f7f7ff;border-radius:10px;padding:20px;margin:0 0 24px;border:1px solid #eeeeff">
          <p style="font-size:13px;color:#9ca3c8;margin:0 0 12px;text-transform:uppercase;letter-spacing:0.06em;font-weight:700">Detail Akun Kamu</p>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:6px 0;color:#6366a0;font-size:14px;width:40%">Nama Lengkap</td><td style="padding:6px 0;font-weight:700;color:#1e1b4b;font-size:14px">${u.nama}</td></tr>
            <tr><td style="padding:6px 0;color:#6366a0;font-size:14px">NIM</td><td style="padding:6px 0;font-weight:700;color:#1e1b4b;font-size:14px">${u.nim}</td></tr>
            <tr><td style="padding:6px 0;color:#6366a0;font-size:14px">Email</td><td style="padding:6px 0;font-weight:700;color:#1e1b4b;font-size:14px">${u.email}</td></tr>
            <tr><td style="padding:6px 0;color:#6366a0;font-size:14px">Fakultas</td><td style="padding:6px 0;font-weight:700;color:#1e1b4b;font-size:14px">${u.fakultas}</td></tr>
            <tr><td style="padding:6px 0;color:#6366a0;font-size:14px">Program Studi</td><td style="padding:6px 0;font-weight:700;color:#1e1b4b;font-size:14px">${u.prodi}</td></tr>
          </table>
        </div>

        <div style="text-align:center;margin:0 0 24px">
          <div style="background:linear-gradient(135deg,#5b50f0,#8b5cf6);color:#fff;padding:14px 36px;border-radius:10px;display:inline-block;font-weight:700;font-size:15px;cursor:pointer">
            🚀 Mulai Jelajahi Event
          </div>
        </div>

        <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:0 0 24px">
          <div style="text-align:center;padding:16px 8px;background:#f7f7ff;border-radius:10px;border:1px solid #eeeeff">
            <div style="font-size:24px;margin-bottom:6px">📅</div>
            <div style="font-size:12px;color:#6366a0;font-weight:600">420+ Event</div>
          </div>
          <div style="text-align:center;padding:16px 8px;background:#f7f7ff;border-radius:10px;border:1px solid #eeeeff">
            <div style="font-size:24px;margin-bottom:6px">🎓</div>
            <div style="font-size:12px;color:#6366a0;font-weight:600">12K+ Mahasiswa</div>
          </div>
          <div style="text-align:center;padding:16px 8px;background:#f7f7ff;border-radius:10px;border:1px solid #eeeeff">
            <div style="font-size:24px;margin-bottom:6px">📜</div>
            <div style="font-size:12px;color:#6366a0;font-weight:600">Sertifikat Digital</div>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid #eeeeff;margin:24px 0"/>
        <p style="font-size:12px;color:#9ca3c8;text-align:center;margin:0">Email ini dikirim otomatis oleh sistem Eventify Campus.<br/>© 2025 Eventify Campus. All rights reserved.</p>
      </div>
    </div>`;
  }

  if (email.type === 'event_register') {
    const { user: u, event: ev } = email.data;
    const regId = 'EC' + Math.floor(Math.random()*900000+100000);
    return `
    <div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:linear-gradient(135deg,#ff5c7f,#f59e0b);padding:40px 32px;text-align:center;border-radius:12px 12px 0 0">
        <div style="font-size:48px;margin-bottom:12px">✅</div>
        <h1 style="color:#fff;font-size:24px;font-weight:800;margin:0">Pendaftaran Berhasil!</h1>
        <p style="color:rgba(255,255,255,0.9);margin:8px 0 0;font-size:15px">Kamu resmi terdaftar di event ini</p>
      </div>
      <div style="background:#fff;padding:32px;border:1px solid #e5e7f8;border-top:none">
        <p style="font-size:16px;color:#1e1b4b;margin:0 0 20px">Halo, <strong>${u.nama}</strong>! 👋</p>
        <p style="color:#6366a0;line-height:1.7;margin:0 0 24px">Selamat! Pendaftaran kamu untuk event berikut telah <strong style="color:#0bbf7a">berhasil diterima</strong>. Simpan email ini sebagai bukti pendaftaran.</p>

        <div style="border:2px solid #5b50f0;border-radius:12px;overflow:hidden;margin:0 0 24px">
          <img src="${ev.img}" alt="${ev.title}" style="width:100%;height:160px;object-fit:cover;display:block"/>
          <div style="padding:20px">
            <span style="background:rgba(91,80,240,0.1);color:#5b50f0;padding:3px 10px;border-radius:100px;font-size:12px;font-weight:700;text-transform:uppercase">${ev.category}</span>
            <h2 style="color:#1e1b4b;font-size:20px;font-weight:800;margin:12px 0 16px">${ev.title}</h2>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:5px 0;color:#6366a0;font-size:14px;width:35%"><span>📅</span> Tanggal</td><td style="padding:5px 0;font-weight:700;color:#1e1b4b;font-size:14px">${ev.date}</td></tr>
              <tr><td style="padding:5px 0;color:#6366a0;font-size:14px"><span>📍</span> Lokasi</td><td style="padding:5px 0;font-weight:700;color:#1e1b4b;font-size:14px">${ev.location}</td></tr>
              <tr><td style="padding:5px 0;color:#6366a0;font-size:14px"><span>💰</span> Biaya</td><td style="padding:5px 0;font-weight:700;color:#1e1b4b;font-size:14px">${ev.price}</td></tr>
            </table>
          </div>
        </div>

        <div style="background:#f0faf5;border:1px solid #c3ead8;border-radius:10px;padding:20px;margin:0 0 24px">
          <p style="font-size:13px;color:#0a7a4d;margin:0 0 12px;font-weight:700">📋 Data Pendaftaran Kamu</p>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:5px 0;color:#6366a0;font-size:13px;width:40%">Nama</td><td style="padding:5px 0;color:#1e1b4b;font-size:13px;font-weight:600">${u.nama}</td></tr>
            <tr><td style="padding:5px 0;color:#6366a0;font-size:13px">NIM</td><td style="padding:5px 0;color:#1e1b4b;font-size:13px;font-weight:600">${u.nim}</td></tr>
            <tr><td style="padding:5px 0;color:#6366a0;font-size:13px">No. Registrasi</td><td style="padding:5px 0;color:#5b50f0;font-size:13px;font-weight:700">#${regId}</td></tr>
            <tr><td style="padding:5px 0;color:#6366a0;font-size:13px">Status</td><td style="padding:5px 0"><span style="background:#e8faf3;color:#0bbf7a;padding:2px 10px;border-radius:100px;font-size:12px;font-weight:700;border:1px solid #c3ead8">Terdaftar - Menunggu Verifikasi</span></td></tr>
          </table>
        </div>

        <div style="background:#fff8eb;border:1px solid #fad99a;border-radius:10px;padding:16px;margin:0 0 24px">
          <p style="font-size:13px;color:#92610a;margin:0;font-weight:600">⚠️ Penting!</p>
          <p style="font-size:13px;color:#92610a;margin:6px 0 0;line-height:1.6">Tunjukkan email ini atau nomor registrasi <strong>#${regId}</strong> saat check-in di hari event. Status verifikasi akan diperbarui oleh panitia.</p>
        </div>

        <hr style="border:none;border-top:1px solid #eeeeff;margin:24px 0"/>
        <p style="font-size:12px;color:#9ca3c8;text-align:center;margin:0">Email konfirmasi otomatis dari Eventify Campus.<br/>© 2025 Eventify Campus. All rights reserved.</p>
      </div>
    </div>`;
  }

  return `<p style="color:#6366a0;padding:20px">${email.subject}</p>`;
}

// ── BUKA INBOX POPUP ─────────────────────────────────────────
function openInbox() {
  if (!currentUser) { openModal('loginModal'); return; }
  const inbox = getInbox(currentUser.id);

  // Mark all as read
  inbox.forEach(e => e.read = true);
  saveInbox(currentUser.id, inbox);
  updateInboxBadge(currentUser.id);

  const overlay = document.getElementById('inboxOverlay');
  const panel   = document.getElementById('inboxPanel');
  const list    = document.getElementById('inboxList');

  if (!overlay || !panel || !list) return;

  // Render daftar email
  if (!inbox.length) {
    list.innerHTML = `<div style="text-align:center;padding:3rem 1rem;color:var(--text-300)">
      <i class="fas fa-inbox" style="font-size:2.5rem;margin-bottom:1rem;display:block;opacity:.3"></i>
      <p style="font-size:.9rem">Inbox kosong.</p>
    </div>`;
  } else {
    list.innerHTML = inbox.map(email => `
      <div class="inbox-item ${email.read ? '' : 'unread'}" onclick="openEmailDetail('${email.id}')">
        <div class="inbox-item-icon ${email.type === 'welcome' ? 'welcome' : 'event'}">
          <i class="fas fa-${email.type === 'welcome' ? 'user-check' : 'calendar-check'}"></i>
        </div>
        <div class="inbox-item-content">
          <div class="inbox-item-from">${email.fromName}</div>
          <div class="inbox-item-subject">${email.subject}</div>
          <div class="inbox-item-time">${formatEmailTime(email.time)}</div>
        </div>
        ${!email.read ? '<span class="inbox-unread-dot"></span>' : ''}
      </div>`).join('');
  }

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeInbox() {
  document.getElementById('inboxOverlay')?.classList.remove('open');
  document.getElementById('inboxDetail')?.classList.add('hidden');
  document.getElementById('inboxList')?.classList.remove('hidden');
  document.getElementById('inboxDetailBack')?.classList.add('hidden');
  document.body.style.overflow = '';
}

function openEmailDetail(emailId) {
  if (!currentUser) return;
  const inbox = getInbox(currentUser.id);
  const email = inbox.find(e => String(e.id) === String(emailId));
  if (!email) return;

  const detailEl = document.getElementById('inboxDetail');
  const listEl   = document.getElementById('inboxList');
  const backBtn  = document.getElementById('inboxDetailBack');
  const titleEl  = document.getElementById('inboxDetailTitle');
  const bodyEl   = document.getElementById('inboxDetailBody');
  const metaEl   = document.getElementById('inboxDetailMeta');

  if (titleEl) titleEl.textContent = email.subject;
  if (metaEl)  metaEl.innerHTML = `
    <span><i class="fas fa-user-circle"></i> ${email.fromName} &lt;${email.from}&gt;</span>
    <span><i class="fas fa-clock"></i> ${formatEmailTime(email.time)}</span>`;
  if (bodyEl)  bodyEl.innerHTML = renderEmailBody(email);

  listEl?.classList.add('hidden');
  detailEl?.classList.remove('hidden');
  backBtn?.classList.remove('hidden');
}

function backToInboxList() {
  document.getElementById('inboxDetail')?.classList.add('hidden');
  document.getElementById('inboxList')?.classList.remove('hidden');
  document.getElementById('inboxDetailBack')?.classList.add('hidden');
}

function formatEmailTime(isoString) {
  const d     = new Date(isoString);
  const now   = new Date();
  const diffMs = now - d;
  const diffM  = Math.floor(diffMs / 60000);
  const diffH  = Math.floor(diffMs / 3600000);
  const diffD  = Math.floor(diffMs / 86400000);
  if (diffM < 1)  return 'Baru saja';
  if (diffM < 60) return `${diffM} menit lalu`;
  if (diffH < 24) return `${diffH} jam lalu`;
  if (diffD < 7)  return `${diffD} hari lalu`;
  return d.toLocaleDateString('id-ID',{day:'numeric',month:'short',year:'numeric'});
}

// ── HOOK ke handleRegister & handleDaftarEvent ───────────────
// Patch handleRegister untuk kirim email selamat datang
const _origHandleRegister = handleRegister;
// Patch dilakukan langsung di bawah fungsi handleRegister
// (sudah dilakukan via modifikasi langsung di bagian register)
// ============================================================
// ============================================================
// PAYMENT SYSTEM — REVISI
// ============================================================

let _pmEventId   = null;
let _pmStep      = 1;
let _pmMethod    = 'qris';
let _pmBank      = null;
let _pmWallet    = null;
let _pmMini      = null;
let _pmFeeAmount = 0;
let _pmBasePrice = 0;
let _pmPriceStr  = '';
let _pmEventObj  = null;
let _qrisTimer   = null;
let _qrisSeconds = 899;

const PM_FEE = { qris:0, va:4000, ewallet:0, mini:2500 };

const PM_VA = {
  BCA:'0888 1234 5678 9', Mandiri:'8918 1234 5678 9',
  BRI:'0026 0100 1234 5', BNI:'8899 1234 5678 9',
  BSI:'9999 1234 5678 9', CIMB:'7878 1234 5678 9',
};

function parsePrice(str) {
  const n = str.replace(/[^\d]/g,'');
  return n ? parseInt(n) : 0;
}
function formatRp(n) {
  return 'Rp ' + n.toLocaleString('id-ID');
}

// ── BUKA MODAL ────────────────────────────────────────────────
function openPaymentModal(eventId) {
  const ev = eventsDB.find(e => e.id === eventId);
  if (!ev) return;

  _pmEventId   = eventId;
  _pmEventObj  = ev;
  _pmBasePrice = parsePrice(ev.price);
  _pmPriceStr  = ev.price;
  _pmStep      = 1;
  _pmMethod    = 'qris';
  _pmBank      = null;
  _pmWallet    = null;
  _pmMini      = null;
  _pmFeeAmount = 0;

  document.getElementById('pmEventName').textContent   = ev.title;
  document.getElementById('pmPriceDisplay').textContent = formatRp(_pmBasePrice);

  // Reset UI
  pmResetAll();
  pmGoToPage(1);
  pmUpdateSteps();
  pmUpdateFooter();

  // Default tab: QRIS
  const firstTab = document.querySelector('.pm-tab');
  if (firstTab) switchMethodTab('qris', firstTab);

  document.getElementById('paymentOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePaymentModal() {
  document.getElementById('paymentOverlay').classList.remove('open');
  document.body.style.overflow = '';
  if (_qrisTimer) { clearInterval(_qrisTimer); _qrisTimer = null; }
}

function closePaymentOutside(e) {
  if (e.target === document.getElementById('paymentOverlay')) closePaymentModal();
}

// ── RESET ────────────────────────────────────────────────────
function pmResetAll() {
  // Reset bank
  document.querySelectorAll('.pm-bank-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('vaDetail')?.classList.remove('show');

  // Reset ewallet
  document.querySelectorAll('.pm-ew-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('ewInputWrap')?.classList.remove('show');
  const ewPhone = document.getElementById('ewPhone');
  if (ewPhone) ewPhone.value = '';

  // Reset mini
  document.querySelectorAll('.pm-mini-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('miniCodeWrap')?.classList.remove('show');

  // Reset fee bar
  document.getElementById('pmFeeBar').style.display = 'none';

  // Stop QR timer
  if (_qrisTimer) { clearInterval(_qrisTimer); _qrisTimer = null; }
}

// ── TAB SWITCHING ─────────────────────────────────────────────
function switchMethodTab(method, tabEl) {
  _pmMethod = method;
  _pmBank = null; _pmWallet = null; _pmMini = null;

  // Update tab active state
  document.querySelectorAll('.pm-tab').forEach(t => t.classList.remove('active'));
  if (tabEl) tabEl.classList.add('active');

  // Show panel
  document.querySelectorAll('.pm-panel').forEach(p => p.classList.remove('active'));
  const panelMap = { qris:'panelQris', va:'panelVa', ewallet:'panelEwallet', mini:'panelMini' };
  document.getElementById(panelMap[method])?.classList.add('active');

  // Fee
  _pmFeeAmount = PM_FEE[method] || 0;
  updateFeeBar();

  // QRIS: start timer & generate QR
  if (method === 'qris') {
    generateFakeQR();
    startQrisTimer();
  } else {
    if (_qrisTimer) { clearInterval(_qrisTimer); _qrisTimer = null; }
  }

  // Reset sub-selections
  document.querySelectorAll('.pm-bank-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('vaDetail')?.classList.remove('show');
  document.querySelectorAll('.pm-ew-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('ewInputWrap')?.classList.remove('show');
  document.querySelectorAll('.pm-mini-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('miniCodeWrap')?.classList.remove('show');
}

function updateFeeBar() {
  const bar = document.getElementById('pmFeeBar');
  if (_pmFeeAmount > 0) {
    bar.style.display = 'flex';
    document.getElementById('pmFeeDisplay').textContent = formatRp(_pmFeeAmount);
    document.getElementById('pmTotalDisplay').textContent = formatRp(_pmBasePrice + _pmFeeAmount);
  } else {
    bar.style.display = 'none';
  }
}

// ── QRIS ─────────────────────────────────────────────────────
function generateFakeQR() {
  const grid = document.getElementById('qrisGrid');
  if (!grid) return;
  const dark = '#1c1a47', light = '#f7f7ff';
  const corners = [
    [0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,0],[1,6],[2,0],[2,6],
    [3,0],[3,6],[4,0],[4,6],[5,0],[5,6],[6,0],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6],
    [1,1],[1,2],[1,3],[1,4],[1,5],[2,1],[2,5],[3,1],[3,5],[4,1],[4,5],[5,1],[5,2],[5,3],[5,4],[5,5],
    [0,8],[0,9],[0,10],[0,11],[0,12],[0,13],[0,14],[1,8],[1,14],[2,8],[2,14],
    [3,8],[3,14],[4,8],[4,14],[5,8],[5,14],[6,8],[6,9],[6,10],[6,11],[6,12],[6,13],[6,14],
    [1,9],[1,10],[1,11],[1,12],[1,13],[2,9],[2,13],[3,9],[3,13],[4,9],[4,13],[5,9],[5,10],[5,11],[5,12],[5,13],
  ];
  const cSet = new Set(corners.map(([r,c]) => r*15+c));
  let html = '';
  for (let r = 0; r < 15; r++) {
    for (let c = 0; c < 15; c++) {
      const isCorner = cSet.has(r*15+c);
      const color = isCorner ? dark : (Math.random() > .48 ? dark : light);
      html += `<div class="qr-cell" style="background:${color}"></div>`;
    }
  }
  grid.innerHTML = html;
}

function startQrisTimer() {
  if (_qrisTimer) clearInterval(_qrisTimer);
  _qrisSeconds = 899;
  updateQrisDisplay();
  _qrisTimer = setInterval(() => {
    _qrisSeconds--;
    if (_qrisSeconds <= 0) {
      clearInterval(_qrisTimer); _qrisTimer = null;
      document.getElementById('qrisCountdown').textContent = '00:00';
      document.getElementById('qrisCountdown').style.color = '#ff5c7f';
    } else {
      updateQrisDisplay();
    }
  }, 1000);
}

function updateQrisDisplay() {
  const m = String(Math.floor(_qrisSeconds / 60)).padStart(2,'0');
  const s = String(_qrisSeconds % 60).padStart(2,'0');
  const el = document.getElementById('qrisCountdown');
  if (el) el.textContent = `${m}:${s}`;
}

// ── BANK ─────────────────────────────────────────────────────
function selectBankCard(bank, el) {
  _pmBank = bank;
  document.querySelectorAll('.pm-bank-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  const uniqueCode = Math.floor(Math.random() * 900) + 100;
  const total = _pmBasePrice + _pmFeeAmount + uniqueCode;

  document.getElementById('vaBankName').textContent = `Bank ${bank}`;
  document.getElementById('vaNumber').textContent   = PM_VA[bank] || '9999-1234-5678-9';
  document.getElementById('vaAmount').textContent   = formatRp(total);
  document.getElementById('vaDetail').classList.add('show');
}

function copyVA() {
  const va = document.getElementById('vaNumber').textContent.replace(/\s/g,'');
  navigator.clipboard?.writeText(va).catch(()=>{});
  showToast('Nomor VA berhasil disalin! 📋', 'success');
}

// ── E-WALLET ─────────────────────────────────────────────────
function selectEwCard(wallet, el) {
  _pmWallet = wallet;
  document.querySelectorAll('.pm-ew-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  const icons = { GoPay:'⚡', OVO:'⬤', DANA:'◉', ShopeePay:'🛍️', LinkAja:'🔗' };
  document.getElementById('ewSelectedInfo').textContent = `${icons[wallet]||''} ${wallet} dipilih`;
  document.getElementById('ewPhoneLabel').textContent = `Nomor HP terdaftar di ${wallet}`;
  document.getElementById('ewInputWrap').classList.add('show');
  document.getElementById('ewPhone').value = '';
  setTimeout(() => document.getElementById('ewPhone').focus(), 100);
}

function formatEwPhone(el) {
  let v = el.value.replace(/\D/g,'');
  if (v.length > 3 && v.length <= 7) v = v.slice(0,3) + '-' + v.slice(3);
  else if (v.length > 7) v = v.slice(0,3) + '-' + v.slice(3,7) + '-' + v.slice(7);
  el.value = v;
}

// ── MINIMARKET ───────────────────────────────────────────────
function selectMiniCard(mini, el) {
  _pmMini = mini;
  document.querySelectorAll('.pm-mini-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');

  const code = 'EC' + Math.floor(Math.random()*90000+10000);
  const total = _pmBasePrice + _pmFeeAmount;

  document.getElementById('miniStoreBadge').textContent    = mini;
  document.getElementById('miniStoreNameInst').textContent = mini;
  document.getElementById('miniCodeNum').textContent       = code;
  document.getElementById('miniCodeAmount').textContent    = `Bayar: ${formatRp(total)}`;
  document.getElementById('miniCodeWrap').classList.add('show');
}

function copyMiniCode() {
  const code = document.getElementById('miniCodeNum').textContent;
  navigator.clipboard?.writeText(code).catch(()=>{});
  showToast('Kode pembayaran disalin! 📋', 'success');
}

// ── VALIDASI & NEXT STEP ──────────────────────────────────────
function pmValidate() {
  if (_pmMethod === 'va') {
    if (!_pmBank) { showToast('Pilih bank tujuan transfer!', 'error'); return false; }
  }
  if (_pmMethod === 'ewallet') {
    if (!_pmWallet) { showToast('Pilih e-wallet kamu!', 'error'); return false; }
    const phone = document.getElementById('ewPhone').value.replace(/\D/g,'');
    if (phone.length < 9) { showToast('Masukkan nomor HP yang valid!', 'error'); return false; }
  }
  if (_pmMethod === 'mini') {
    if (!_pmMini) { showToast('Pilih gerai pembayaran!', 'error'); return false; }
  }
  return true;
}

function pmNextStep() {
  if (!pmValidate()) return;
  _pmStep = 2;
  pmFillConfirmation();
  pmGoToPage(2);
  pmUpdateSteps();
  pmUpdateFooter();
}

function pmFillConfirmation() {
  const fee   = _pmFeeAmount;
  const total = _pmBasePrice + fee;

  const methodLabels = {
    qris:    { icon:'📱', name:'QRIS', sub:'Scan QR · Semua e-wallet & m-banking' },
    va:      { icon:'🏦', name:`Transfer ${_pmBank || 'Bank'}`, sub:`VA: ${PM_VA[_pmBank] || '—'}` },
    ewallet: { icon:'💳', name:_pmWallet || 'E-Wallet', sub:`+62 ${document.getElementById('ewPhone')?.value || '—'}` },
    mini:    { icon:'🏪', name:_pmMini || 'Minimarket', sub:`Kode: ${document.getElementById('miniCodeNum')?.textContent || '—'}` },
  };
  const ml = methodLabels[_pmMethod] || methodLabels.qris;

  document.getElementById('pmConfirmEvent').textContent  = _pmEventObj.title;
  document.getElementById('pmConfirmDate').textContent   = _pmEventObj.date;
  document.getElementById('pmConfirmUser').textContent   = currentUser?.nama || '—';
  document.getElementById('pmConfirmNim').textContent    = currentUser?.nim  || '—';
  document.getElementById('pmConfirmPrice').textContent  = _pmPriceStr;
  document.getElementById('pmConfirmTotal').textContent  = formatRp(total);

  const feeRow = document.getElementById('pmConfirmFeeRow');
  if (fee > 0) {
    feeRow.style.display = 'flex';
    document.getElementById('pmConfirmFee').textContent = formatRp(fee);
  } else {
    feeRow.style.display = 'none';
  }

  document.getElementById('pmConfirmMethodIcon').textContent = ml.icon;
  document.getElementById('pmConfirmMethodName').textContent = ml.name;
  document.getElementById('pmConfirmMethodSub').textContent  = ml.sub;
}

function pmProcessPayment() {
  const btn     = document.getElementById('pmBtnMain');
  const loading = document.getElementById('pmLoadingWrap');
  btn.disabled  = true;
  loading.classList.add('visible');

  const steps = ['Menghubungi payment gateway...','Memverifikasi pembayaran...','Mengkonfirmasi pendaftaran...','Mengirim notifikasi email...'];
  let i = 0;
  const interval = setInterval(() => {
    if (i < steps.length) {
      document.getElementById('pmLoadingText').textContent = steps[i++];
    } else {
      clearInterval(interval);
      loading.classList.remove('visible');
      btn.disabled = false;
      _pmStep = 3;
      pmFillSuccess();
      pmGoToPage(3);
      pmUpdateSteps();
      pmUpdateFooter();
    }
  }, 700);
}

function pmFillSuccess() {
  const total = _pmBasePrice + _pmFeeAmount;
  const orderId = 'EC-' + new Date().getFullYear() + '-' + Math.floor(Math.random()*9000000+1000000);
  const ml = { qris:'QRIS', va:`Transfer ${_pmBank||'Bank'}`, ewallet:_pmWallet||'E-Wallet', mini:_pmMini||'Minimarket' };

  document.getElementById('pmReceiptId').textContent = orderId;
  document.getElementById('pmSucEvent').textContent  = _pmEventObj.title.length > 28 ? _pmEventObj.title.slice(0,28)+'…' : _pmEventObj.title;
  document.getElementById('pmSucMethod').textContent = ml[_pmMethod] || '—';
  document.getElementById('pmSucTotal').textContent  = formatRp(total);
}

function finalizeRegistration() {
  if (_pmEventId) _originalHandleDaftar(_pmEventId);
}

// ── NAVIGASI ─────────────────────────────────────────────────
function pmBtnAction() {
  if (_pmStep === 1)      pmNextStep();
  else if (_pmStep === 2) pmProcessPayment();
  else if (_pmStep === 3) { closePaymentModal(); finalizeRegistration(); }
}

function pmGoBack() {
  if (_pmStep === 2) {
    _pmStep = 1;
    pmGoToPage(1);
    pmUpdateSteps();
    pmUpdateFooter();
    document.getElementById('pmLoadingWrap').classList.remove('visible');
  }
}

function pmGoToPage(n) {
  [1,2,3].forEach(i => {
    const el = document.getElementById('pmPage' + i);
    if (el) el.style.display = i === n ? 'block' : 'none';
  });
}

function pmUpdateSteps() {
  [1,2,3].forEach(i => {
    const step   = document.getElementById('pmStep' + i);
    const circle = document.getElementById('pmCircle' + i);
    if (!step) return;
    step.classList.remove('active','done');
    if (i < _pmStep)   { step.classList.add('done');   circle.innerHTML  = '<i class="fas fa-check" style="font-size:.6rem"></i>'; }
    if (i === _pmStep) { step.classList.add('active'); circle.textContent = i; }
    if (i > _pmStep)   { circle.textContent = i; }
  });
  [1,2].forEach(i => {
    document.getElementById('pmLine' + i)?.classList.toggle('done', _pmStep > i);
  });
}

function pmUpdateFooter() {
  const btnMain  = document.getElementById('pmBtnMain');
  const btnBack  = document.getElementById('pmBtnBack');
  const btnLabel = document.getElementById('pmBtnLabel');
  const total    = _pmBasePrice + _pmFeeAmount;

  if (_pmStep === 1) {
    btnLabel.textContent  = 'Lanjutkan ke Konfirmasi';
    btnBack.style.display = 'none';
    btnMain.disabled      = false;
  } else if (_pmStep === 2) {
    btnLabel.textContent  = `Bayar ${formatRp(total)}`;
    btnBack.style.display = 'flex';
    btnMain.disabled      = false;
  } else if (_pmStep === 3) {
    btnLabel.textContent  = 'Selesai';
    btnBack.style.display = 'none';
    btnMain.disabled      = false;
  }
}

// ── PATCH handleDaftarEvent ───────────────────────────────────
const _originalHandleDaftar = handleDaftarEvent;

window.handleDaftarEvent = function(id) {
  if (!currentUser)                { openModal('loginModal'); showToast('Silakan login terlebih dahulu!','info'); return; }
  if (currentUser.role === 'admin'){ showToast('Admin tidak dapat mendaftar event.','info'); return; }
  const ev = eventsDB.find(e => e.id === id);
  if (!ev) return;
  if (ev.registered >= ev.quota)   { showToast('Kuota event sudah penuh!','error'); return; }
  if (myRegistered.includes(id))   { showToast('Kamu sudah terdaftar di event ini!','info'); return; }

  if (parsePrice(ev.price) > 0) {
    openPaymentModal(id);
  } else {
    _originalHandleDaftar(id);
  }
};