// CV content is stored as data so it is easy to update.
const cvData = {
  skills: [
    ["Multi-Destination Counseling","Guiding students through suitable study destinations, programs, and admission pathways."],
    ["Student Career Counseling","Personalized guidance based on academic background, interests, and future career goals."],
    ["International University Admissions","University selection, application processes, and admission requirements."],
    ["Study Abroad Planning","Managing the student journey from initial counseling to enrollment and overseas transition."],
    ["Market & Career Trend Analysis","Researching industry trends, job opportunities, and market demands."],
    ["Data-Based Career Recommendations","Using available career and employment insights to suggest suitable pathways."],
    ["Student Relationship Management","Building strong relationships through communication, support, and follow-up."],
    ["Communication & Presentation","Delivering clear guidance, presentations, and counseling sessions."],
    ["Visa Guidance & Interview Preparation","Assisting with visa documentation, interview preparation, and confidence-building."]
  ],
  experience: [
    {
      role:"Multi-Destination Counsellor", company:"Goreto Educational Consultancy", place:"Nepal",
      date:"March 2024 – Present",
      points:[
        "Provide counseling for USA, Canada, and Australia study pathways, matching programs and institutions to students’ academic backgrounds and career goals.",
        "Guide students through course selection, university applications, documentation, and visa interview preparation.",
        "Analyze student profiles, industry trends, and future opportunities to recommend academic pathways.",
        "Support accurate applications through documentation checks and admission-readiness guidance.",
        "Maintain student relationships through communication, follow-ups, and continuous support."
      ]
    },
    {
      role:"Desk Manager & University Researcher", company:"American Language Center and Education Abroad", place:"Kathmandu, Nepal",
      date:"November 2024 – February 2025",
      points:[
        "Managed front desk operations and guided students on language programs, study abroad opportunities, and education services.",
        "Researched international universities, programs, admission requirements, and study pathways.",
        "Assisted with university shortlisting, course selection, and understanding overseas education opportunities.",
        "Coordinated with students, counselors, and internal teams for smooth communication and service delivery.",
        "Maintained student records, handled inquiries, and provided timely follow-up support."
      ]
    }
  ],
  education: [
    ["Bachelor of Data Science","The British International College, Keele University","Currently studying"],
    ["Higher Secondary (+2)","Prasadi Academy, NEB","Completed: 2014 · CGPA: 3.39"],
    ["Secondary Education Examination (SEE)","United Academy","Completed: 2022 · CGPA: 3.65"]
  ],
  training: [
    ["UK Knowledge Agent and Counsellor Training","British Council","UK education, university admissions, student counselling, and visa guidance."],
    ["Counsellor Training – 30 Days","Seneca Polytechnic","Institutional knowledge and the Canadian education system."],
    ["Australia Counsellor Course","Trainhub","Australian education pathways, admissions, and student counselling."],
    ["Capilano University Agent Training 2023–2024","Trainhub","University programs, admission requirements, and application procedures."],
    ["Canada Counsellor Course","Trainhub","Canadian education systems, study pathways, and admission processes."],
    ["The Graduate Application of Lakehead University","Trainhub","Graduate programs and postgraduate application procedures."],
    ["University of Windsor Agent Training","Trainhub","University programs, admission criteria, and application processes."],
    ["Mohawk College Agent Training","Trainhub","College programs, admission requirements, and student applications."]
  ],
  languages:["English","Nepali","Hindi"]
};

const skillsGrid = document.getElementById("skillsGrid");
cvData.skills.forEach(([title, description], index) => {
  skillsGrid.insertAdjacentHTML("beforeend", `<article class="skill-card reveal"><span class="skill-number">0${index+1}</span><h3>${title}</h3><p>${description}</p></article>`);
});

const experienceList = document.getElementById("experienceList");
cvData.experience.forEach(job => {
  const bullets = job.points.map(point => `<li>${point}</li>`).join("");
  experienceList.insertAdjacentHTML("beforeend", `<article class="timeline-item reveal"><span class="timeline-meta">${job.date}</span><h3>${job.role}</h3><p class="company">${job.company} · ${job.place}</p><ul>${bullets}</ul></article>`);
});

const educationList = document.getElementById("educationList");
cvData.education.forEach(([degree, institution, detail]) => {
  educationList.insertAdjacentHTML("beforeend", `<article class="education-item reveal"><h3>${degree}</h3><p>${institution}</p><p>${detail}</p></article>`);
});

const trainingGrid = document.getElementById("trainingGrid");
cvData.training.forEach(([title, provider, description]) => {
  trainingGrid.insertAdjacentHTML("beforeend", `<article class="training-card reveal"><span class="training-icon">✦</span><div><h3>${title}</h3><p><strong>${provider}</strong> · ${description}</p></div></article>`);
});

const languageList = document.getElementById("languageList");
cvData.languages.forEach(language => languageList.insertAdjacentHTML("beforeend", `<span>${language}</span>`));

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navigation.classList.remove("open")));

// Theme preference
const themeToggle = document.getElementById("themeToggle");
if (localStorage.getItem("prince-cv-theme") === "dark") document.body.classList.add("dark");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("prince-cv-theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Download / print
document.getElementById("printBtn").addEventListener("click", () => window.print());
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll reveal animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.12});
document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
