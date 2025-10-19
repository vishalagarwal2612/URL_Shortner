import argon2 from "argon2";

async function HashPassword (password) {
    return argon2.hash(password);
};

async function VerifyPassword (hashedpassword , password) {
    return argon2.verify(hashedpassword , password);
}

const p1 = "Vishal@123";
const p2 = "Vishal@456";

const h1 = await HashPassword(p1);
const h2 = await HashPassword(p2);

console.log(await VerifyPassword(h1 , p1));
console.log(await VerifyPassword(h1 , p2));
console.log(await VerifyPassword(h2 , p1));
console.log(await VerifyPassword(h2 , p2));