// ============================================================
// PROPS DEMO
// Props are read-only inputs passed from parent to child.
// The parent controls the data; the child just displays it.
// ============================================================

// ---- Child Component ----
function ProfileCard({ name, role, avatar, skills, isOnline }) {
  return (
    <div className="profile-card">
      <div className="profile-avatar">
        <span className="avatar-emoji">{avatar}</span>
        <span className={`status-dot ${isOnline ? "online" : "offline"}`} />
      </div>
      <div className="profile-info">
        <h3 className="profile-name">{name}</h3>
        <p className="profile-role">{role}</p>
        <div className="skill-tags">
          {skills.map((skill) => (
            <span key={skill} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
        <p className={`status-text ${isOnline ? "online" : "offline"}`}>
          {isOnline ? "🟢 Online" : "🔴 Offline"}
        </p>
      </div>
    </div>
  );
}

// ---- Parent Component (sends props down) ----
export default function PropsDemo() {
  const developers = [
    {
      name: "Arjun Sharma",
      role: "Frontend Developer",
      avatar: "👨‍💻",
      skills: ["React", "CSS", "JavaScript"],
      isOnline: true,
    },
    {
      name: "Priya Mehta",
      role: "Backend Developer",
      avatar: "👩‍💻",
      skills: ["Node.js", "MongoDB", "Express"],
      isOnline: false,
    },
    {
      name: "Rohan Verma",
      role: "Full Stack Dev",
      avatar: "🧑‍💻",
      skills: ["React", "Python", "Docker"],
      isOnline: true,
    },
  ];

  return (
    <div className="demo-container">
      <div className="concept-header">
        <span className="concept-badge">📦 Props</span>
        <h2>Passing Data from Parent → Child</h2>
        <p className="concept-desc">
          The <code>App</code> (parent) holds the data. Each{" "}
          <code>ProfileCard</code> (child) receives data as props and renders
          it. The child <strong>cannot</strong> modify props — they are
          read-only.
        </p>
      </div>

      <div className="code-hint">
        <pre>{`// Parent passes props ↓
<ProfileCard
  name="Arjun Sharma"
  role="Frontend Developer"
  avatar="👨‍💻"
  skills={["React", "CSS", "JS"]}
  isOnline={true}
/>

// Child receives props ↓
function ProfileCard({ name, role, avatar, skills, isOnline }) {
  return <div>{name} — {role}</div>;
}`}</pre>
      </div>

      <div className="cards-grid">
        {developers.map((dev) => (
          <ProfileCard key={dev.name} {...dev} />
        ))}
      </div>
    </div>
  );
}
