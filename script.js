let db = {
  appointments: JSON.parse(localStorage.getItem("fhcsh_appointments")) || [
    {
      id: 1,
      name: "Dawit Abebe",
      phone: "+251911223344",
      dept: "Cardiology",
      date: "2026-11-10",
      reason: "Chest pain and palpitations",
      status: "Pending",
    },
    {
      id: 2,
      name: "Tigest Mulugeta",
      phone: "+251922334455",
      dept: "Neurology",
      date: "2026-11-12",
      reason: "Chronic migraine evaluations",
      status: "Confirmed",
    },
  ],
  courses: [
    {
      id: 1,
      title: "Advanced Cardiac Life Support (ACLS)",
      code: "MED-101",
      category: "Emergency Medicine",
      level: "Advanced",
      duration: "12 Hours",
      instructor: "Dr. Yisahak Kebede",
    },
    {
      id: 2,
      title: "Clinical Management of Infectious Diseases",
      code: "MED-102",
      category: "Internal Medicine",
      level: "Intermediate",
      duration: "8 Hours",
      instructor: "Dr. Haimanot Tadesse",
    },
    {
      id: 3,
      title: "Paediatric Emergency Triage & Treatment",
      code: "MED-103",
      category: "Pediatrics",
      level: "Beginner",
      duration: "10 Hours",
      instructor: "Dr. Almaz Bekele",
    },
  ],
  certificates: JSON.parse(localStorage.getItem("fhcsh_certificates")) || {
    "FHCSH-88392": {
      name: "Dr. Samuel Kebede",
      course: "Advanced Cardiac Life Support (ACLS)",
      date: "2026-10-15",
      hours: "12 Hours",
    },
  },
  departments: [
    {
      name: "Cardiology",
      desc: "Comprehensive cardiovascular care, ECG, echocardiography, and cardiac catheterization.",
      head: "Dr. Yisahak Kebede",
      img: "https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=500",
    },
    {
      name: "Neurology",
      desc: "Advanced diagnosis and treatment of neurological disorders, stroke care, and EEG.",
      head: "Dr. Haimanot Tadesse",
      img: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=500",
    },
    {
      name: "Pediatrics",
      desc: "Specialized medical care for newborns, infants, children, and adolescents.",
      head: "Dr. Yeshiwas",
      img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=500",
    },
    {
      name: "General Surgery",
      desc: "Advanced surgical interventions, laparoscopy, trauma care, and post-op recovery.",
      head: "Dr. Yesewbelay Minale",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=500",
    },
    {
      name: "Radiology and Imaging",
      desc: "State-of-the-art MRI, CT scan, digital X-Ray, and ultrasound diagnostic services.",
      head: "Dr. Meseret Kassahun",
      img: "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=500",
    },
    {
      name: "Intensive Care Unit (ICU)",
      desc: "24/7 critical care life support and multi-organ monitoring for critically ill patients.",
      head: "Dr. Getachew Alemu",
      img: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=500",
    },
  ],
  doctors: [
    {
      name: "Dires Alemayehu",
      specialty: "Cardiology",
      title: "Senior Consultant Cardiologist",
      exp: "14 Years",
      img: "Diress.jpg",
    },
    {
      name: "Dr. Haimanot Tadesse",
      specialty: "Neurology",
      title: "Head of Neurology",
      exp: "10 Years",
      img: "doc.jpg",
    },
    {
      name: "Dr. Yeshiwas",
      specialty: "Pediatrics",
      title: "Consultant Pediatrician",
      exp: "9 Years",
      img: "dr yeshiwas.png",
    },
    {
      name: "Dr. Yesewbelay Minale",
      specialty: "Surgery",
      title: "Chief General Surgeon",
      exp: "16 Years",
      img: "dr yesewbelay.png",
    },
  ],
};

document.addEventListener("DOMContentLoaded", () => {
  renderHomeDepartments();
  renderDepartments();
  renderDoctors();
  renderServices();
  renderCourseCatalog();
  renderMyAppointments();
  renderAdminAppointments();
});

function switchTab(tabId) {
  document
    .querySelectorAll(".tab-content")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(".main-nav a")
    .forEach((el) => el.classList.remove("active"));

  document.getElementById("tab-" + tabId).classList.add("active");
  event.currentTarget.classList.add("active");
  window.scrollTo(0, 0);
}

function switchLmsTab(lmsTabId) {
  document
    .querySelectorAll(".lms-view")
    .forEach((el) => el.classList.remove("active"));
  document
    .querySelectorAll(".lms-tab-btn")
    .forEach((el) => el.classList.remove("active"));

  document.getElementById("lms-" + lmsTabId).classList.add("active");
  event.currentTarget.classList.add("active");
}

function changeUserRole(role) {
  const adminNav = document.getElementById("adminNavTab");
  if (role === "admin") {
    adminNav.style.display = "block";
    alert("Switched to Super Administrator role. Admin tab unlocked.");
  } else {
    adminNav.style.display = "none";
    alert("Switched role to: " + role.toUpperCase());
  }
}

function renderHomeDepartments() {
  const grid = document.getElementById("homeDeptGrid");
  grid.innerHTML = db.departments
    .slice(0, 3)
    .map(
      (dept) => `
        <div class="card">
            <img src="${dept.img}" class="card-img" alt="${dept.name}">
            <div class="card-body">
                <h3>${dept.name}</h3>
                <p class="text-muted mt-2">${dept.desc}</p>
                <p class="mt-3"><strong>Head:</strong> ${dept.head}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

function renderDepartments() {
  const grid = document.getElementById("fullDeptGrid");
  grid.innerHTML = db.departments
    .map(
      (dept) => `
        <div class="card">
            <img src="${dept.img}" class="card-img" alt="${dept.name}">
            <div class="card-body">
                <h3>${dept.name}</h3>
                <p class="text-muted mt-2">${dept.desc}</p>
                <p class="mt-3"><strong>Head:</strong> ${dept.head}</p>
                <button class="btn btn-secondary mt-3" onclick="switchTab('portal')">Book Consultation</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function filterDepartments() {
  const query = document.getElementById("deptSearch").value.toLowerCase();
  const filtered = db.departments.filter(
    (d) =>
      d.name.toLowerCase().includes(query) ||
      d.desc.toLowerCase().includes(query),
  );
  const grid = document.getElementById("fullDeptGrid");
  grid.innerHTML = filtered
    .map(
      (dept) => `
        <div class="card">
            <img src="${dept.img}" class="card-img" alt="${dept.name}">
            <div class="card-body">
                <h3>${dept.name}</h3>
                <p class="text-muted mt-2">${dept.desc}</p>
                <p class="mt-3"><strong>Head:</strong> ${dept.head}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

function renderDoctors() {
  const grid = document.getElementById("doctorsGrid");
  grid.innerHTML = db.doctors
    .map(
      (doc) => `
        <div class="card">
            <img src="${doc.img}" class="card-img" alt="${doc.name}">
            <div class="card-body">
                <h3>${doc.name}</h3>
                <p class="text-muted">${doc.title}</p>
                <p class="mt-2"><strong>Specialty:</strong> ${doc.specialty}</p>
                <p><strong>Experience:</strong> ${doc.exp}</p>
                <button class="btn btn-primary mt-3" onclick="switchTab('portal')">Request Appointment</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function filterDoctors() {
  const specialty = document.getElementById("specFilter").value;
  const filtered = specialty
    ? db.doctors.filter((d) => d.specialty === specialty)
    : db.doctors;
  const grid = document.getElementById("doctorsGrid");
  grid.innerHTML = filtered
    .map(
      (doc) => `
        <div class="card">
            <img src="${doc.img}" class="card-img" alt="${doc.name}">
            <div class="card-body">
                <h3>${doc.name}</h3>
                <p class="text-muted">${doc.title}</p>
                <p class="mt-2"><strong>Specialty:</strong> ${doc.specialty}</p>
                <p><strong>Experience:</strong> ${doc.exp}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

function renderServices() {
  const grid = document.getElementById("servicesGrid");
  const services = [
    {
      title: "Emergency & Critical Care",
      desc: "24/7 trauma care, advanced life support and emergency resuscitation.",
    },
    {
      title: "Diagnostic Imaging (MRI & CT)",
      desc: "High-resolution radiological diagnostics and computerized tomography.",
    },
    {
      title: "Advanced Laboratory Medicine",
      desc: "Clinical pathology, microbiology, molecular diagnostics and blood bank.",
    },
    {
      title: "Inpatient & Surgical Wards",
      desc: "Fully equipped surgical theaters and specialized inpatient wards.",
    },
  ];
  grid.innerHTML = services
    .map(
      (s) => `
        <div class="card">
            <div class="card-body">
                <h3><i class="fas fa-stethoscope"></i> ${s.title}</h3>
                <p class="text-muted mt-2">${s.desc}</p>
            </div>
        </div>
    `,
    )
    .join("");
}

function handleAppointmentSubmit(e) {
  e.preventDefault();
  const newAppt = {
    id: db.appointments.length + 1,
    name: document.getElementById("patName").value,
    phone: document.getElementById("patPhone").value,
    dept: document.getElementById("patDept").value,
    date: document.getElementById("patDate").value,
    reason: document.getElementById("patReason").value,
    status: "Pending",
  };
  db.appointments.push(newAppt);
  localStorage.setItem("fhcsh_appointments", JSON.stringify(db.appointments));
  alert("Appointment request submitted successfully! Tracking status updated.");
  renderMyAppointments();
  renderAdminAppointments();
  document.getElementById("appointmentForm").reset();
}

function renderMyAppointments() {
  const container = document.getElementById("appointmentListContainer");
  if (db.appointments.length === 0) {
    container.innerHTML =
      '<p class="text-muted">No appointments booked yet.</p>';
    return;
  }
  container.innerHTML = db.appointments
    .map(
      (a) => `
        <div class="card mb-3 p-3" style="padding:15px; border-left: 4px solid var(--secondary);">
            <p><strong>Department:</strong> ${a.dept}</p>
            <p><strong>Date:</strong> ${a.date}</p>
            <p><strong>Status:</strong> <span class="badge badge-${a.status === "Confirmed" ? "success" : "warning"}">${a.status}</span></p>
        </div>
    `,
    )
    .join("");
}

function renderCourseCatalog() {
  const grid = document.getElementById("courseCatalogGrid");
  grid.innerHTML = db.courses
    .map(
      (c) => `
        <div class="card">
            <div class="card-body">
                <span class="badge badge-success">${c.category}</span>
                <h3 class="mt-2">${c.title}</h3>
                <p class="text-muted mt-1">Code: ${c.code} | Level: ${c.level}</p>
                <p class="mt-2"><strong>Instructor:</strong> ${c.instructor}</p>
                <p><strong>Duration:</strong> ${c.duration}</p>
                <button class="btn btn-secondary mt-3" onclick="switchLmsTab('classroom')">Start Learning</button>
            </div>
        </div>
    `,
    )
    .join("");
}

function submitQuiz(e) {
  e.preventDefault();
  const q1 = document.querySelector('input[name="q1"]:checked');
  const q2 = document.querySelector('input[name="q2"]:checked');
  const resultDiv = document.getElementById("quizResult");

  if (!q1 || !q2) {
    alert("Please answer all questions before submitting.");
    return;
  }

  let score = 0;
  if (q1.value === "b") score++;
  if (q2.value === "c") score++;

  if (score >= 2) {
    const certId = "FHCSH-" + Math.floor(10000 + Math.random() * 90000);
    db.certificates[certId] = {
      name: "Registered Trainee",
      course: "Advanced Cardiac Life Support (ACLS)",
      date: new Date().toISOString().split("T")[0],
      hours: "12 Hours",
    };
    localStorage.setItem("fhcsh_certificates", JSON.stringify(db.certificates));
    resultDiv.innerHTML = `<div class="alert alert-success" style="color:var(--success); font-weight:bold;">Passed! Score: ${score}/2. Certificate ID generated: ${certId}</div>`;
  } else {
    resultDiv.innerHTML = `<div class="alert alert-danger" style="color:var(--danger); font-weight:bold;">Failed. Score: ${score}/2. Please review materials and try again.</div>`;
  }
}

function verifyCertificate() {
  const certId = document.getElementById("verifyInput").value.trim();
  const resultDiv = document.getElementById("verifyResult");
  const cert = db.certificates[certId];

  if (cert) {
    resultDiv.innerHTML = `
            <div class="card p-3" style="border: 2px solid var(--success); background:#f4fff4; padding:15px;">
                <h4 style="color:var(--success);"><i class="fas fa-check-circle"></i> Valid Certificate</h4>
                <p><strong>Recipient:</strong> ${cert.name}</p>
                <p><strong>Course:</strong> ${cert.course}</p>
                <p><strong>Completion Date:</strong> ${cert.date}</p>
                <p><strong>Duration:</strong> ${cert.hours}</p>
            </div>
        `;
  } else {
    resultDiv.innerHTML = `<p style="color:var(--danger); font-weight:bold;"><i class="fas fa-times-circle"></i> Invalid or revoked certificate ID.</p>`;
  }
}

function renderAdminAppointments() {
  const tbody = document.querySelector("#adminAppointmentTable tbody");
  if (!tbody) return;
  tbody.innerHTML = db.appointments
    .map(
      (a) => `
        <tr>
            <td>${a.id}</td>
            <td>${a.name}</td>
            <td>${a.phone}</td>
            <td>${a.dept}</td>
            <td>${a.date}</td>
            <td><span class="badge badge-${a.status === "Confirmed" ? "success" : "warning"}">${a.status}</span></td>
            <td>
                <button class="btn btn-primary" style="padding:4px 8px; font-size:0.8rem;" onclick="updateApptStatus(${a.id}, 'Confirmed')">Confirm</button>
                <button class="btn btn-secondary" style="padding:4px 8px; font-size:0.8rem; background:var(--danger);" onclick="updateApptStatus(${a.id}, 'Cancelled')">Cancel</button>
            </td>
        </tr>
    `,
    )
    .join("");
}

function updateApptStatus(id, status) {
  const appt = db.appointments.find((a) => a.id === id);
  if (appt) {
    appt.status = status;
    localStorage.setItem("fhcsh_appointments", JSON.stringify(db.appointments));
    renderAdminAppointments();
    renderMyAppointments();
  }
}

function exportDatabaseJSON() {
  const dataStr =
    "data:text/json;charset=utf-8," +
    encodeURIComponent(JSON.stringify(db, null, 2));
  const downloadAnchor = document.createElement("a");
  downloadAnchor.setAttribute("href", dataStr);
  downloadAnchor.setAttribute("download", "fhcsh_database_backup.json");
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

function switchLanguage(lang) {
  alert(
    "Language switched to: " +
      lang.toUpperCase() +
      ". Content localization loaded.",
  );
}
