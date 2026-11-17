// ---------------------------------------------------------------
// Matchbooks for the "Strike a match" section.
// Edit this list to change the labels, colors, notes, or positions.
//   x, y  = where it sits on the board (percent from the top-left)
//   r     = tilt in degrees
//   tall  = true for the upright matchbook shape
//   link, linkText = optional link shown under the note
// ---------------------------------------------------------------
const matchbooks = [
  { label: "projects", color: "#23324F", text: "#EEF0F5", x: 4, y: 6, r: -4, tall: false,
    note: "A site privacy scanner, a Linux hardening lab, a movie and song recommender, and an age check that uses your hand size.",
    link: "#projects", linkText: "see my projects" },
  { label: "my resume", color: "#B8C09A", x: 30, y: 4, r: 3, tall: true,
    note: "Three companies, four internships, all on one page.",
    link: "resume.pdf", linkText: "open my resume" },
  { label: "how I got into coding", color: "#EFDDA6", x: 47, y: 8, r: -2, tall: false,
    note: "Video games! My dad signed me up for a game development class and my first game was a tomato dodging falling knives." },
  { label: "data science vs cyber", color: "#E9C3C0", x: 74, y: 5, r: 5, tall: false,
    note: "Why choose? I use data science to make security faster, sorting thousands of scan results to find what actually matters." },
  { label: "experience", color: "#A48068", text: "#FBF7F3", x: 3, y: 34, r: 6, tall: false,
    note: "Cyber security at Wells Fargo and PBS (twice), and software engineering at Unissant.",
    link: "#work", linkText: "see my experience" },
  { label: "videography", color: "#AFC8DF", x: 83, y: 32, r: -6, tall: true,
    note: "I make cinematic videos of my trips. Living in Europe this semester means a lot of footage." },
  { label: "study abroad", color: "#7090C0", text: "#F4F6FB", x: 6, y: 64, r: -3, tall: true,
    note: "Fall 2026 in Valencia, Spain, living with a Spanish host mom." },
  { label: "clubs", color: "#CDC2DB", x: 24, y: 76, r: 4, tall: false,
    note: "Girls Who Code (PR committee), ML @ UVA, Society of Women Engineers, Kappa Theta Pi and Madison House." },
  { label: "interests", color: "#E2D4CF", x: 47, y: 79, r: -5, tall: false,
    note: "Hiking, cooking Spanish tapas, bullet journaling and Mario Kart." },
  { label: "the stats", color: "#F7F4F4", x: 66, y: 72, r: 7, tall: true,
    note: "The numbers from my internships, packed into a bag.",
    link: "#stats", linkText: "see the stats" },
  { label: "say hi", color: "#B9D3D0", x: 80, y: 82, r: -4, tall: false,
    note: "Email, LinkedIn and GitHub are on my postcard.",
    link: "#contact", linkText: "go to contact" }
];

const board = document.getElementById("matchbooks");
const noteBox = document.getElementById("match-note");
const defaultNote = noteBox.textContent;
let current = null;

for (let index = 0; index < matchbooks.length; index++) {
  const book = matchbooks[index];

  const button = document.createElement("button");
  button.className = "matchbook";
  if (book.tall) {
    button.classList.add("tall");
  }
  button.style.setProperty("--x", book.x + "%");
  button.style.setProperty("--y", book.y + "%");
  button.style.setProperty("--r", book.r + "deg");
  button.style.setProperty("--c", book.color);
  if (book.text) {
    button.style.setProperty("--t", book.text);
  }
  if (book.color === "#F7F4F4") {
    button.style.outline = "1px solid #D6CFD2";
  }
  button.setAttribute("aria-pressed", "false");

  const label = document.createElement("span");
  label.className = "label";
  label.textContent = book.label;
  button.appendChild(label);

  button.addEventListener("click", function () {
    if (current === button) {
      // tapping the same matchbook again puts it back
      button.classList.remove("on");
      button.setAttribute("aria-pressed", "false");
      noteBox.textContent = defaultNote;
      noteBox.classList.remove("lit");
      current = null;
    } else {
      if (current !== null) {
        current.classList.remove("on");
        current.setAttribute("aria-pressed", "false");
      }
      button.classList.add("on");
      button.setAttribute("aria-pressed", "true");
      noteBox.textContent = book.note;
      if (book.link) {
        const goLink = document.createElement("a");
        goLink.className = "note-link";
        goLink.href = book.link;
        goLink.textContent = book.linkText;
        if (book.link.endsWith(".pdf")) {
          goLink.target = "_blank";
        }
        noteBox.appendChild(document.createElement("br"));
        noteBox.appendChild(goLink);
      }
      noteBox.classList.add("lit");
      current = button;
    }
  });

  board.appendChild(button);
}
