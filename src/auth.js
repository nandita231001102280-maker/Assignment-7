// JWT simulation for learning only: a real token is created and verified by a server
const encode = (obj) => btoa(JSON.stringify(obj)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
const decode = (part) => JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));

export function createToken(username, remember) {
  const hours = remember ? 24 * 7 : 1;
  const header = encode({ alg: "none", typ: "JWT" });
  const payload = encode({ sub: encodeURIComponent(username), exp: Date.now() / 1000 + hours * 3600 });
  return `${header}.${payload}.simulated-signature`;
}

export function getUser() {
  try {
    const token = localStorage.getItem("token") ?? sessionStorage.getItem("token");
    const { sub, exp } = decode(token.split(".")[1]);
    return exp > Date.now() / 1000 ? decodeURIComponent(sub) : null;
  } catch {
    return null;
  }
}

export function saveToken(token, remember) {
  clearToken();
  (remember ? localStorage : sessionStorage).setItem("token", token);
}

export function clearToken() {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
}
