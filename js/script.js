// Pizza Cafe - San Fernando | script.js
document.addEventListener("DOMContentLoaded", () => {

  /* 1. NAV: highlight the link of the section you're viewing */
  const links = document.querySelectorAll(".navbar a");
  const sections = [...links]
    .map(a => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  function setActive() {
    const y = window.scrollY + 120;
    let current = sections[0];
    sections.forEach(sec => { if (sec.offsetTop <= y) current = sec; });
    links.forEach(a =>
      a.classList.toggle("active", a.getAttribute("href") === "#" + current.id));
  }
  window.addEventListener("scroll", setActive);
  setActive();

  /* 2. INQUIRY FORM: validate, then open email with the message ready */
  const form = document.getElementById("inquiryForm");
  const msg = document.getElementById("formMsg");
  const dateInput = document.getElementById("date");

  // no past dates
  dateInput.min = new Date().toLocaleDateString("en-CA"); // YYYY-MM-DD

  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.replace(/[\s-]/g, "");
    const type = document.getElementById("type").value;
    const date = document.getElementById("date").value;
    const message = document.getElementById("message").value.trim();

    const fail = text => { msg.style.color = "#b3261e"; msg.textContent = text; };

    if (name.length < 2) return fail("Please enter your name.");
    if (!/^(09|\+639)\d{9}$/.test(phone))
      return fail("Enter a valid PH mobile number (e.g. 0912 345 6789).");
    if (!date) return fail("Please pick a preferred date.");
    if (message.length < 5) return fail("Please write a short message.");

    const body =
      `Name: ${name}\nPhone: ${phone}\nRequest: ${type}\nDate: ${date}\n\n${message}`;
    window.location.href =
      "mailto:lovepablo17@gmail.com?subject=" +
      encodeURIComponent(`${type} inquiry - ${name}`) +
      "&body=" + encodeURIComponent(body);

    msg.style.color = "#2e7d32";
    msg.textContent = "Opening your email app... just press Send there!";
    form.reset();
  });

  /* 3. GALLERY: click an image to view it bigger */
  const box = document.createElement("div");
  box.className = "lightbox";
  box.innerHTML = '<img alt="">';
  document.body.appendChild(box);
  const big = box.querySelector("img");

  document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
      big.src = img.src;
      big.alt = img.alt;
      box.classList.add("open");
    });
  });
  box.addEventListener("click", () => box.classList.remove("open"));
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") box.classList.remove("open");
  });
});
