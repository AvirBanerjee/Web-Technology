# Unit V: Working with Data and APIs

## 1. JSON

JSON (JavaScript Object Notation) is a text format used to send data between a server and a browser. It looks like a JavaScript object, but it is only text.

```json
{
    "id": 1,
    "name": "Ravi",
    "isStudent": true,
    "marks": [78, 85, 92],
    "address": { "city": "Bhilai" },
    "middleName": null
}
```

**Rules**
- Keys and strings must use double quotes.
- No trailing commas, no comments, no functions.
- Allowed values: string, number, boolean, `null`, array, object.

**Converting**

```js
const student = { name: "Ravi", marks: [78, 85, 92] };

const text = JSON.stringify(student);   // object to JSON text
const obj = JSON.parse(text);           // JSON text to object
console.log(obj.name);                  // "Ravi"
```

`JSON.parse()` throws an error on invalid JSON, so it can be placed inside `try/catch`.

**Reading nested JSON**

```js
const response = { data: { users: [{ name: "Ravi", skills: ["HTML", "CSS"] }] } };
console.log(response.data.users[0].skills[1]);   // "CSS"
console.log(response.data?.users?.[0]?.name);    // safe access with optional chaining
```

---

## 2. APIs

An API (Application Programming Interface) is a way for one program to request data from another. On the web, it is usually a URL that returns JSON instead of an HTML page.

**REST convention**: the URL names the data and the HTTP method (Unit I) names the action.

| Action | Method | Example |
|---|---|---|
| Get all | GET | `/posts` |
| Get one | GET | `/posts/5` |
| Create | POST | `/posts` |
| Update | PUT / PATCH | `/posts/5` |
| Delete | DELETE | `/posts/5` |

**Parts of an API URL**

```
https://jsonplaceholder.typicode.com/posts?userId=1&_limit=3
         base URL                    endpoint   query parameters
```

**Free practice APIs (no sign-up)**

| API | Example endpoint |
|---|---|
| JSONPlaceholder | `https://jsonplaceholder.typicode.com/users` |
| PokeAPI | `https://pokeapi.co/api/v2/pokemon/pikachu` |
| DummyJSON | `https://dummyjson.com/quotes/random` |

Pasting a GET endpoint in the address bar shows the raw JSON. The Network tab in DevTools (Unit I) shows the method, status code, and response of every API call.

---

## 3. Promises

JavaScript does not freeze the page while waiting for a slow task such as a network request. It starts the task and handles the result later.

```js
console.log("1");
setTimeout(() => console.log("2"), 2000);
console.log("3");
// Output: 1, 3, 2
```

A **Promise** is an object that stands for a value that will be available later.

| State | Meaning |
|---|---|
| Pending | Work in progress |
| Fulfilled | Finished successfully, holds a result |
| Rejected | Failed, holds an error |

A promise changes state only once, from pending to fulfilled or rejected.

**Using a promise**

```js
promise
    .then((result) => console.log(result))   // runs on success
    .catch((error) => console.log(error))    // runs on failure
    .finally(() => console.log("Done"));     // runs always
```

**Chaining**: each `.then()` returns a new promise, and its return value goes to the next step. A failure anywhere skips to the nearest `.catch()`.

```js
Promise.resolve(5)
    .then((n) => n * 2)
    .then((n) => console.log(n));   // 10
```

**Waiting for several promises**

```js
Promise.all([promiseA, promiseB]).then((results) => console.log(results));
```

`Promise.all` finishes when all promises finish, and fails if any one fails.

---

## 4. fetch

`fetch()` makes HTTP requests from the browser and returns a promise.

```js
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then((response) => response.json())
    .then((user) => console.log(user.name))
    .catch((error) => console.log("Failed:", error));
```

There are two `.then()` calls because `fetch` resolves when the response headers arrive, and reading the body with `response.json()` is a second asynchronous step.

**Response properties**

| Property | Meaning |
|---|---|
| `response.ok` | `true` for status 200 to 299 |
| `response.status` | Status code, such as `404` |
| `response.json()` | Reads the body as JSON (returns a promise) |
| `response.text()` | Reads the body as text (returns a promise) |

**Important**: `fetch` does not reject on a 404 or 500 response. It rejects only when the request cannot be completed (for example, no internet). Check `response.ok` manually:

```js
fetch(url)
    .then((response) => {
        if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
        return response.json();
    })
    .then((data) => console.log(data))
    .catch((error) => console.log(error.message));
```

**Query parameters**

```js
fetch("https://jsonplaceholder.typicode.com/posts?userId=1&_limit=3");
```

**POST request**

```js
fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: "My post", body: "Hello", userId: 1 })
})
    .then((response) => response.json())
    .then((created) => console.log(created));
```

The `body` must be a string, so the object is converted with `JSON.stringify`. JSONPlaceholder replies as if the post was created, but it does not save anything.

---

## 5. async and await

`async` and `await` give promise code a straight-line, easy-to-read form.

**Rules**
- A function marked `async` always returns a promise.
- `await` works only inside an `async` function. It pauses that function until the promise finishes and returns the result; the rest of the page keeps working.

```js
async function getUser() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users/1");
    const user = await response.json();
    console.log(user.name);
}

getUser();
```

**Returning a value**: the caller must also use `await` (or `.then`).

```js
async function getUserName(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
    const user = await res.json();
    return user.name;
}

async function main() {
    console.log(await getUserName(3));
}
main();
```

**Parallel requests**: when requests do not depend on each other, start them together.

```js
const [resA, resB] = await Promise.all([fetch(urlA), fetch(urlB)]);
```

**Common mistake**: forgetting `await` gives a promise instead of the data.

```js
const res = fetch(url);   // res is a Promise, so res.ok is undefined
```

---

## 6. Error Handling

| Failure | Example | Does `fetch` reject? |
|---|---|---|
| Network error | No internet, wrong domain | Yes |
| HTTP error | 404, 500 | No, check `response.ok` |
| Invalid JSON | Server returned HTML | `response.json()` rejects |

**try / catch / finally**

```js
async function loadUser(id) {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        if (!response.ok) {
            throw new Error(`Request failed with status ${response.status}`);
        }
        const user = await response.json();
        console.log(user.name);
    } catch (error) {
        console.log("Something went wrong:", error.message);
    } finally {
        console.log("Request finished");
    }
}

loadUser(1);      // works
loadUser(9999);   // Request failed with status 404
```

- `try`: code that may fail.
- `catch`: runs when the code throws or an awaited promise rejects.
- `finally`: always runs; good for hiding a loading message.
- `throw new Error("message")`: creates an error on purpose.

**Show a friendly message to the user**; keep technical details for the Console.

```js
catch (error) {
    console.error(error);
    messageBox.textContent = "Could not load data. Please try again.";
}
```

**Common Console errors**

| Message | Usual cause |
|---|---|
| `Failed to fetch` | No internet, wrong URL, or blocked by the server |
| `Unexpected token < in JSON` | Server returned an HTML page instead of JSON |
| `Cannot read properties of undefined` | Reading a field that is not in the data |

---

## 7. State-Based UI Thinking

**State** is the data that decides what the page shows right now. When the state changes, the page is drawn again from it.

```
User action  ->  update state  ->  render(state)  ->  page shows the new view
```

```js
const state = {
    status: "idle",    // "idle" | "loading" | "success" | "error"
    users: [],
    searchText: ""
};
```

**Every data screen has four views**

| Status | What the user sees |
|---|---|
| Loading | "Loading..." message |
| Success | The list or cards |
| Empty | "No results found" |
| Error | A clear error message |

**Rules**
1. Keep data in variables (the state), not inside the DOM.
2. Event handlers only change the state and then call `render()`.
3. `render()` only reads the state and draws the page.
4. Calculate derived values (such as a filtered list) inside `render()` so they never become out of date.

---

## 8. Dynamic Content Rendering

Rendering means turning data into elements on the page.

**Method 1: createElement**

```js
function renderUsers(users) {
    const list = document.querySelector("#userList");
    list.innerHTML = "";                          // clear old content first

    users.forEach((user) => {
        const li = document.createElement("li");
        li.textContent = `${user.name} (${user.email})`;
        list.appendChild(li);
    });
}
```

**Method 2: template literals with map**

```js
function renderCards(users) {
    document.querySelector("#cards").innerHTML = users.map((user) => `
        <div class="card" data-id="${user.id}">
            <h3>${user.name}</h3>
            <p>${user.email}</p>
        </div>
    `).join("");
}
```

`map` turns each item into an HTML string and `join("")` merges the strings into one.

**Rendering all four views**

```js
function render() {
    const app = document.querySelector("#app");

    if (state.status === "loading") {
        app.innerHTML = "<p>Loading...</p>";
    } else if (state.status === "error") {
        app.innerHTML = "<p>Could not load data.</p>";
    } else if (state.users.length === 0) {
        app.innerHTML = "<p>No results found.</p>";
    } else {
        app.innerHTML = state.users.map((u) => `<div class="card">${u.name}</div>`).join("");
    }
}
```

**Security**: data from an API or a user may contain HTML such as `<script>`. Use `textContent` for plain text instead of `innerHTML` when the data is not trusted.

**Events on rendered content**: because cards are redrawn, use event delegation (Unit IV) with one listener on the container.

```js
document.querySelector("#cards").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) console.log("Clicked user id:", card.dataset.id);
});
```

---

## 9. Building Interactive Components

All components follow the same pattern: keep **state**, write a **render** function, and let **events** change the state.

### 9.1 Fetch and Display on Button Click

```html
<button id="loadBtn">Load Users</button>
<p id="message"></p>
<div id="cards"></div>
```

```js
const state = { status: "idle", users: [] };
const loadBtn = document.querySelector("#loadBtn");
const message = document.querySelector("#message");
const cards = document.querySelector("#cards");

function render() {
    message.textContent = "";
    cards.innerHTML = "";

    if (state.status === "loading") {
        message.textContent = "Loading...";
    } else if (state.status === "error") {
        message.textContent = "Could not load users. Please try again.";
    } else if (state.status === "success") {
        cards.innerHTML = state.users.map((u) => `
            <div class="card"><h3>${u.name}</h3><p>${u.email}</p></div>
        `).join("");
    }
}

async function loadUsers() {
    state.status = "loading";
    loadBtn.disabled = true;
    render();

    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        state.users = await res.json();
        state.status = "success";
    } catch (error) {
        state.status = "error";
    } finally {
        loadBtn.disabled = false;
        render();
    }
}

loadBtn.addEventListener("click", loadUsers);
```

### 9.2 Live Search and Filter

Fetch once, keep the data in state, and filter it as the user types.

```js
const state = { users: [], searchText: "" };

function render() {
    const text = state.searchText.toLowerCase();
    const filtered = state.users.filter((u) => u.name.toLowerCase().includes(text));

    const cards = document.querySelector("#cards");
    cards.innerHTML = filtered.length === 0
        ? "<p>No results found.</p>"
        : filtered.map((u) => `<div class="card">${u.name}</div>`).join("");
}

document.querySelector("#search").addEventListener("input", (e) => {
    state.searchText = e.target.value.trim();
    render();
});

async function init() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    state.users = await res.json();
    render();
}
init();
```

### 9.3 Search an API by Name (PokeAPI)

```js
async function searchPokemon() {
    const result = document.querySelector("#result");
    const name = document.querySelector("#pokeInput").value.trim().toLowerCase();
    if (!name) {
        result.textContent = "Please enter a name.";
        return;
    }

    result.textContent = "Loading...";

    try {
        const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
        if (res.status === 404) {
            result.textContent = "Pokemon not found.";
            return;
        }
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const p = await res.json();
        result.innerHTML = `
            <h3>${p.name}</h3>
            <img src="${p.sprites.front_default}" alt="${p.name}">
            <p>Types: ${p.types.map((t) => t.type.name).join(", ")}</p>
        `;
    } catch (error) {
        result.textContent = "Something went wrong. Please try again.";
    }
}

document.querySelector("#pokeBtn").addEventListener("click", searchPokemon);
```

Handling the 404 separately gives a specific message for "not found" and a general message for all other errors.

---

## Summary of Unit V

- JSON is a text format for data; `JSON.stringify` converts an object to text and `JSON.parse` converts text back to an object. Keys and strings need double quotes.
- An API is a URL that provides data or actions; REST uses GET, POST, PUT, PATCH, and DELETE on resource URLs, with query parameters for filtering.
- Slow tasks run asynchronously, and a Promise (pending, fulfilled, rejected) delivers the result through `.then()`, `.catch()`, and `.finally()`.
- `fetch()` returns a promise for the response, and `response.json()` returns a second promise for the data. `fetch` does not reject on 404 or 500, so `response.ok` must be checked.
- `async` and `await` make promise code read in a straight line; independent requests can run together with `Promise.all`.
- Errors are handled with `try`, `catch`, and `finally`; show friendly messages to users and keep the technical details in the Console.
- State-based UI thinking keeps data in variables and redraws the view from it: user action, update state, render. Every data screen needs loading, success, empty, and error views.
- Dynamic rendering turns data into elements with `createElement` or `map` and template literals; use `textContent` for untrusted data and event delegation for rendered elements.
- Interactive components such as fetch on click, live search, and name lookup are all built with the same state, render, event pattern.
