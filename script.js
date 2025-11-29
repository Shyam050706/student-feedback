/* ========== UTIL: localStorage wrappers and defaults ========== */

function getDB(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch (e) {
    return fallback;
  }
}
function setDB(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

// ensure default data exists (10 subjects with 3 realistic teachers each)
if (!localStorage.getItem("courses")) {
  setDB("courses", [
    { id: "C1", name: "Data Structures" },
    { id: "C2", name: "DBMS" },
    { id: "C3", name: "Computer Networks" },
    { id: "C4", name: "Operating Systems" },
    { id: "C5", name: "Software Engineering" },
    { id: "C6", name: "Machine Learning" },
    { id: "C7", name: "Artificial Intelligence" },
    { id: "C8", name: "Compiler Design" },
    { id: "C9", name: "Web Development" },
    { id: "C10", name: "Cyber Security" }
  ]);
}
if (!localStorage.getItem("teachers")) {
  setDB("teachers", [
    // Data Structures
    { id: "T1", name: "Prof. Anil Sharma", courseId: "C1" },
    { id: "T2", name: "Dr. Ritu Mehta", courseId: "C1" },
    { id: "T3", name: "Prof. Sandeep Kumar", courseId: "C1" },
    // DBMS
    { id: "T4", name: "Dr. Ravi Rao", courseId: "C2" },
    { id: "T5", name: "Prof. Pooja Singh", courseId: "C2" },
    { id: "T6", name: "Dr. Meera Nair", courseId: "C2" },
    // Computer Networks
    { id: "T7", name: "Prof. Karan Menon", courseId: "C3" },
    { id: "T8", name: "Dr. Amit Desai", courseId: "C3" },
    { id: "T9", name: "Prof. Nisha Gupta", courseId: "C3" },
    // Operating Systems
    { id: "T10", name: "Prof. Ramesh Verma", courseId: "C4" },
    { id: "T11", name: "Dr. Sunita Joshi", courseId: "C4" },
    { id: "T12", name: "Prof. Vikram Patel", courseId: "C4" },
    // Software Engineering
    { id: "T13", name: "Prof. Nitin Kapoor", courseId: "C5" },
    { id: "T14", name: "Dr. Kavita Rao", courseId: "C5" },
    { id: "T15", name: "Prof. Ananya Bose", courseId: "C5" },
    // Machine Learning
    { id: "T16", name: "Dr. Arjun Iyer", courseId: "C6" },
    { id: "T17", name: "Prof. Sneha Kulkarni", courseId: "C6" },
    { id: "T18", name: "Dr. Rohit Malhotra", courseId: "C6" },
    // Artificial Intelligence
    { id: "T19", name: "Prof. Deepak Sinha", courseId: "C7" },
    { id: "T20", name: "Dr. Rhea Nambiar", courseId: "C7" },
    { id: "T21", name: "Prof. Kunal Sharma", courseId: "C7" },
    // Compiler Design
    { id: "T22", name: "Prof. Mohit Agarwal", courseId: "C8" },
    { id: "T23", name: "Dr. Leela Menon", courseId: "C8" },
    { id: "T24", name: "Prof. Parth Joshi", courseId: "C8" },
    // Web Development
    { id: "T25", name: "Mr. Rahul Gupta", courseId: "C9" },
    { id: "T26", name: "Ms. Neha Khanna", courseId: "C9" },
    { id: "T27", name: "Mr. Aditya Verma", courseId: "C9" },
    // Cyber Security
    { id: "T28", name: "Dr. Sandeep Singh", courseId: "C10" },
    { id: "T29", name: "Prof. Ira Chatterjee", courseId: "C10" },
    { id: "T30", name: "Dr. Nitin Joshi", courseId: "C10" }
  ]);
}
if (!localStorage.getItem("feedbacks")) { setDB("feedbacks", []); }
if (!localStorage.getItem("admins")) { setDB("admins", {}); } // map username->pass

/* ========== THEME ========== */
const themeSwitch = document.getElementById("themeSwitch");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  if (themeSwitch) themeSwitch.checked = true;
}
function toggleTheme() {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
}

/* ========== NAVIGATION & UI SHOW/HIDE ========== */
function hideAllMain() {
  const ids = ["studentPortal","studentDashboard","feedbackForm","adminPortal","adminDashboard","manageSection"];
  ids.forEach(id => document.getElementById(id).style.display = "none");
  closeEditModal();
}
function showStudentPortal(){ hideAllMain(); document.getElementById("studentPortal").style.display="block"; renderAuthArea(); }
function showStudentDashboard(){ hideAllMain(); document.getElementById("studentDashboard").style.display="block"; renderStudentDashboard(); renderAuthArea(); }
function showFeedbackForm(){ hideAllMain(); populateCourseTeacherSelects(); document.getElementById("feedbackForm").style.display="block"; }
function cancelFeedback(){ showStudentDashboard(); }
function showAdminPortal(){ hideAllMain(); document.getElementById("adminPortal").style.display="block"; renderAuthArea(); }
function showAdminDashboard(){ hideAllMain(); document.getElementById("adminDashboard").style.display="block"; refreshFilters(); loadCharts(); renderAuthArea(); }
function showManageSection(){ hideAllMain(); document.getElementById("manageSection").style.display="block"; populateNewTeacherCourse(); }
function hideManageSection(){ showAdminDashboard(); }

/* ========== AUTH (Student) ========== */
function studentSignup() {
  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const sid = document.getElementById("signupId").value.trim();
  const pass = document.getElementById("signupPass").value;

  if (!name || !pass || (!email && !sid)) return alert("Please provide name and either email or student ID, and password.");

  const key = email || sid;
  if (localStorage.getItem("user_" + key)) return alert("Account already exists with that email/ID.");
  const user = { name, email, id: sid, pass };
  localStorage.setItem("user_" + key, JSON.stringify(user));
  alert("Account created — you can now login.");
  document.getElementById("signupName").value = "";
  document.getElementById("signupEmail").value = "";
  document.getElementById("signupId").value = "";
  document.getElementById("signupPass").value = "";
}

function studentLogin() {
  const key = document.getElementById("loginEmailOrId").value.trim().toLowerCase();
  const pass = document.getElementById("loginPass").value;
  if (!key || !pass) return alert("Enter email/ID and password.");

  const raw = localStorage.getItem("user_" + key);
  if (!raw) return alert("Account not found.");
  const user = JSON.parse(raw);
  if (user.pass !== pass) return alert("Wrong password.");
  localStorage.setItem("currentUser", JSON.stringify(user));
  alert("Welcome " + user.name);
  showStudentDashboard();
}

function studentLogout() {
  localStorage.removeItem("currentUser");
  alert("Logged out.");
  showStudentPortal();
  renderAuthArea();
}

/* ========== AUTH (Admin) ========== */
function adminSignup() {
  const user = document.getElementById("adminNewUser").value.trim();
  const pass = document.getElementById("adminNewPass").value;
  if (!user || !pass) return alert("Enter username and password.");
  const admins = getDB("admins", {});
  if (admins[user]) return alert("Admin exists.");
  admins[user] = pass;
  setDB("admins", admins);
  alert("Admin created.");
  document.getElementById("adminNewUser").value = "";
  document.getElementById("adminNewPass").value = "";
}
function adminLogin() {
  const user = document.getElementById("adminUser").value.trim();
  const pass = document.getElementById("adminPass").value;
  const admins = getDB("admins", {});
  if (!admins[user] || admins[user] !== pass) return alert("Admin credentials invalid.");
  localStorage.setItem("currentAdmin", user);
  showAdminDashboard();
}
function adminLogout() {
  localStorage.removeItem("currentAdmin");
  alert("Admin logged out.");
  showAdminPortal();
  renderAuthArea();
}

/* ========== MANAGE: Courses & Teachers ========== */
function addCourse() {
  const name = document.getElementById("newCourseName").value.trim();
  if (!name) return alert("Enter course name.");
  const courses = getDB("courses", []);
  const id = "C" + Date.now().toString(36).slice(-5);
  courses.push({ id, name });
  setDB("courses", courses);
  document.getElementById("newCourseName").value = "";
  alert("Course added.");
  populateCourseTeacherSelects();
  refreshFilters();
}
function addTeacher() {
  const name = document.getElementById("newTeacherName").value.trim();
  const courseId = document.getElementById("newTeacherCourse").value;
  if (!name || !courseId) return alert("Enter teacher name and choose course.");
  const teachers = getDB("teachers", []);
  const id = "T" + Date.now().toString(36).slice(-4);
  teachers.push({ id, name, courseId });
  setDB("teachers", teachers);
  document.getElementById("newTeacherName").value = "";
  alert("Teacher added.");
  populateCourseTeacherSelects();
  refreshFilters();
}
function populateNewTeacherCourse() {
  const sel = document.getElementById("newTeacherCourse");
  sel.innerHTML = "";
  const courses = getDB("courses", []);
  courses.forEach(c => { const o = document.createElement("option"); o.value = c.id; o.textContent = c.name; sel.appendChild(o); });
}

/* ========== FEEDBACK SUBMIT / EDIT / DELETE ========== */
function populateCourseTeacherSelects() {
  const courseSel = document.getElementById("fbCourse");
  const teachSel = document.getElementById("fbTeacher");
  const courses = getDB("courses", []);
  const teachers = getDB("teachers", []);
  courseSel.innerHTML = ""; teachSel.innerHTML = "";
  courses.forEach(c => { const o = document.createElement("option"); o.value = c.id; o.textContent = c.name; courseSel.appendChild(o); });
  const selectedCourse = courseSel.value || (courses[0] && courses[0].id);
  teachers.filter(t => t.courseId === selectedCourse).forEach(t => { const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; teachSel.appendChild(o); });
  courseSel.onchange = function(){ const course = courseSel.value; teachSel.innerHTML = ""; teachers.filter(t => t.courseId === course).forEach(t => { const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; teachSel.appendChild(o); }); };
}
document.getElementById("fbOverall").addEventListener("input", e => { document.getElementById("fbOverallVal").textContent = e.target.value; });
document.getElementById("fbPractical").addEventListener("input", e => { document.getElementById("fbPracticalVal").textContent = e.target.value; });
document.getElementById("fbTeaching").addEventListener("input", e => { document.getElementById("fbTeachingVal").textContent = e.target.value; });

let editingId = null;
function submitFeedback() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
  if (!currentUser) return alert("Please login as a student to submit feedback.");
  const feedbacks = getDB("feedbacks", []);
  const f = {
    fid: editingId || ("F" + Date.now().toString(36).slice(-6)),
    userKey: currentUser.email || currentUser.id || currentUser.name,
    userName: currentUser.name,
    courseId: document.getElementById("fbCourse").value,
    teacherId: document.getElementById("fbTeacher").value,
    overall: Number(document.getElementById("fbOverall").value),
    practical: Number(document.getElementById("fbPractical").value),
    teaching: Number(document.getElementById("fbTeaching").value),
    comments: document.getElementById("fbComments").value,
    timeISO: new Date().toISOString()
  };
  if (editingId) {
    const idx = feedbacks.findIndex(x => x.fid === editingId);
    if (idx >= 0) { feedbacks[idx] = f; setDB("feedbacks", feedbacks); alert("Feedback updated."); }
    editingId = null;
  } else {
    feedbacks.push(f);
    setDB("feedbacks", feedbacks);
    alert("Feedback submitted. Thank you!");
  }
  document.getElementById("fbComments").value = "";
  showStudentDashboard();
  refreshCharts();
}
function openEditModal(fid) {
  const feedbacks = getDB("feedbacks", []);
  const fb = feedbacks.find(x => x.fid === fid); if (!fb) return alert("Feedback not found.");
  editingId = fid;
  const courses = getDB("courses", []);
  const teachers = getDB("teachers", []);
  const ec = document.getElementById("editCourse"); ec.innerHTML = "";
  courses.forEach(c => { const o=document.createElement("option"); o.value=c.id; o.textContent=c.name; ec.appendChild(o); });
  ec.value = fb.courseId;
  const et = document.getElementById("editTeacher"); et.innerHTML = "";
  teachers.filter(t => t.courseId === ec.value).forEach(t => { const o=document.createElement("option"); o.value=t.id; o.textContent=t.name; et.appendChild(o); });
  ec.onchange = function(){ const cur = ec.value; et.innerHTML = ""; teachers.filter(t => t.courseId === cur).forEach(t => { const o=document.createElement("option"); o.value=t.id; o.textContent=t.name; et.appendChild(o); }); };

  document.getElementById("editOverall").value = fb.overall; document.getElementById("editOverallVal").textContent = fb.overall;
  document.getElementById("editPractical").value = fb.practical; document.getElementById("editPracticalVal").textContent = fb.practical;
  document.getElementById("editTeaching").value = fb.teaching; document.getElementById("editTeachingVal").textContent = fb.teaching;
  document.getElementById("editComments").value = fb.comments || "";
  document.getElementById("editModal").style.display = "flex";
}
function closeEditModal(){ document.getElementById("editModal").style.display = "none"; editingId = null; }
document.getElementById("editOverall").addEventListener("input", e => { document.getElementById("editOverallVal").textContent = e.target.value; });
document.getElementById("editPractical").addEventListener("input", e => { document.getElementById("editPracticalVal").textContent = e.target.value; });
document.getElementById("editTeaching").addEventListener("input", e => { document.getElementById("editTeachingVal").textContent = e.target.value; });

function saveEditedFeedback() {
  const fid = editingId;
  if (!fid) return;
  const feedbacks = getDB("feedbacks", []);
  const idx = feedbacks.findIndex(x => x.fid === fid);
  if (idx < 0) return alert("Not found.");
  feedbacks[idx].courseId = document.getElementById("editCourse").value;
  feedbacks[idx].teacherId = document.getElementById("editTeacher").value;
  feedbacks[idx].overall = Number(document.getElementById("editOverall").value);
  feedbacks[idx].practical = Number(document.getElementById("editPractical").value);
  feedbacks[idx].teaching = Number(document.getElementById("editTeaching").value);
  feedbacks[idx].comments = document.getElementById("editComments").value;
  feedbacks[idx].timeISO = new Date().toISOString();
  setDB("feedbacks", feedbacks);
  closeEditModal();
  alert("Saved changes.");
  refreshCharts();
  renderStudentDashboard();
  renderAdminFeedbackList();
}

/* Delete feedback (admin or owner) */
function deleteFeedback(fid) {
  if (!confirm("Delete this feedback?")) return;
  let feedbacks = getDB("feedbacks", []);
  feedbacks = feedbacks.filter(x => x.fid !== fid);
  setDB("feedbacks", feedbacks);
  alert("Deleted.");
  renderStudentDashboard();
  renderAdminFeedbackList();
  refreshCharts();
}

/* ========== STUDENT DASHBOARD & LIST ========== */
function renderStudentDashboard() {
  const cur = JSON.parse(localStorage.getItem("currentUser") || "null");
  const info = document.getElementById("studentInfo");
  const list = document.getElementById("myFeedbackList");
  list.innerHTML = ""; info.textContent = "";
  if (!cur) { info.textContent = "Not logged in."; return; }
  info.textContent = `Logged in as ${cur.name} (${cur.email || cur.id || "no id"})`;
  const feedbacks = getDB("feedbacks", []).filter(f => f.userKey === (cur.email || cur.id || cur.name));
  if (!feedbacks.length) { list.innerHTML = "<p class='muted'>You haven't submitted feedback yet.</p>"; return; }
  feedbacks.sort((a,b)=>b.timeISO.localeCompare(a.timeISO));
  feedbacks.forEach(f => {
    const el = document.createElement("div"); el.className = "item";
    const left = document.createElement("div");
    left.innerHTML = `<div><strong>${getCourseName(f.courseId)}</strong> - ${getTeacherName(f.teacherId)}</div>
      <div class="muted meta">${(new Date(f.timeISO)).toLocaleString()}</div>
      <div>Overall: ${f.overall} • Practical: ${f.practical} • Teaching: ${f.teaching}</div>
      <div>${escapeHtml(f.comments || "")}</div>`;
    const right = document.createElement("div");
    right.innerHTML = `<button class="btn" onclick="editFromStudent('${f.fid}')">Edit</button>
      <button class="btn alt" onclick="deleteFeedback('${f.fid}')">Delete</button>`;
    el.appendChild(left); el.appendChild(right); list.appendChild(el);
  });
}
function editFromStudent(fid) { openEditModal(fid); }

/* ========== ADMIN FEEDBACK LIST ========== */
function renderAdminFeedbackList() {
  const list = document.getElementById("adminFeedbackList"); list.innerHTML = "";
  const data = getDB("feedbacks", []).sort((a,b)=>b.timeISO.localeCompare(a.timeISO));
  if (!data.length) { list.innerHTML = "<p class='muted'>No feedback yet.</p>"; return; }
  data.forEach(f => {
    const el = document.createElement("div"); el.className = "item";
    const left = document.createElement("div");
    left.innerHTML = `<div><strong>${getCourseName(f.courseId)}</strong> • ${getTeacherName(f.teacherId)}</div>
      <div class="muted meta">${f.userName} (${f.userKey}) • ${(new Date(f.timeISO)).toLocaleString()}</div>
      <div>Overall: ${f.overall} • Practical: ${f.practical} • Teaching: ${f.teaching}</div>
      <div>${escapeHtml(f.comments || "")}</div>`;
    const right = document.createElement("div");
    right.innerHTML = `<button class="btn" onclick="openEditModal('${f.fid}')">Edit</button>
      <button class="btn alt" onclick="deleteFeedback('${f.fid}')">Delete</button>`;
    el.appendChild(left); el.appendChild(right); list.appendChild(el);
  });
}

/* ========== CHARTS (BAR, PIE, LINE) ========== */
let chartBar = null, chartPie = null, chartLine = null;

function refreshFilters() {
  const cSel = document.getElementById("chartCourseFilter"), tSel = document.getElementById("chartTeacherFilter");
  cSel.innerHTML = ""; tSel.innerHTML = "";
  const courses = getDB("courses", []); const teachers = getDB("teachers", []);
  const allOpt = document.createElement("option"); allOpt.value = ""; allOpt.textContent = "All courses"; cSel.appendChild(allOpt);
  courses.forEach(c => { const o = document.createElement("option"); o.value = c.id; o.textContent = c.name; cSel.appendChild(o); });
  const allT = document.createElement("option"); allT.value = ""; allT.textContent = "All teachers"; tSel.appendChild(allT);
  teachers.forEach(t => { const o = document.createElement("option"); o.value = t.id; o.textContent = t.name; tSel.appendChild(o); });
}

function loadCharts() {
  const data = getDB("feedbacks", []);
  const courseFilter = document.getElementById("chartCourseFilter").value;
  const teacherFilter = document.getElementById("chartTeacherFilter").value;
  const from = document.getElementById("filterFrom").value;
  const to = document.getElementById("filterTo").value;

  const filtered = data.filter(f => {
    if (courseFilter && f.courseId !== courseFilter) return false;
    if (teacherFilter && f.teacherId !== teacherFilter) return false;
    if (from && new Date(f.timeISO) < new Date(from)) return false;
    if (to && new Date(f.timeISO) > new Date(new Date(to).getTime() + 24*3600*1000)) return false;
    return true;
  });

  const courses = getDB("courses", []);
  const barLabels = []; const barVals = [];
  courses.forEach(c => {
    const arr = filtered.filter(f => f.courseId === c.id).map(x => x.overall);
    if (arr.length) { barLabels.push(c.name); barVals.push( (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(2) ); }
  });
  if (chartBar) chartBar.destroy();
  chartBar = new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: { labels: barLabels, datasets: [{ label: "Average Overall", data: barVals, backgroundColor: '#4b4ded' }] },
    options: { responsive:true, plugins:{ legend:{display:false} } }
  });

  const teachAvg = avgOf(filtered.map(f => f.teaching)); const practAvg = avgOf(filtered.map(f => f.practical));
  if (chartPie) chartPie.destroy();
  chartPie = new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: { labels: ["Teaching", "Practical"], datasets: [{ data: [teachAvg, practAvg], backgroundColor: ['#4b4ded','#ff6384'] }] }
  });

  const grouped = {};
  filtered.forEach(f => {
    const d = (new Date(f.timeISO)).toLocaleDateString();
    grouped[d] = grouped[d] || []; grouped[d].push(f.overall);
  });
  const lineLabels = Object.keys(grouped).sort((a,b)=> new Date(a)-new Date(b));
  const lineData = lineLabels.map(d => (grouped[d].reduce((a,b)=>a+b,0)/grouped[d].length).toFixed(2));
  if (chartLine) chartLine.destroy();
  chartLine = new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: { labels: lineLabels, datasets: [{ label: "Avg overall", data: lineData, borderColor: '#4b4ded', fill:false }] },
    options: { responsive:true }
  });

  renderAdminFeedbackList();
}

function avgOf(arr) { if (!arr || !arr.length) return 0; return (arr.reduce((a,b)=>a+b,0)/arr.length).toFixed(2); }
function getCourseName(id) { const c = getDB("courses",[]).find(x=>x.id===id); return c ? c.name : "Unknown"; }
function getTeacherName(id) { const t = getDB("teachers",[]).find(x=>x.id===id); return t ? t.name : "Unknown"; }

/* refresh wrapper */
function refreshCharts() { if (document.getElementById("adminDashboard").style.display !== "none") loadCharts(); }

/* ========== EXPORT PDF ========== */
function exportDashboardPDF() {
  const el = document.getElementById("adminDashboard");
  const opt = { margin:0.3, filename:'feedback-dashboard.pdf', image:{type:'jpeg',quality:0.95}, html2canvas:{scale:1.6}, jsPDF:{unit:'in',format:'a4',orientation:'portrait'} };
  html2pdf().set(opt).from(el).save();
}

/* ========== UTILS & SMALL HELPERS ========== */
function escapeHtml(s){ if(!s) return ""; return s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;"); }

/* ========== RENDER & BOOTSTRAP ========== */
function renderAuthArea() {
  const area = document.getElementById("authArea"); area.innerHTML = "";
  const user = JSON.parse(localStorage.getItem("currentUser") || "null");
  const admin = localStorage.getItem("currentAdmin");
  if (user) {
    const el = document.createElement("div"); el.innerHTML = `<span class="muted">Hi, ${user.name}</span> <button class="btn alt" onclick="showStudentDashboard()">Dashboard</button> <button class="btn alt" onclick="studentLogout()">Logout</button>`; area.appendChild(el);
  } else if (admin) {
    const el = document.createElement("div"); el.innerHTML = `<span class="muted">Admin: ${admin}</span> <button class="btn alt" onclick="showManageSection()">Manage</button> <button class="btn alt" onclick="adminLogout()">Logout</button>`; area.appendChild(el);
  } else {
    const el = document.createElement("div"); el.innerHTML = `<button class="btn alt" onclick="showStudentPortal()">Student</button> <button class="btn alt" onclick="showAdminPortal()">Admin</button>`; area.appendChild(el);
  }
}

/* helper to populate selects on load */
function initPage() {
  populateCourseTeacherSelects();
  refreshFilters();
  renderAuthArea();
  document.getElementById("chartCourseFilter").addEventListener("change", refreshCharts);
  document.getElementById("chartTeacherFilter").addEventListener("change", refreshCharts);
  document.getElementById("filterFrom").addEventListener("change", refreshCharts);
  document.getElementById("filterTo").addEventListener("change", refreshCharts);
  showStudentPortal();
}
initPage();
