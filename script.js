document.addEventListener("DOMContentLoaded", () => {
  const tableBody = document.getElementById("table-body");
  const searchBox = document.getElementById("searchBox");
  const headers = document.querySelectorAll("#opp-table th");

  if (!tableBody) return;


  // ============================================================
  // AFTER 3RD YEAR PROGRAMS
  // ============================================================

  const projects3 = [
    {
      name: "Aalto AScI International Summer Research Programme (2027)",
      university: "Aalto University",
      country: "Finland",
      location: "Espoo",
      reg_start: "2027-01-07",
      reg_end: "2027-01-31T23:59:00+02:00",
      deadline_label: "2027-01-31, 11:59 p.m. Finland time (2027-02-01, 3:29 a.m. IST)",
      program_label: "June–August 2027 · 12 weeks onsite · dates agreed with the host group",
      reco: 1,
      details: "Paid full-time research in Otaniemi. Open to bachelor’s and master’s students worldwide, with some projects open to PhD students. Salary starts at €2,000 per month, with a €400 travel bonus from within Europe or €800 from outside Europe. Rank up to three projects in one application. The host group may consider May–July availability.",
      link: "https://www.aalto.fi/en/aalto-university-science-institute-asci/how-to-apply-for-the-asci-international-summer-research-programme"
    },

    {
      name: "International Summer Lab Project",
      university: "Peking University",
      country: "China",
      location: "Beijing",
      reg_start: "2027-04-01",
      reg_end: "2027-04-30",
      deadline_label: "2027-04-30 (annual schedule)",
      program_label: "Summer 2027 · dates set in admission notice",
      reco: 2,
      details: "Short-term science and engineering research for non-Chinese citizens aged 18–45 who are undergraduates, graduate students, postdocs, or full-time researchers at universities outside China. Contact a PKU professor in March–April and obtain preliminary agreement before applying online. Supporting materials must arrive by May 15 under the annual schedule. Application and tuition fees are waived. Housing is subject to availability.",
      link: "https://isd.pku.edu.cn/en/further_detail.php?tag=summer_lab"
    },

    {
      name: "Summer Research Internship",
      university: "Westlake University",
      country: "China",
      location: "Hangzhou",
      reg_start: null,
      reg_end: null,
      deadline_label: "2027 dates pending",
      program_label: "One month (2026 cycle)",
      reco: "TBA",
      details: "The 2026 cycle offered research in science, engineering, life sciences, and medicine for international undergraduates, graduate students, and recent bachelor’s or master’s graduates. The 2026 package included waived application and program fees, free on-campus housing, and RMB 1,760 for the full program. Participants covered travel, visa, meals, and health insurance. Check the official page for the 2027 terms.",
      link: "https://en.westlake.edu.cn/admissions/summer_sessions/summer_graduate_research_internship/"
    },

    {
      name: "Rockefeller SURF (Summer Undergraduate Research Fellowship)",
      university: "Rockefeller University",
      country: "United States",
      reg_start: "2026-12-01",
      reg_end: "2027-02-01",
      prog_start: "2027-06-01",
      prog_end: "2027-08-07",
      reco: 2,
      link: "https://www.rockefeller.edu/surf/"
    },

    {
      name: "Taiwan International Internship Program (TIIP 2027)",
      university: "Academia Sinica",
      country: "Taiwan",
      location: "Taipei",
      reg_start: "2026-12-28T00:00:00+08:00",
      opening_label: "2026-12-28, midnight Taiwan time (2026-12-27, 9:30 p.m. IST)",
      reg_end: "2027-01-15T23:59:00+08:00",
      deadline_label: "2027-01-15, 11:59 p.m. Taiwan time (9:29 p.m. IST)",
      prog_start: "2027-05-01",
      program_label: "Two months onsite · 1 May–30 Jun, 1 Jun–31 Jul, or 1 Jul–31 Aug 2027",
      reco: 2,
      details: "Open to non-Taiwanese undergraduates in the final one or two years whose degrees will be conferred in 2027 or 2028, as well as eligible master’s students and degree holders. NT$30,000 per month before tax, partial economy airfare reimbursement up to NT$15,000, and paid housing available. Select one host mentor and submit a CV, statement of purpose, and official transcript. Two referees submit directly. A passport number is required. No application fee.",
      link: "https://tigpsip.apps.sinica.edu.tw/index.php"
    },

    {
      name: "HKU CDS Research Internship Programme",
      university: "University of Hong Kong",
      country: "Hong Kong",
      reg_start: "2027-01-01",
      reg_end: "2027-05-31",
      prog_start: "2027-07-19",
      prog_end: "2027-08-31",
      reco: 0,
      link: "https://www.cds.hku.hk/rintern/index.html"
    },

    {
      name: "FuSEP Summer Research Program",
      university: "University of Science and Technology of China (USTC)",
      country: "China",
      reg_start: "2027-01-01",
      reg_end: "2027-03-22",
      prog_start: "2027-06-22",
      prog_end: "2027-07-30",
      reco: 1,
      link: "https://fusep.ustc.edu.cn/fusep/"
    },

    {
      name: "ISTA Scientific Internship (Year-Round)",
      university: "Institute of Science and Technology Austria",
      country: "Austria",
      reg_start: "2027-01-01",
      reg_end: "2027-12-31",
      prog_start: "Flexible",
      prog_end: "Flexible",
      reco: 0,
      link: "https://phd.ista.ac.at/scientific-internships/"
    },

    {
      name: "Warwick SRE (Summer Research Experience)",
      university: "University of Warwick",
      country: "United Kingdom",
      reg_start: "2027-01-01",
      reg_end: "2027-03-22",
      prog_start: "2027-07-13",
      prog_end: "2027-09-04",
      reco: 0,
      link: "https://warwick.ac.uk/"
    },

    {
      name: "GIST Global Intern Program (GIP)",
      university: "Gwangju Institute of Science and Technology",
      country: "South Korea",
      reg_start: "2027-02-02",
      reg_end: "2027-02-27",
      prog_start: "2027-06-01",
      prog_end: "2027-07-31",
      reco: 1,
      link: "https://ipa.gist.ac.kr/ipa/html/sub03/030101.html"
    },

    {
      name: "ETH Zurich Summer Research Fellowship",
      university: "ETH Zurich",
      country: "Switzerland",
      reg_start: "2026-11-01",
      reg_end: "2026-12-16",
      prog_start: "2027-07-01",
      prog_end: "2027-08-31",
      reco: 0,
      link: "https://inf.ethz.ch/studies/summer-research-fellowship.html"
    },

        {
      name: "Yale BDSY (Big Data Summer Immersion)",
      university: "Yale University",
      country: "United States",
      reg_start: "2026-11-01",
      reg_end: "2027-02-01",
      prog_start: "2027-06-14",
      prog_end: "2027-07-23",
      reco: 2,
      link: "https://www.bdsy.org/"
    },
    {
      name: "Michigan BDSI (Big Data Summer Institute)",
      university: "University of Michigan",
      country: "United States",
      reg_start: "2026-11-01",
      reg_end: "2027-02-01",
      prog_start: "2027-06-14",
      prog_end: "2027-07-23",
      reco: 2,
      link: "https://sph.umich.edu/bdsi/"
    },
        {
      name: "Florida Summer Institute in Biostatistics and Data Science (SIBDS)",
      university: "Florida Atlantic University",
      country: "United States",
      reg_start: "2026-12-15",
      reg_end: "2027-03-13",
      prog_start: "2027-05-18",
      prog_end: "2027-06-26",
      reco: 2,
      link: "https://www.fau.edu/research/cores/biostatistics-core/fl-summer-institute-biostatistics-data-science-program-2026/"
    },
    {
      name: "Duke Supporting Undergraduate Research Experiences (SURE)",
      university: "Duke University",
      country: "United States",
      reg_start: "2027-01-01",
      reg_end: "2027-02-01",
      prog_start: "2027-05-18",
      prog_end: "2027-07-24",
      reco: 1,
      link: "https://ctsi.duke.edu/duke-supporting-undergraduate-research-experiences-sure-program-2026"
    }
    
  ];


  // ============================================================
  // AFTER 2ND YEAR PROGRAMS
  // ============================================================

  const projects2 = [
    {
      name: "Vienna BioCenter Summer School (Open Program 2027)",
      university: "Vienna BioCenter",
      country: "Austria",
      location: "Vienna",
      reg_start: "2026-11-17",
      reg_end: "2027-01-11T23:00:00+01:00",
      deadline_label: "11 Jan 2027, 11 p.m. CET (12 Jan, 3:30 a.m. IST)",
      prog_start: "2027-07-01",
      prog_end: "2027-08-31",
      program_label: "1 Jul–31 Aug 2027 · full attendance required",
      reco: "Not listed",
      details: "Conditional fit after year 2: at least two full years completed by 30 June and still enrolled when the program starts. Computational applicants need work connected to molecular or cellular biology and at least three months of relevant research experience before applying. A statistics degree with a single-cell genomics project may qualify; confirm subject fit if uncertain. The Open Program has no country restriction. Your expected May 2027 graduation makes you ineligible unless still enrolled in a further degree by 1 July. Funding includes accommodation, about €820 net/month, travel reimbursement, visa costs, transport and medical insurance. Submit both application parts. Talents for Future does not list India among eligible countries.",
      link: "https://training.vbc.ac.at/how-to-apply/"
    },

    {
      name: "NUS Amgen Scholars Program",
      university: "National University of Singapore",
      country: "Singapore",
      reg_start: "2026-11-01",
      reg_end: "2027-02-01T18:00:00+08:00",
      deadline_label: "2027-02-01, 6:00 p.m. SGT (3:30 p.m. IST)",
      prog_start: "2027-05-31",
      prog_end: "2027-08-05",
      program_label: "31 May–30 July in Singapore · 3–5 August symposium in Kyoto",
      reco: 2,
      details: "Full-time biomedical or biotechnology research for eligible undergraduates at Asian universities. Scholars must return to undergraduate studies for at least one semester or quarter after the programme. Full attendance, including the Kyoto symposium, is required.",
      link: "https://www.dbs.nus.edu.sg/outreach/amgen-scholars-program/"
    },

    {
      name: "CPRIT CURE Summer Undergraduate Research Program",
      university: "UT MD Anderson Cancer Center",
      country: "United States",
      location: "Houston",
      reg_start: "2026-11-16",
      reg_end: "2027-01-13T23:59:00-06:00",
      deadline_label: "2027-01-13, 11:59 p.m. CST (2027-01-14, 11:29 a.m. IST)",
      prog_start: "2027-06-07",
      prog_end: "2027-08-13",
      reco: 2,
      details: "Ten weeks of paid, full-time, on-site cancer research. For undergraduates in good academic standing who have completed their first, second, or third year by June 2027, including eligible fifth-year seniors returning in fall 2027. Students completing a three-year degree before the program should confirm eligibility with MD Anderson. International participants need valid J-1, F-1, or H-1B status throughout the program. MD Anderson does not sponsor visas. Up to US$7,600 before deductions. Housing and travel are paid from the stipend.",
      link: "https://www.mdanderson.org/education-training/research-training/early-career-pathway-programs/summer-research-programs/programs/cprit-cure.html"
    },

    {
      name: "University of Tokyo Research Internship Program (UTRIP 2027)",
      university: "The University of Tokyo",
      country: "Japan",
      location: "Tokyo",
      reg_start: "2026-11-12",
      reg_end: "2026-12-25T17:00:00+09:00",
      deadline_label: "2026-12-25, 5:00 p.m. JST (1:30 p.m. IST)",
      prog_start: "2027-06-23",
      prog_end: "2027-08-03",
      reco: 1,
      details: "Six weeks of full-time research. Applicants in natural science or a related field must have completed a full year of undergraduate study and return to a bachelor’s program (or bachelor’s-equivalent year of an integrated program) outside Japan afterward. One professor recommendation is due at the same time. No program or accommodation fees.",
      link: "https://www.s.u-tokyo.ac.jp/en/utrip/apply-now/index.html"
    },

    {
  name: "ICTS - S. N. Bhatt Memorial Excellence Fellowship Program",
  university: "International Centre for Theoretical Sciences (ICTS-TIFR)",
  country: "India",
  reg_start: "2026-11-01",
  reg_end: "2026-12-20",
  prog_start: "2027-05-15",
  prog_end: "2027-07-15",
  reco: 2,
  link: "https://www.icts.res.in/academic/summer-research-program"
    },

    {
  name: "JNCASR Summer Research Fellowship Programme (SRFP)",
  university: "Jawaharlal Nehru Centre for Advanced Scientific Research (JNCASR)",
  country: "India",
  reg_start: "2026-12-22",
  reg_end: "2027-01-31",
  prog_start: "2027-05-01",
  prog_end: "2027-06-30",
  reco: 1,
  link: "https://www.jncasr.ac.in/academic/fandeprogrammes/srfp"
},

    {
  name: "Science Academies Summer Research Fellowship Programme",
  university: "Indian Academy of Sciences / Indian National Science Academy / The National Academy of Sciences, India",
  country: "India",
  reg_start: "2026-10-01",
  reg_end: "2027-01-31",
  prog_start: "Flexible",
  prog_end: "Flexible",
  reco: 1,
  link: "https://webjapps.ias.ac.in/fellowship2027/index.html"
},


    {
  name: "SURGE 2026",
  university: "Indian Institute of Technology Kanpur",
  country: "India",
  reg_start: "2027-02-02",
  reg_end: "2027-02-22",
  prog_start: "2027-05-11",
  prog_end: "2027-07-10",
  reco: 2,
  link: "https://surge.iitk.ac.in/"
    },



    {
  name: "IMSc Summer Research Programme",
  university: "Institute of Mathematical Sciences (IMSc), Chennai",
  country: "India",
  reg_start: "2026-11-01",
  reg_end: "2027-02-01",
  prog_start: "2027-05-01",
  prog_end: "2027-07-31",
  reco: 2,
  link: "https://www.imsc.res.in/summer_research_programme"
},

    {
  name: "External Summer Research / Project with Prof. Manjunath Krishnapur",
  university: "Indian Institute of Science (IISc), Bengaluru",
  country: "India",
  reg_start: "2026-11-01",
  reg_end: "2026-12-31",
  prog_start: "2027-05-01",
  prog_end: "2027-07-31",
  reco: 0,
  link: "https://math.iisc.ac.in/~manju/"
},


    {
  name: "IIIT-Delhi Summer Internship",
  university: "Indraprastha Institute of Information Technology Delhi (IIIT-Delhi)",
  country: "India",
  reg_start: "2027-02-18",
  reg_end: "2027-03-15",
  prog_start: "2027-05-11",
  prog_end: "2027-07-07",
  reco: 0,
  link: "https://iiitd.ac.in/placement/summer-internships"
},


    {
  name: "TIFR-CAM Summer Student Research Programme (SSRP)",
  university: "TIFR Centre for Applicable Mathematics (TIFR-CAM)",
  country: "India",
  reg_start: "2026-11-01",
  reg_end: "2027-03-29",
  prog_start: "2027-05-15",
  prog_end: "2027-07-31",
  reco: 1,
  link: "https://career.tifrbng.res.in/ssrp"
}
    
    // Add your actual 2nd-year programs here
  ];

// ============================================================
// SELECT DATASET BASED ON PAGE
// ============================================================

const opportunityLevel = document.body.dataset.opportunityLevel;

let projects;

if (opportunityLevel === "2") {
  projects = projects2;
} else if (opportunityLevel === "3") {
  projects = projects3;
} else {
  projects = projects3;
}
  


  // ============================================================
  // TABLE STATE
  // ============================================================

  let currentData = [...projects];

  let sortState = {
    column: null,
    asc: true
  };


  // ============================================================
  // DAYS LEFT
  // ============================================================

  function getDaysLeft(dateStr) {
    if (!dateStr) return null;

    const today = new Date();
    const endDate = new Date(dateStr);
    if (dateStr.includes("T") && endDate < today) return -1;

    return Math.ceil(
      (endDate - today) / (1000 * 60 * 60 * 24)
    );
  }


  // ============================================================
  // RENDER TABLE
  // ============================================================

  function renderTable(data) {

    tableBody.innerHTML = "";

    data.forEach(p => {

      const daysLeft = getDaysLeft(p.reg_end);

      const row = document.createElement("tr");


      // Highlight deadlines within 7 days

      if (daysLeft !== null && daysLeft <= 7 && daysLeft >= 0) {

        row.style.backgroundColor = "#2a1a1a";
        row.style.borderLeft = "3px solid #ff4d4d";

      }


      row.innerHTML = `
        <td>
          ${p.name}
          ${p.details ? `<details><summary>Eligibility &amp; details</summary><p>${p.details}</p></details>` : ""}
        </td>

        <td>${p.university}</td>

        <td>${p.location ? `${p.location}, ` : ""}${p.country}</td>

        <td>${p.opening_label ?? p.reg_start ?? "TBA"}</td>

        <td>${p.deadline_label ?? p.reg_end}</td>

        <td>${p.program_label ?? `${p.prog_start} → ${p.prog_end}`}</td>

        <td>${p.reco}</td>

        <td>
          ${daysLeft === null ? "TBA" : daysLeft >= 0 ? daysLeft + " days" : "Closed"}
        </td>

        <td>
          <a href="${p.link}" target="_blank">
            View
          </a>
        </td>
      `;


      tableBody.appendChild(row);

    });

  }


  // ============================================================
  // SEARCH / FILTER
  // ============================================================

  if (searchBox) {

    searchBox.addEventListener("input", () => {

      const value = searchBox.value.toLowerCase().trim();


      currentData = projects.filter(p =>

        p.name.toLowerCase().includes(value) ||

        p.university.toLowerCase().includes(value) ||

        p.country.toLowerCase().includes(value)

      );


      renderTable(currentData);

    });

  }


  // ============================================================
  // SORTING
  // ============================================================

  headers.forEach((th, index) => {

    // Do not sort the Link column

    if (index === 8) return;


    th.addEventListener("click", () => {

      // Remove previous sorting indicators

      headers.forEach(h =>
        h.classList.remove(
          "sorted-asc",
          "sorted-desc"
        )
      );


      // Toggle sorting direction

      if (sortState.column === index) {

        sortState.asc = !sortState.asc;

      } else {

        sortState.column = index;
        sortState.asc = true;

      }


      // Add sorting indicator

      th.classList.add(
        sortState.asc
          ? "sorted-asc"
          : "sorted-desc"
      );


      // Sort data

      currentData.sort((a, b) => {

        let valA;
        let valB;


        switch (index) {

          // Name

          case 0:
            valA = a.name.toLowerCase();
            valB = b.name.toLowerCase();
            break;


          // University

          case 1:
            valA = a.university.toLowerCase();
            valB = b.university.toLowerCase();
            break;


          // Country

          case 2:
            valA = a.country.toLowerCase();
            valB = b.country.toLowerCase();
            break;


          // Registration Start

          case 3:
            valA = a.reg_start ? new Date(a.reg_start) : Infinity;
            valB = b.reg_start ? new Date(b.reg_start) : Infinity;
            break;


          // Registration End

          case 4:
            valA = a.reg_end ? new Date(a.reg_end) : Infinity;
            valB = b.reg_end ? new Date(b.reg_end) : Infinity;
            break;


          // Program Start

          case 5:

            // Handle "Flexible"

            if (!a.prog_start || a.prog_start === "Flexible") {
              valA = Infinity;
            } else {
              valA = new Date(a.prog_start);
            }

            if (!b.prog_start || b.prog_start === "Flexible") {
              valB = Infinity;
            } else {
              valB = new Date(b.prog_start);
            }

            break;


          // Recommendation

          case 6:
            valA = typeof a.reco === "number" ? a.reco : Infinity;
            valB = typeof b.reco === "number" ? b.reco : Infinity;
            break;


          // Days Left

          case 7:
            valA = getDaysLeft(a.reg_end) ?? Infinity;
            valB = getDaysLeft(b.reg_end) ?? Infinity;
            break;

        }


        if (valA < valB) {
          return sortState.asc ? -1 : 1;
        }


        if (valA > valB) {
          return sortState.asc ? 1 : -1;
        }


        return 0;

      });


      renderTable(currentData);

    });

  });


  // ============================================================
  // INITIAL AUTO SORT
  // ============================================================

  currentData.sort(
    (a, b) =>
      (getDaysLeft(a.reg_end) ?? Infinity) -
      (getDaysLeft(b.reg_end) ?? Infinity)
  );


  // ============================================================
  // INITIAL RENDER
  // ============================================================

  renderTable(currentData);

});
