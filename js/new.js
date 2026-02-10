const str = '{"email": "admin@gmail.com"}';

const user = JSON.parse(str);

console.log(user.email);

const cat = {
    name: "Kitty"
}

const catAsString = JSON.stringify(cat)
console.log(catAsString);