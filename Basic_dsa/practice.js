// let a = {};
// let b = { key: "b" };
// let c = { key: "c" };

// a[b] = 123;
// a[c] = 456;

// console.log(a[b]);

// const obj = {
//   a: "foo",
//   b: function () {
//     console.log(this.a);
//   },
// };

// const c = obj.b;

// obj.b();
// c();

// const arr = [1, 2, 3, 4, 5];

// for (var i = 0; i < arr.length; i++) {
//   setTimeout(function () {
//     console.log(i);
//   }, 1000);
// }

// 2. 'this' is lexically inherited, not dynamically bound
const obj = {
  name: "John",
  regularFunc: function () {
    console.log(this.name); // 'John'
  },
  arrowFunc: () => {
    console.log(this.name); // undefined (this refers to parent scope)
  },
};

// obj.regularFunc()
// obj.arrowFunc();

function calculateDiscount(price, discountPercent) {
  return price * (1 - discountPercent / 100);
}

// console.log(calculateDiscount(550, 50));

const new1 = import.meta.dirname;
console.log("1111111111",new1);
