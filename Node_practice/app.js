function greeting(name) {
  console.log(`Good morning ${name}`);
}

const hi = (name) => {
  return `Hello ${name}`;
};

const users = ["ismail", "rajesh", "sandeep", "ismail", "sandeep", "sandeep"];
const uniqUsers1 = [...new Set(users)];

const countProperty = Object.entries(users).length;
console.log("countProperty", countProperty);

console.log(uniqUsers1);
export { greeting, hi };
