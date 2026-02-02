# Node2Know — Express Routers (No Base Path)

This repo introduces **Express Routers**: “mini-app instances” that help you organize routes into separate files.

In this version, we mount the router **without** a base path:

```js
app.use(thingRouter);
```

That means the router must define **full paths**:

- `/things`
- `/things/:id`

(Next repo: we’ll mount with a base path so the router can use shorter paths.)

---

## ✅ Prereqs

- **Node.js**
- **npm**

Check:

```bash
node -v
npm -v
```

---

## 📦 Install

```bash
npm install
```

---

## ▶️ Run

```bash
npm start
```

---

## 🧪 Try it

- `http://localhost:3000/things`
- `http://localhost:3000/things/42`

---

## 👀 Watch mode

```bash
npm run watch
```

Stop with:
- `Ctrl + C`

---

## 🧠 Key idea

### Router file defines routes
`routes/thingRouter.js` contains:

```js
router.get("/things", ...)
router.get("/things/:id", ...)
```

### App mounts the router
`app.js` mounts it like this:

```js
app.use(thingRouter);
```

No base path means “use these routes exactly as written.”

---

## 📁 Project Structure

```txt
.
├── app.js
├── package.json
└── routes/
    └── thingRouter.js
```

---

## Repo

- https://github.com/ProfessorSolo/Node2Know-ExpressRoutersNoBase.git

---

## License

**Node2Know-LEARN-1.0**
