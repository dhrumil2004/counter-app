const user = {
  name: "Dhrumil",
  age: 20,
  skills: ["HTML", "CSS", "JavaScript"],
};

// Object's Methods

// entries()
console.log("Object.entries :", Object.entries(user));

// assign()
const assignUser = Object.assign({}, user);
console.log("Object.assign :", assignUser);

// structuredClone()
const clonedUser = structuredClone(user);
clonedUser.skills.push("React");
console.log("Old Skills :", user.skills);
console.log("Updated Skills :", clonedUser.skills);

// seal()
const sealedUser = Object.seal(user);
sealedUser.age = 21;
sealedUser.city = "Surat";
console.log("Object.seal :", sealedUser);

// freeze()
const frozenUser = Object.freeze(user);
frozenUser.age = 20;
console.log("Object.freeze :", frozenUser);

// Counter App Using Closures

console.log("CLOSURES");

function Counter() {
  let count = 0;

  return {
    increment: function () {
      count++;
      return count;
    },
    reset: function () {
      count = 0;
      return count;
    },
  };
}

const counter = Counter();

const incrementBtn = document.getElementById("increment");
const resetBtn = document.getElementById("reset");
const display = document.getElementById("display");

incrementBtn.addEventListener("click", function () {
  const newCount = counter.increment();
  display.textContent = `Count : ${newCount}`;
});

resetBtn.addEventListener("click", function () {
  const newCount = counter.reset();
  display.textContent = `Count : ${newCount}`;
});
