const replies = {
  attendance: "For attendance, first check your student portal or department attendance record. If your attendance looks incorrect, contact your class mentor or department office with the relevant details. The exact minimum attendance requirement depends on your institution.",
  exam: "For examinations, check your official college notice board, student portal or examination department for the latest timetable. Keep your admit card, syllabus and internal assessment details ready before the exam.",
  admission: "For admission or registration, commonly required documents include identity proof, previous academic records, photographs and applicable fee documents. Please verify the exact list with your college admission office.",
  fee: "For fee-related questions, check your official student portal for the current fee structure and payment status. For payment failures, keep the transaction ID and contact the accounts or student-support office.",
  facility: "Common campus facilities include classrooms, laboratories, library, sports areas, Wi-Fi and student-support offices. Ask me about a specific facility and I’ll guide you.",
  service: "Student services can usually help with academic records, ID cards, fees, certificates, attendance and general student queries. Start with your department office or the designated student-support desk.",
  greeting: "Hello! 👋 I’m CampusMate. I can help with attendance, exams, admissions, fees, campus facilities and student services. What would you like to know?",
  default: "I can help with common student-support topics such as attendance, examinations, admissions, fees, campus facilities and student services. Try asking something like “How can I check my attendance?”"
};

const messages = document.getElementById("messages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const typing = document.getElementById("typing");
const newChatBtn = document.getElementById("newChatBtn");
const clearBtn = document.getElementById("clearBtn");
const menuBtn = document.getElementById("menuBtn");
const sidebar = document.getElementById("sidebar");

function getReply(text){
  const t = text.toLowerCase();
  if (/hello|hi|hey|good morning|good evening/.test(t)) return replies.greeting;
  if (/attendance|present|absent|75%|class attendance/.test(t)) return replies.attendance;
  if (/exam|examination|timetable|admit card|paper|test/.test(t)) return replies.exam;
  if (/admission|register|registration|document|apply/.test(t)) return replies.admission;
  if (/fee|fees|payment|tuition|money/.test(t)) return replies.fee;
  if (/facility|library|lab|wifi|sports|campus/.test(t)) return replies.facility;
  if (/support|service|certificate|id card|student office|mentor/.test(t)) return replies.service;
  return replies.default;
}

function addMessage(text, type){
  const row = document.createElement("div");
  row.className = `message-row ${type}`;
  if(type === "bot"){
    row.innerHTML = `<div class="msg-avatar">✦</div><div class="bubble">${escapeHtml(text)}</div>`;
  }else{
    row.innerHTML = `<div class="bubble">${escapeHtml(text)}</div>`;
  }
  messages.appendChild(row);
  messages.scrollTop = messages.scrollHeight;
}

function escapeHtml(str){
  return str.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

function sendMessage(text){
  text = (text || input.value).trim();
  if(!text) return;
  const welcome = messages.querySelector(".welcome");
  if(welcome) welcome.remove();
  addMessage(text,"user");
  input.value = "";
  input.style.height = "auto";
  typing.classList.add("show");
  setTimeout(() => {
    typing.classList.remove("show");
    addMessage(getReply(text),"bot");
  }, 650);
}

sendBtn.addEventListener("click", () => sendMessage());
input.addEventListener("keydown", e => {
  if(e.key === "Enter" && !e.shiftKey){
    e.preventDefault();
    sendMessage();
  }
});
input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = Math.min(input.scrollHeight, 90) + "px";
});

document.querySelectorAll("[data-question]").forEach(btn => {
  btn.addEventListener("click", () => sendMessage(btn.dataset.question));
});

function resetChat(){
  messages.innerHTML = `<div class="welcome">
    <div class="welcome-icon">✦</div>
    <h2>Hi! How can I help you today?</h2>
    <p>I’m your virtual student-support assistant. Choose a topic or type your question below.</p>
    <div class="quick-grid">
      <button class="quick" data-question="How can I check my attendance?"><b>▣</b><span>Attendance</span><small>Check rules & status</small></button>
      <button class="quick" data-question="When are the exams?"><b>◷</b><span>Examinations</span><small>Dates & preparation</small></button>
      <button class="quick" data-question="What documents do I need for admission?"><b>▤</b><span>Admissions</span><small>Documents & process</small></button>
      <button class="quick" data-question="How can I contact student support?"><b>♧</b><span>Student Services</span><small>Get campus assistance</small></button>
    </div>
  </div>`;
  messages.querySelectorAll("[data-question]").forEach(btn => btn.addEventListener("click", () => sendMessage(btn.dataset.question)));
}
newChatBtn.addEventListener("click", resetChat);
clearBtn.addEventListener("click", resetChat);
document.getElementById("resetTopic").addEventListener("click", resetChat);

document.querySelectorAll(".nav-item").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-item").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    const view = btn.dataset.view;
    document.querySelectorAll(".view").forEach(x => x.classList.remove("active"));
    document.getElementById(view + "View").classList.add("active");
    document.getElementById("pageTitle").textContent =
      view === "chat" ? "AI Student Assistant" : view === "help" ? "Help Center" : "About Project";
    sidebar.classList.remove("open");
  });
});
menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
