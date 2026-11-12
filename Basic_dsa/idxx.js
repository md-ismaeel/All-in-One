const obj = {
    name: "ismail",
    age: 24,
    city: "mumbai",
    address: {
        street: "abc",
        city: "pune",
        state: "maharashtra",
        ext: {
            a: 1,
            b: 2
        }
    }
}

// Method 1: structuredClone (recommended for supported data types).
const structuredCopy = structuredClone(obj);

// Method 2: JSON serialization (only for JSON-compatible data).
const jsonCopy = JSON.parse(JSON.stringify(obj));

// Method 3: recursive copy (works here for nested plain objects and arrays).
function recursiveCopy(value) {
    if (value === null || typeof value !== "object") {
        return value;
    }

    const copy = Array.isArray(value) ? [] : {};
    for (const key of Object.keys(value)) {
        copy[key] = recursiveCopy(value[key]);
    }
    return copy;
}

const customCopy = recursiveCopy(obj);

// Method 4: Lodash, if the lodash package is installed.
// const lodashCopy = _.cloneDeep(obj);

structuredCopy.address.ext.a = 10;
jsonCopy.address.ext.a = 20;
customCopy.address.ext.a = 30;

console.log("Original:", obj.address.ext.a); // 1
console.log("structuredClone:", structuredCopy.address.ext.a); // 10
console.log("JSON copy:", jsonCopy.address.ext.a); // 20
console.log("Recursive copy:", customCopy.address.ext.a); // 30

// Spread syntax and Object.assign() make shallow copies, not deep copies.
const shallowCopy = { ...obj };
console.log("Shallow nested object is shared:", shallowCopy.address === obj.address); // true
