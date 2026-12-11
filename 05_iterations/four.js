const myObject = {
    js: "javascript",
    cpp: "c++",
    rb: "ruby",
    swift: "swift by app"
};
// for in

for(const key in myObject){
    // console.log(key);
    // console.log(myObject[key]);
}

const programming = ["js", "rb", "cpp", "py", "java"];
for(const key in programming){
    // console.log(key);
    // console.log(programming[key]);
}

const map = new Map();
map.set('IN', "India");
map.set('USA', "United States of America");
map.set('FR', "France");

// map is not iterable
for(const key in map){
    // console.log(key); // no output
}

