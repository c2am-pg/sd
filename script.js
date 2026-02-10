const form = document.getElementById("classForm");
const list = document.getElementById("list");

form.addEventListener("submit", async e => {
  e.preventDefault();

  const data = {
    course: course.value,
    school: school.value,
    days: days.value,
    time: time.value,
    credits: credits.value,
    email: email.value,
    studentStatus: studentStatus.value,
    workStatus: workStatus.value
  };

  await fetch("/api/classes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  form.reset();
  loadClasses();
});

async function loadClasses() {
  const res = await fetch("/api/classes");
  const classes = await res.json();

  list.innerHTML = "";
  classes.forEach(c => {
    list.innerHTML += `
      <div class="card">
        <strong>${c.course}</strong> (${c.school})<br>
        ${c.days} • ${c.time}<br>
        ${c.credits} credits<br>
        ${c.studentStatus} | ${c.workStatus}
      </div>
    `;
  });
}

loadClasses();
