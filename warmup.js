// ================================
// A1. Variables & Data Types
// ================================

const title = "My First Note";
const isPinned = false;
const tags = ["personal", "todo"];

console.log(title, typeof title);
console.log(isPinned, typeof isPinned);
console.log(tags, typeof tags);

// ================================
// A2. Function
// ================================

function makeNote(title, content) {
  return {
    title,
    content,
    createdAt: new Date()
  };
}

console.log(makeNote("Shopping", "Buy milk and bread"));

// ================================
// A3. Arrays
// ================================

const notes = [
  { title: "Study", content: "Learn React" },
  { title: "Gym", content: "Workout at 6 PM" },
  { title: "Project", content: "Finish MERN assignment" }
];

const titles = notes.map(note => note.title);

console.log(titles);

// ================================
// A4. Destructuring
// ================================

const {
  title: firstTitle,
  content: firstContent
} = notes[0];

console.log(`${firstTitle}: ${firstContent}`);

// ================================
// A5. Async / Await
// ================================

async function getTodo() {
  const response = await fetch("https://jsonplaceholder.typicode.com/todos/1");
  const data = await response.json();

  console.log(data);
}

getTodo();