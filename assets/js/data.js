/* File ini dikelola lewat admin.html dan diperbarui otomatis dari PDF CV
   (scripts/cv_pdf_to_data.py). Bisa juga diedit manual, asal formatnya tetap
   objek JavaScript yang valid (teks pakai tanda kutip dua, seperti JSON). */

const CV_DATA = {
  "profile": {
    "name": "Ahmad Watsiq Maula",
    "nickname": "Wawa",
    "credentials": "MD, MPH",
    "role": "Lecturer & Researcher in Epidemiology",
    "department": "Department of Biostatistics, Epidemiology, and Population Health",
    "institution": "Universitas Gadjah Mada",
    "location": "Yogyakarta, Indonesia",
    "tagline": "Epidemiologist focused on tuberculosis, measles, COVID-19 and other respiratory infections, with a growing interest in infectious disease modeling.",
    "email": "ahmad.watsiq.m@ugm.ac.id",
    "address": "Jalan Farmako, Sekip Utara, Sleman, Yogyakarta, Indonesia",
    "photo": "assets/img/profile.png",
    "cvFile": "",
    "social": {
      "googleScholar": "https://scholar.google.com/citations?user=PC85mAoAAAAJ&hl=en&oi=ao",
      "linkedin": "",
      "orcid": "https://orcid.org/0000-0003-1494-5403",
      "researchgate": "",
      "scopus": "https://www.scopus.com/authid/detail.uri?authorId=57203413835",
      "github": ""
    },
    "typedRoles": [
      "Epidemiologist",
      "Researcher",
      "Lecturer",
      "Data Analyst"
    ]
  },
  "about": {
    "bio": [
      "I am a lecturer and researcher in epidemiology at Universitas Gadjah Mada, Indonesia. My work spans three core activities: teaching, data analysis, and scientific writing for grants and manuscripts.",
      "My research focuses on tuberculosis, measles, COVID-19 and other respiratory infections, with a strong interest in social determinants of health and environmental and climate related disease dynamics, primarily at the national level in Indonesia.",
      "I am increasingly moving into infectious disease modeling, particularly hybrid approaches that embed mechanistic structure such as compartmental SIR and SEIR models into machine learning frameworks, including graph neural networks and Bayesian hierarchical models."
    ],
    "personal": [
      {
        "label": "Role",
        "value": "Lecturer and Researcher"
      },
      {
        "label": "Field",
        "value": "Public Health Epidemiology"
      },
      {
        "label": "Institution",
        "value": "Universitas Gadjah Mada"
      },
      {
        "label": "Location",
        "value": "Yogyakarta, Indonesia"
      },
      {
        "label": "Email",
        "value": "ahmad.watsiq.m@ugm.ac.id"
      },
      {
        "label": "Languages",
        "value": "Indonesian (native), English (advanced)"
      }
    ],
    "focusAreas": [
      {
        "label": "Tuberculosis",
        "icon": "lungs",
        "description": "Case notification, masculinity, and social determinants in TB control across Indonesia."
      },
      {
        "label": "Measles",
        "icon": "virus",
        "description": "Epidemiological modelling and analytics to strengthen measles control programs."
      },
      {
        "label": "COVID-19",
        "icon": "virus2",
        "description": "Vaccine effectiveness, serosurveillance, and pandemic impact studies in Indonesia."
      },
      {
        "label": "Respiratory Infections",
        "icon": "wind",
        "description": "Surveillance and burden studies of respiratory disease beyond COVID-19."
      },
      {
        "label": "Social Determinants of Health",
        "icon": "people",
        "description": "Situating disease patterns within socioeconomic, gender, and access-to-care contexts."
      },
      {
        "label": "Infectious Disease Modeling",
        "icon": "diagram-3",
        "description": "Hybrid mechanistic and machine learning models, including SIR/SEIR and graph neural networks."
      },
      {
        "label": "Spatial Epidemiology",
        "icon": "geo-alt",
        "description": "Geographic and spatial analysis of disease distribution using GIS tools."
      },
      {
        "label": "Biostatistics",
        "icon": "bar-chart-line",
        "description": "Statistical study design, causal inference, and data analysis for public health research."
      }
    ]
  },
  "education": [
    {
      "degree": "Master of Public Health - Epidemiology",
      "institution": "School of Public Health, the University of Illinois at Chicago",
      "location": "Illinois, United States",
      "period": "May 2021"
    },
    {
      "degree": "Doctor of Medicine (MD)",
      "institution": "Faculty of Medicine, Universitas Gadjah Mada",
      "location": "Yogyakarta, Indonesia",
      "period": "July 2015"
    },
    {
      "degree": "Bachelor of Medicine",
      "institution": "Faculty of Medicine, Universitas Gadjah Mada",
      "location": "Yogyakarta, Indonesia",
      "period": "September 2013"
    }
  ],
  "experience": [
    {
      "role": "Researcher",
      "project": "A Context-Adapted Quality Improvement Intervention in Peripartum Care: Rationalizing Prophylactic Antibiotic Use in Indonesia",
      "funder": "",
      "period": "2026",
      "text": "Researcher at A Context-Adapted Quality Improvement Intervention in Peripartum Care: Rationalizing Prophylactic Antibiotic Use in Indonesia"
    },
    {
      "role": "Researcher",
      "project": "Infectious Disease Outbreak Prediction System Using Extended Long Short-Term Memory (xLSTM)",
      "funder": "",
      "period": "2026",
      "text": "Researcher at Infectious Disease Outbreak Prediction System Using Extended Long Short-Term Memory (xLSTM)"
    },
    {
      "role": "Data manager and analyst",
      "project": "Wastewater Surveillance for Pandemic Prevention",
      "funder": "Gates Foundation and IOP",
      "period": "2025–2026",
      "text": "Data manager and analyst at Wastewater Surveillance for Pandemic Prevention (Funded by Gates Foundation and IOP)"
    },
    {
      "role": "Researcher",
      "project": "The Effect of Masculinity in Tuberculosis Case Notification in Bantul District",
      "funder": "Hibah Pengabdian FKKMK UGM",
      "period": "2025",
      "text": "Researcher at The Effect of Masculinity in Tuberculosis Case Notification in Bantul District (Funded by Hibah Pengabdian FKKMK UGM)"
    },
    {
      "role": "Consultant",
      "project": "Tuberculosis and Upper Respiratory Infection working group of Indonesia Ministry of Health (Data analysis and visualization)",
      "funder": "",
      "period": "2025",
      "text": "Consultant for Tuberculosis and Upper Respiratory Infection working group of Indonesia Ministry of Health (Data analysis and visualization)"
    },
    {
      "role": "Researcher",
      "project": "Synthetic Data Generated by Large Language Models for an Electronic Medical Record Simulator in Clinical Learning",
      "funder": "",
      "period": "2025",
      "text": "Researcher at Synthetic Data Generated by Large Language Models for an Electronic Medical Record Simulator in Clinical Learning"
    },
    {
      "role": "Researcher",
      "project": "Students' Attitude, Knowledge, and Skills towards AI Adoption and Use in Medicine: Online Survey of Indonesian Medical Students",
      "funder": "",
      "period": "2025",
      "text": "Researcher at Students' Attitude, Knowledge, and Skills towards AI Adoption and Use in Medicine: Online Survey of Indonesian Medical Students"
    },
    {
      "role": "Researcher (Epidemiologist)",
      "project": "Artificial Intelligence for Pandemic and Epidemic Preparedness Indonesia",
      "funder": "Global South AI4PEP/IDRC",
      "period": "2024–2025",
      "text": "Researcher (Epidemiologist) at Artificial Intelligence for Pandemic and Epidemic Preparedness Indonesia (Funded by Global South AI4PEP/IDRC)"
    },
    {
      "role": "Developer",
      "project": "Cross Border Malaria Dashboard Indonesia and Timor Leste",
      "funder": "APLMA",
      "period": "2024",
      "text": "Developer of Cross Border Malaria Dashboard Indonesia and Timor Leste (Funded by APLMA)"
    },
    {
      "role": "Data manager and analyst",
      "project": "COVID-19 Impact on Pregnancy Outcome",
      "funder": "WHO Indonesia",
      "period": "2024",
      "text": "Data manager and analyst at COVID-19 Impact on Pregnancy Outcome (Funded by WHO Indonesia)"
    },
    {
      "role": "Researcher",
      "project": "WHO Global Platform for Maternal and Newborn Health",
      "funder": "",
      "period": "2024",
      "text": "Researcher at WHO Global Platform for Maternal and Newborn Health"
    },
    {
      "role": "Researcher",
      "project": "Breathing Under Pressure: The Association of PM2.5 Air Pollution and Hospital Admissions for Cardiovascular and Respiratory Diseases in Daerah Istimewa Yogyakarta",
      "funder": "",
      "period": "2024",
      "text": "Researcher at Breathing Under Pressure: The Association of PM2.5 Air Pollution and Hospital Admissions for Cardiovascular and Respiratory Diseases in Daerah Istimewa Yogyakarta"
    },
    {
      "role": "Researcher",
      "project": "COVID-19 Vaccination Coverage in the Third Year of the Pandemic and Socio-demographic Disparities in Indonesia",
      "funder": "",
      "period": "2024",
      "text": "Researcher at COVID-19 Vaccination Coverage in the Third Year of the Pandemic and Socio-demographic Disparities in Indonesia"
    },
    {
      "role": "Data manager and analyst",
      "project": "Vaccine Effectiveness of COVID-19 Booster Study",
      "funder": "the CDC-United States",
      "period": "2023–2024",
      "text": "Data manager and analyst at Vaccine Effectiveness of COVID-19 Booster Study (Funded by the CDC-United States)"
    },
    {
      "role": "Consultant (modeler)",
      "project": "Measles Epidemiology Modelling Development (Save the Children Indonesia)",
      "funder": "",
      "period": "2023",
      "text": "Consultant (modeler) for Measles Epidemiology Modelling Development (Save the Children Indonesia)"
    },
    {
      "role": "Researcher",
      "project": "Measles Outbreak in Yogyakarta: Mathematical Analysis of Transmission Dynamic Model",
      "funder": "",
      "period": "2023",
      "text": "Researcher at Measles Outbreak in Yogyakarta: Mathematical Analysis of Transmission Dynamic Model"
    },
    {
      "role": "Public health expert",
      "project": "Development of Sistem Informasi Tuberkulosis Masterplan",
      "funder": "WHO",
      "period": "2023",
      "text": "Public health expert at Development of Sistem Informasi Tuberkulosis Masterplan (Funded by WHO)"
    },
    {
      "role": "Quantitative expert",
      "project": "Study on Childhood TB in Four High TB Burden Districts",
      "funder": "UNICEF",
      "period": "2022",
      "text": "Quantitative expert at Study on Childhood TB in Four High TB Burden Districts (Funded by UNICEF)"
    },
    {
      "role": "Data analysis consultant",
      "project": "WHO TDR",
      "funder": "",
      "period": "2021–2024",
      "text": "Data analysis consultant at WHO TDR"
    },
    {
      "role": "Researcher",
      "project": "Scoping Review and Bibliometric Analysis of COVID-19 in Indonesia",
      "funder": "WHO",
      "period": "2021–2022",
      "text": "Researcher on Scoping Review and Bibliometric Analysis of COVID-19 in Indonesia (Funded by WHO)"
    },
    {
      "role": "Data manager and analyst",
      "project": "serosurveillance COVID-19 Indonesia",
      "funder": "the CDC-United States",
      "period": "2021–2022",
      "text": "Data manager and analyst of serosurveillance COVID-19 Indonesia (Funded by the CDC-United States)"
    },
    {
      "role": "Researcher",
      "project": "The Utility of Student Interest in a Specific Program, Presentation in Professional Meetings, and Open Science Collaborative Writing in Mastering Health Management and Policy Tools in MPH Training",
      "funder": "",
      "period": "2021",
      "text": "Researcher at The Utility of Student Interest in a Specific Program, Presentation in Professional Meetings, and Open Science Collaborative Writing in Mastering Health Management and Policy Tools in MPH Training"
    },
    {
      "role": "Data cleaning and analysis",
      "project": "COVID-19 burial data from Bureau of Disaster Response Yogyakarta",
      "funder": "",
      "period": "2021",
      "text": "Data cleaning and analysis of COVID-19 burial data from Bureau of Disaster Response Yogyakarta"
    },
    {
      "role": "Data cleaning and analysis",
      "project": "Integrated Referral System (SISRUTE) Dr Sardjito Hospital Yogyakarta",
      "funder": "",
      "period": "2021",
      "text": "Data cleaning and analysis of Integrated Referral System (SISRUTE) Dr Sardjito Hospital Yogyakarta"
    },
    {
      "role": "Data cleaning and analysis",
      "project": "Indonesian Adolescent Health Study",
      "funder": "Neys van Hoogstraten, the Netherlands",
      "period": "2021",
      "text": "Data cleaning and analysis of Indonesian Adolescent Health Study (Funded by Neys van Hoogstraten, the Netherlands)"
    }
  ],
  "teaching": [
    {
      "role": "Lecturer (Asisten Ahli)",
      "description": "Epidemiology and biostatistics courses for medical students and graduate public health students",
      "institution": "Universitas Gadjah Mada",
      "period": "2021–Now",
      "text": "Lecturer (Asisten Ahli) on epidemiology and biostatistics courses for medical students and graduate public health students (Universitas Gadjah Mada)",
      "details": [
        "Graduate public health: Biostatistics I; Epidemiology I and II; Statistical Analysis in Epidemiology; Data Visualization; Database Management for Research and Public Health; Systematic Review, Meta-analysis and Other Review Designs; Design, Conduct, and Analysis of Observational Studies and of Clinical Trials; Secondary Data Analysis; Public Health Surveillance; Outbreak Investigation I and II; Pandemic Preparedness; Communicable and Noncommunicable Disease Epidemiology; Field Epidemiology Internship",
        "Medicine: Public Health Sciences; Evidence-Based Medicine and Critical Appraisal; Clinical Epidemiology; Research Methodology; Health Promotion and Disease Prevention; integrated clinical blocks"
      ]
    },
    {
      "role": "Teaching assistant",
      "description": "Epidemiology course for graduate public health students",
      "institution": "Universitas Gadjah Mada",
      "period": "2021–Now",
      "text": "Teaching assistant on epidemiology course for graduate public health students (Universitas Gadjah Mada)",
      "details": []
    },
    {
      "role": "Teaching assistant",
      "description": "Biostatistics course for graduate public health students",
      "institution": "Universitas Gadjah Mada",
      "period": "2021–Now",
      "text": "Teaching assistant on biostatistics course for graduate public health students (Universitas Gadjah Mada)",
      "details": []
    }
  ],
  "training": [
    {
      "title": "Introduction to Mathematical Models of the Epidemiology and Control of Infectious Diseases",
      "institution": "Imperial College London",
      "period": "2025"
    },
    {
      "title": "Modelling and Analysis of Serological Data: An Introductory Short Course",
      "institution": "Imperial College London and OUCRU Vietnam",
      "period": "2025"
    },
    {
      "title": "Sampling of Population",
      "institution": "Columbia University",
      "period": "2020"
    }
  ],
  "membership": [
    {
      "name": "MIDSEA (Modelling Infectious Diseases in South East Asia)",
      "period": "2026"
    },
    {
      "name": "INDEMIC (Indonesia Infectious Disease Modelling Community)",
      "period": "2026"
    },
    {
      "name": "Measles Analytics Hub",
      "period": "2025"
    }
  ],
  "awards": [
    {
      "title": "IBM Call for Code Spot Challenge: Mental health in a time of crisis, Runner up (Team Rinjani)",
      "period": "2021"
    },
    {
      "title": "Episummer Columbia University Scholarship: Sampling of Population",
      "period": "2020"
    },
    {
      "title": "Fulbright Indonesia Research Science and Technology (First) Master's Degree Program",
      "period": "2019–2021"
    }
  ],
  "skills": {
    "technical": [
      "Advanced data management and statistical programming",
      "Epidemiologic study design and causal inference methods",
      "Biostatistical and mathematical modeling for infectious disease and public health outcomes",
      "Machine learning and predictive analytics",
      "Spatial epidemiology",
      "Data visualization and scientific communication",
      "Data mining and health informatics tools"
    ],
    "software": [
      "R",
      "Stata",
      "SPSS",
      "SAS",
      "Tableau",
      "ArcGIS",
      "QGIS",
      "Open Data Kit (ODK)",
      "REDCap"
    ],
    "languages": [
      {
        "name": "Indonesian",
        "level": "Native"
      },
      {
        "name": "English",
        "level": "Advanced"
      }
    ]
  },
  "publications": [
    {
      "title": "Mobility and malaria incidence in Indonesia's low-endemic areas during the COVID-19 period",
      "authors": "Arisanti RR, Maula AW, Ahmad RA, Utarini A",
      "journal": "Malaria Journal",
      "journalAbbr": "Malar J",
      "year": "2026",
      "volume": "25",
      "issue": "1",
      "pages": "274",
      "doi": "10.1186/s12936-026-05945-6",
      "link": ""
    },
    {
      "title": "Higher cardio-ankle vascular index is associated with exercise intolerance in chronic heart failure",
      "authors": "Laksneri EP, Maula AW, Hariawan H, Hartopo AB",
      "journal": "International Journal of Angiology",
      "journalAbbr": "Int J Angiol",
      "year": "2026",
      "volume": "",
      "issue": "",
      "pages": "",
      "doi": "10.1055/a-2862-0625",
      "link": ""
    },
    {
      "title": "Global trends in using different types of child growth charts in published articles (2007-2022): a bibliometric analysis and scoping review",
      "authors": "Riyanto S, Oktaria V, Maula AW, Ichsani SIF, Julia M",
      "journal": "Nutrition Reviews",
      "journalAbbr": "Nutr Rev",
      "year": "2026",
      "volume": "84",
      "issue": "11",
      "pages": "2422-33",
      "doi": "10.1093/nutrit/nuaf256",
      "link": ""
    },
    {
      "title": "The associations of social determinants and medical conditions with edentulism in Indonesia's aging population",
      "authors": "Arini M, Maula AW, Aulia RK, Darajati RP, Yuan JCC, Sukotjo C",
      "journal": "Gerodontology",
      "journalAbbr": "Gerodontology",
      "year": "2026",
      "volume": "43",
      "issue": "1",
      "pages": "93-102",
      "doi": "10.1111/ger.70020",
      "link": ""
    },
    {
      "title": "Durability of protection of ancestral-strain COVID-19 third- and fourth-dose vaccine boosters against Omicron XBB/XBB.1 and JN.1 symptomatic infection, hospitalisation and mortality in Indonesian adults (2023-2024): a test-negative case-control study",
      "authors": "Wiratama BS, Oktaria V, Indrihutami K, Hardhantyo M, Maula AW, Djasri H, et al",
      "journal": "The Lancet Regional Health - Southeast Asia",
      "journalAbbr": "Lancet Reg Health Southeast Asia",
      "year": "2025",
      "volume": "42",
      "issue": "",
      "pages": "100689",
      "doi": "10.1016/j.lansea.2025.100689",
      "link": ""
    },
    {
      "title": "Sleep quality, depression, and the risk of anaemia in adolescents aged 10-19 years during one year of the COVID-19 pandemic in Indonesia",
      "authors": "Asrullah M, Maula AW, Frans SO, Dewi SL, L'Hoir M, Feskens EJM, et al",
      "journal": "Stress and Health",
      "journalAbbr": "Stress Health",
      "year": "2025",
      "volume": "41",
      "issue": "3",
      "pages": "e70046",
      "doi": "10.1002/smi.70046",
      "link": ""
    },
    {
      "title": "Food insecurity and BMI are associated with depressive symptoms among adolescents in Yogyakarta province, Indonesia, during the COVID-19 pandemic: a 1-year longitudinal study",
      "authors": "Asrullah M, Maula AW, Dewi SL, Helmyati S, Melse-Boonstra A",
      "journal": "British Journal of Nutrition",
      "journalAbbr": "Br J Nutr",
      "year": "2024",
      "volume": "",
      "issue": "",
      "pages": "",
      "doi": "10.1017/s0007114524003027",
      "link": ""
    },
    {
      "title": "Analyzing primary healthcare governance in Indonesia: perspectives of community health workers",
      "authors": "Hasanbasri M, Maula AW, Wiratama BS, Espressivo A, Marthias T",
      "journal": "Cureus",
      "journalAbbr": "Cureus",
      "year": "2024",
      "volume": "",
      "issue": "",
      "pages": "",
      "doi": "10.7759/cureus.56099",
      "link": ""
    },
    {
      "title": "Design and prototype of TOMO: an app for improving drug resistant TB treatment adherence",
      "authors": "Fuad A, Herwanto GB, Pertiwi AAP, Wahyuningtias SD, Harsini H, Maula AW, et al",
      "journal": "F1000Research",
      "journalAbbr": "F1000Res",
      "year": "2021",
      "volume": "10",
      "issue": "",
      "pages": "983",
      "doi": "10.12688/f1000research.67212.1",
      "link": ""
    },
    {
      "title": "Ten-years trend of dengue research in Indonesia and South-east Asian countries: a bibliometric analysis",
      "authors": "Maula AW, Fuad A, Utarini A",
      "journal": "Global Health Action",
      "journalAbbr": "Glob Health Action",
      "year": "2018",
      "volume": "11",
      "issue": "1",
      "pages": "1504398",
      "doi": "10.1080/16549716.2018.1504398",
      "link": ""
    }
  ],
  "communityService": [
    {
      "title": "Mainstreaming Masculinity in Tuberculosis Case Management in Collaboration with Private Companies in Bantul District",
      "period": "2026"
    },
    {
      "title": "Optimizing Infographic-Based Data Analysis and Visualization to Strengthen Decision Making and Policy Formulation for Noncommunicable and Communicable Disease Control among Surveillance Officers in Five Districts/Cities of D.I. Yogyakarta",
      "period": "2025"
    },
    {
      "title": "Strengthening Food Safety among Surveillance and Environmental Health Staff of Puskesmas, District Health Offices, and Food Handlers to Respond to and Prevent Food Poisoning Outbreaks in Sleman and Bantul Districts",
      "period": "2025"
    },
    {
      "title": "Training on Scientific Communication for Infectious Diseases and Introduction to R for Epidemiological Analysis",
      "period": "2024"
    },
    {
      "title": "Strengthening Data Analysis and Data-Driven Policy Formulation among Surveillance Officers for the Control of Outbreak-Prone Diseases in D.I. Yogyakarta",
      "period": "2024"
    },
    {
      "title": "Training on Advanced Microsoft Excel and Best Practice in Presenting Analysis",
      "period": "2023"
    },
    {
      "title": "Workshop on Rapid Risk Assessment of Emerging Infectious Disease",
      "period": "2023"
    },
    {
      "title": "Technical Assistance Team for the Bureau of Planning and Budgeting (Roren), Ministry of Health, Melawi District, West Kalimantan",
      "period": "2022"
    }
  ],
  "intellectualProperty": [
    {
      "title": "Electronic Medical Record for Students (EMRS), national copyright",
      "period": "2025"
    },
    {
      "title": "Hospital Claims Data De-identification Software (AHS E-Klaim Deidentifier), national copyright",
      "period": "2022"
    }
  ],
  "meta": {
    "cvSource": "",
    "cvUpdated": "15 October 2026"
  }
};
