// Создаёт хэш пароля администратора для переменной ADMIN_PASSWORD_HASH.
// Запуск: npm run hash-password -- "ВашНадёжныйПароль"
import { randomBytes, scryptSync } from "node:crypto";

const password = process.argv[2];
if (!password || password.length < 8) {
  console.error('Укажите пароль не короче 8 символов: npm run hash-password -- "ВашПароль"');
  process.exit(1);
}
const salt = randomBytes(16);
const hash = scryptSync(password, salt, 64, { N: 16384, r: 8, p: 1 });
const value = `scrypt:${salt.toString("base64url")}:${hash.toString("base64url")}`;
console.log("\nСкопируйте строку ниже в переменную ADMIN_PASSWORD_HASH (.env.local и Vercel):\n");
console.log(value + "\n");
console.log("Секрет для ADMIN_SESSION_SECRET (тоже скопируйте):\n");
console.log(randomBytes(32).toString("base64url") + "\n");
