# ⚛️ React Concepts — Props, State, useState, useEffect

An interactive demo app covering the four core React concepts with live examples.

## 📦 Concepts Covered

| Concept | Description |
|---|---|
| **Props** | Read-only data passed from parent → child |
| **State** | Internal data that a component owns and can change |
| **useState** | Hook to add state to functional components |
| **useEffect** | Hook to run side effects after render |

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
src/
├── App.jsx                  # Root component + tab navigation
├── App.css                  # Global styles
└── components/
    ├── PropsDemo.jsx        # Props example — ProfileCard
    ├── StateDemo.jsx        # State example — LightSwitch + ShoppingCart
    ├── UseStateDemo.jsx     # useState — Counter, NameForm, ThemeBuilder
    └── UseEffectDemo.jsx    # useEffect — 3 dependency array patterns
```

## 🎓 Key Takeaways

- **Props** flow downward and are immutable inside the child
- **State** triggers re-renders when updated via the setter function
- **useState** returns `[value, setter]` — always use the setter, never mutate directly
- **useEffect** runs after paint; clean up subscriptions/timers in the return function
