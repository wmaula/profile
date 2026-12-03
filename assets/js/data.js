/* =====================================================================
   FILE INI ADALAH SATU-SATUNYA FILE YANG PERLU BAPAK EDIT
   =====================================================================

   Semua teks yang tampil di website (nama, riwayat kerja, publikasi,
   penghargaan, dll) diambil dari file ini. Bapak tidak perlu menyentuh
   file HTML/CSS sama sekali untuk update data.

   CARA EDIT:
   1. Buka file ini dengan Text Editor biasa (TextEdit, Notepad, VS Code,
      atau bahkan Notepad++).
   2. Setiap bagian punya tanda kurung kurawal { } atau kurung siku [ ].
      Kurung siku [ ] artinya "daftar/list" isinya boleh ditambah atau
      dikurangi dengan cara copy-paste satu blok { ... } lalu ubah isinya.
   3. Setiap teks harus diapit tanda kutip dua "seperti ini".
      Kalau teksnya sendiri mengandung tanda kutip dua, ganti dengan
      tanda kutip satu, atau taruh tanda \ sebelum tanda kutip.
   4. Setiap baris data diakhiri dengan koma (,) KECUALI baris terakhir
      dalam satu kelompok { } atau [ ]. Ini aturan JavaScript, kalau lupa
      koma / kelebihan koma website bisa gagal tampil.
   5. Setelah edit, simpan file ini, lalu buka index.html di browser
      untuk melihat hasilnya sebelum di-upload ke GitHub Pages.

   Kalau ragu, cara paling aman: duplikat salah satu blok data yang sudah
   ada (misalnya satu publikasi atau satu pengalaman kerja), lalu ganti
   isinya saja. Jangan mengubah nama field di sebelah kiri titik dua
   (seperti "title:", "journal:", "year:") karena itu dibaca oleh kode.
   ===================================================================== */

const CV_DATA = {

  /* ---------------------------------------------------------------
     1. PROFIL UTAMA
     Tampil di sidebar kiri dan halaman Home.
  ----------------------------------------------------------------*/
  profile: {
    name: "Ahmad Watsiq Maula",
    // Nama panggilan, ditampilkan di sebelah nama pada halaman Home.
    // Kosongkan (isi dengan "") kalau tidak ingin ditampilkan.
    nickname: "Wawa",
    credentials: "MD, MPH",
    role: "Lecturer & Researcher in Epidemiology",
    department: "Department of Biostatistics, Epidemiology, and Population Health",
    institution: "Universitas Gadjah Mada",
    location: "Yogyakarta, Indonesia",

    // Kalimat pendek di halaman utama (Home). Boleh diganti kapan saja.
    tagline: "Epidemiologist focused on tuberculosis, measles, COVID-19 and other respiratory infections, with a growing interest in infectious disease modeling.",

    email: "ahmad.watsiq.m@ugm.ac.id",
    phone: "(62) 811-281-3131",
    address: "Jalan Farmako, Sekip Utara, Sleman, Yogyakarta, Indonesia",

    // Ganti file foto asli Bapak dengan nama "profile.jpg" di folder
    // assets/img/, lalu baris ini tidak perlu diubah. Kalau nama file
    // fotonya beda, ubah nama file di bawah ini juga.
    photo: "assets/img/profile.jpg",

    // Nama file CV/PDF yang bisa diunduh pengunjung (taruh file PDF-nya
    // langsung di folder utama "Web CV", sejajar dengan index.html).
    cvFile: "Ahmad Watsiq Maula_CV_20251219.pdf",

    // Kosongkan (isi dengan "") kalau belum punya / belum ingin ditampilkan.
    social: {
      googleScholar: "",
      linkedin: "",
      orcid: "",
      researchgate: ""
    },

    // Kata-kata yang muncul bergantian (efek ketik) di halaman Home.
    // Tambah/kurangi/ubah kata sesuka hati, dipisah koma.
    typedRoles: ["Epidemiologist", "Researcher", "Lecturer", "Data Analyst"]
  },

  /* ---------------------------------------------------------------
     2. TENTANG SAYA (halaman About)
  ----------------------------------------------------------------*/
  about: {
    // Setiap baris di dalam [ ] akan jadi satu paragraf terpisah.
    // Tambah paragraf baru dengan menambah baris baru diapit kutip dua.
    bio: [
      "I am a lecturer and researcher in epidemiology at Universitas Gadjah Mada, Indonesia. My work spans three core activities: teaching, data analysis, and scientific writing for grants and manuscripts.",
      "My research focuses on tuberculosis, measles, COVID-19 and other respiratory infections, with a strong interest in social determinants of health and environmental and climate related disease dynamics, primarily at the national level in Indonesia.",
      "I am increasingly moving into infectious disease modeling, particularly hybrid approaches that embed mechanistic structure such as compartmental SIR and SEIR models into machine learning frameworks, including graph neural networks and Bayesian hierarchical models."
    ],

    // Info singkat yang tampil sebagai daftar di halaman About.
    personal: [
      { label: "Role", value: "Lecturer and Researcher" },
      { label: "Field", value: "Public Health Epidemiology" },
      { label: "Institution", value: "Universitas Gadjah Mada" },
      { label: "Location", value: "Yogyakarta, Indonesia" },
      { label: "Email", value: "ahmad.watsiq.m@ugm.ac.id" },
      { label: "Languages", value: "Indonesian (native), English (advanced)" }
    ],

    // Topik riset utama, tampil sebagai kartu di halaman "Focus Areas".
    // "icon" pakai nama ikon dari Bootstrap Icons (lihat daftarnya di
    // https://icons.getbootstrap.com/), tulis tanpa awalan "bi-".
    focusAreas: [
      {
        label: "Tuberculosis",
        icon: "lungs",
        description: "Case notification, masculinity, and social determinants in TB control across Indonesia."
      },
      {
        label: "Measles",
        icon: "virus",
        description: "Epidemiological modelling and analytics to strengthen measles control programs."
      },
      {
        label: "COVID-19",
        icon: "virus2",
        description: "Vaccine effectiveness, serosurveillance, and pandemic impact studies in Indonesia."
      },
      {
        label: "Respiratory Infections",
        icon: "wind",
        description: "Surveillance and burden studies of respiratory disease beyond COVID-19."
      },
      {
        label: "Social Determinants of Health",
        icon: "people",
        description: "Situating disease patterns within socioeconomic, gender, and access-to-care contexts."
      },
      {
        label: "Infectious Disease Modeling",
        icon: "diagram-3",
        description: "Hybrid mechanistic and machine learning models, including SIR/SEIR and graph neural networks."
      },
      {
        label: "Spatial Epidemiology",
        icon: "geo-alt",
        description: "Geographic and spatial analysis of disease distribution using GIS tools."
      },
      {
        label: "Biostatistics",
        icon: "bar-chart-line",
        description: "Statistical study design, causal inference, and data analysis for public health research."
      }
    ]
  },

  /* ---------------------------------------------------------------
     3. PENDIDIKAN
     Tambah baris baru dengan copy 1 blok { ... } di bawah ini.
  ----------------------------------------------------------------*/
  education: [
    {
      degree: "Master of Public Health, Epidemiology",
      institution: "School of Public Health, University of Illinois at Chicago",
      location: "Illinois, United States",
      period: "May 2021"
    },
    {
      degree: "Doctor of Medicine (MD)",
      institution: "Faculty of Medicine, Universitas Gadjah Mada",
      location: "Yogyakarta, Indonesia",
      period: "July 2015"
    },
    {
      degree: "Bachelor of Medicine",
      institution: "Faculty of Medicine, Universitas Gadjah Mada",
      location: "Yogyakarta, Indonesia",
      period: "September 2013"
    }
  ],

  /* ---------------------------------------------------------------
     4. PENGALAMAN RISET & KONSULTASI (Professional Experience)
     Urutan sebaiknya dari yang paling baru ke paling lama.
  ----------------------------------------------------------------*/
  experience: [
    {
      role: "Researcher",
      project: "The Effect of Masculinity in Tuberculosis Case Notification in Bantul District",
      funder: "Hibah Pengabdian FKKMK UGM",
      period: "2025"
    },
    {
      role: "Data Manager and Analyst",
      project: "Wastewater Surveillance for Pandemic Prevention",
      funder: "Gates Foundation and IOP",
      period: "2025"
    },
    {
      role: "Consultant",
      project: "Tuberculosis and Upper Respiratory Infection Working Group, Indonesia Ministry of Health (data analysis and visualization)",
      funder: "Indonesia Ministry of Health",
      period: "2025"
    },
    {
      role: "Researcher (Epidemiologist)",
      project: "Artificial Intelligence for Pandemic and Epidemic Preparedness Indonesia",
      funder: "Global South AI4PEP / IDRC",
      period: "2024–2025"
    },
    {
      role: "Developer",
      project: "Cross Border Malaria Dashboard, Indonesia and Timor Leste",
      funder: "APLMA",
      period: "2024"
    },
    {
      role: "Data Manager and Analyst",
      project: "COVID-19 Impact on Pregnancy Outcome",
      funder: "WHO Indonesia",
      period: "2024"
    },
    {
      role: "Data Manager and Analyst",
      project: "Vaccine Effectiveness of COVID-19 Booster Study",
      funder: "CDC, United States",
      period: "2023–2024"
    },
    {
      role: "Consultant (Modeler)",
      project: "Measles Epidemiology Modelling Development",
      funder: "Save the Children Indonesia",
      period: "2023"
    },
    {
      role: "Public Health Expert",
      project: "Development of Sistem Informasi Tuberkulosis Masterplan",
      funder: "WHO",
      period: "2023"
    },
    {
      role: "Quantitative Expert",
      project: "Study on Childhood TB in Four High TB Burden Districts",
      funder: "UNICEF",
      period: "2022"
    },
    {
      role: "Data Analysis Consultant",
      project: "WHO TDR",
      funder: "WHO TDR",
      period: "2021–2024"
    },
    {
      role: "Researcher",
      project: "Scoping Review and Bibliometric Analysis of COVID-19 in Indonesia",
      funder: "WHO",
      period: "2021–2022"
    },
    {
      role: "Data Manager and Analyst",
      project: "Serosurveillance COVID-19 Indonesia",
      funder: "CDC, United States",
      period: "2021–2022"
    },
    {
      role: "Data Cleaning and Analysis",
      project: "COVID-19 Burial Data, Bureau of Disaster Response Yogyakarta",
      funder: "",
      period: "2021"
    },
    {
      role: "Data Cleaning and Analysis",
      project: "Integrated Referral System (SISRUTE), Dr Sardjito Hospital Yogyakarta",
      funder: "",
      period: "2021"
    },
    {
      role: "Data Cleaning and Analysis",
      project: "Indonesian Adolescent Health Study",
      funder: "Neys van Hoogstraten, the Netherlands",
      period: "2021"
    }
  ],

  /* ---------------------------------------------------------------
     5. PENGAJARAN (Teaching)
  ----------------------------------------------------------------*/
  teaching: [
    {
      role: "Lecturer",
      description: "Epidemiology and biostatistics courses for medical students and graduate public health students",
      institution: "Universitas Gadjah Mada",
      period: "2021–Now"
    },
    {
      role: "Teaching Assistant",
      description: "Epidemiology course for graduate public health students",
      institution: "Universitas Gadjah Mada",
      period: "2021–Now"
    },
    {
      role: "Teaching Assistant",
      description: "Biostatistics course for graduate public health students",
      institution: "Universitas Gadjah Mada",
      period: "2021–Now"
    }
  ],

  /* ---------------------------------------------------------------
     6. PELATIHAN (Training)
  ----------------------------------------------------------------*/
  training: [
    {
      title: "Introduction to Mathematical Models of the Epidemiology and Control of Infectious Diseases",
      institution: "Imperial College London",
      period: "2025"
    },
    {
      title: "Sampling of Population",
      institution: "Columbia University",
      period: "2020"
    }
  ],

  /* ---------------------------------------------------------------
     7. KEANGGOTAAN (Membership)
  ----------------------------------------------------------------*/
  membership: [
    {
      name: "Measles Analytics Hub",
      period: "2025"
    }
  ],

  /* ---------------------------------------------------------------
     8. PENGHARGAAN (Awards)
  ----------------------------------------------------------------*/
  awards: [
    {
      title: "IBM Call for Code Spot Challenge: Mental Health in a Time of Crisis, Runner Up (Team Rinjani)",
      period: "2021"
    },
    {
      title: "Episummer Columbia University Scholarship: Sampling of Population",
      period: "2020"
    },
    {
      title: "Fulbright Indonesia Research Science and Technology (First), Master's Degree Program",
      period: "2019–2021"
    }
  ],

  /* ---------------------------------------------------------------
     9. KEAHLIAN (Skills)
  ----------------------------------------------------------------*/
  skills: {
    technical: [
      "Data management and statistical programming",
      "Epidemiologic study design and causal inference",
      "Biostatistical and mathematical modeling for infectious disease",
      "Machine learning and predictive analytics",
      "Spatial epidemiology",
      "Data visualization and scientific communication",
      "Data mining and health informatics"
    ],
    software: [
      "R", "Stata", "SPSS", "SAS", "Tableau", "ArcGIS", "QGIS",
      "Open Data Kit (ODK)", "REDCap"
    ],
    languages: [
      { name: "Indonesian", level: "Native" },
      { name: "English", level: "Advanced" }
    ]
  },

  /* ---------------------------------------------------------------
     10. PUBLIKASI
     Kalau ada link (DOI/URL) artikelnya, isi field "link". Kalau
     belum ada, biarkan kosong dua tanda kutip "".
  ----------------------------------------------------------------*/
  publications: [
    {
      title: "The Associations of Social Determinants and Medical Conditions With Edentulism in Indonesia's Aging Population",
      journal: "Gerodontology",
      year: "2025",
      link: ""
    },
    {
      title: "Harnessing E-Claim Data for Research: Building a Sustainable and Ethical Ecosystem in Gadjah Mada Academic Health System, Indonesia",
      journal: "Studies in Health Technology and Informatics",
      year: "2025",
      link: ""
    },
    {
      title: "Sleep Quality, Depression, and the Risk of Anaemia in Adolescents Aged 10–19 Years During One Year of the COVID-19 Pandemic in Indonesia",
      journal: "Stress and Health",
      year: "2025",
      link: ""
    },
    {
      title: "Food Insecurity and BMI Are Associated With Depressive Symptoms Among Adolescents in Yogyakarta Province, Indonesia, During the COVID-19 Pandemic: A 1-Year Longitudinal Study",
      journal: "British Journal of Nutrition",
      year: "2024",
      link: ""
    },
    {
      title: "COVID-19 Vaccination Booster Uptake Is Related to End of Pandemic Perception: Population-Based Survey in Four Provinces in Indonesia",
      journal: "medRxiv",
      year: "2024",
      link: ""
    },
    {
      title: "Analyzing Primary Healthcare Governance in Indonesia: Perspectives of Community Health Workers",
      journal: "Cureus",
      year: "2024",
      link: ""
    },
    {
      title: "The Ten-Years Trend of Dengue Research in Indonesia and South-East Asian Countries: A Bibliometric Analysis",
      journal: "Global Health Action",
      year: "2018",
      link: ""
    }
  ]

};
