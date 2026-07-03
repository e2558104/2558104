/* ===== Reset ===== */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ===== Base ===== */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background: #f4f4f0;
  color: #1a1a18;
  min-height: 100vh;
  padding: 1.5rem;
  line-height: 1.6;
}

/* ===== Layout ===== */
.app {
  max-width: 720px;
  margin: 0 auto;
}

/* ===== Header ===== */
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.header h1 {
  font-size: 20px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 8px;
}

/* ===== Urgent badge ===== */
.badge {
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 20px;
  background: #fde8e8;
  color: #a32d2d;
  border: 0.5px solid #f09595;
  display: none;
}

.badge.show {
  display: inline-block;
}

/* ===== Notification banner ===== */
.notif-banner {
  display: none;
  align-items: center;
  gap: 8px;
  background: #faeeda;
  border: 0.5px solid #ef9f27;
  color: #854f0b;
  border-radius: 6px;
  padding: 8px 12px;
  font-size: 13px;
  margin-bottom: 12px;
}

.notif-banner.show {
  display: flex;
}

.notif-banner .ti-alarm {
  font-size: 16px;
  flex-shrink: 0;
}

.notif-close {
  margin-left: auto;
  background: transparent;
  border: none;
  cursor: pointer;
  color: inherit;
  font-size: 18px;
  line-height: 1;
}

/* ===== Section card ===== */
.section {
  background: #fff;
  border: 0.5px solid #d8d6cc;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 13px;
  font-weight: 500;
  color: #5a5a56;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 6px;
}

/* ===== Form ===== */
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-bottom: 8px;
}

.form-row.full {
  grid-template-columns: 1fr;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  font-size: 12px;
  color: #888780;
  margin-bottom: 3px;
}

input,
textarea {
  width: 100%;
  font-size: 13px;
  padding: 6px 10px;
  border: 0.5px solid #d8d6cc;
  border-radius: 6px;
  background: #f8f8f5;
  color: #1a1a18;
  font-family: inherit;
  outline: none;
  transition: border-color 0.15s, box-shadow 0.15s;
}

input:focus,
textarea:focus {
  border-color: #378add;
  box-shadow: 0 0 0 2px #e6f1fb;
}

textarea {
  resize: none;
  height: 52px;
}

/* ===== Add button ===== */
.btn-add {
  width: 100%;
  margin-top: 8px;
  padding: 8px;
  font-size: 13px;
  font-weight: 500;
  border: 0.5px solid #185fa5;
  border-radius: 6px;
  background: #e6f1fb;
  color: #185fa5;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-family: inherit;
  transition: background 0.15s, color 0.15s;
}

.btn-add:hover {
  background: #185fa5;
  color: #fff;
}

/* ===== Status bar ===== */
.status-bar {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.stat {
  font-size: 12px;
  padding: 3px 10px;
  border-radius: 20px;
  background: #f8f8f5;
  border: 0.5px solid #d8d6cc;
  color: #5a5a56;
}

.stat.danger {
  background: #fde8e8;
  color: #a32d2d;
  border-color: #f09595;
}

/* ===== Filter buttons ===== */
.filter-row {
  display: flex;
  gap: 6px;
  margin-bottom: 10px;
}

.filter-btn {
  font-size: 12px;
  padding: 4px 12px;
  border-radius: 20px;
  border: 0.5px solid #d8d6cc;
  background: transparent;
  color: #5a5a56;
  cursor: pointer;
  font-family: inherit;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.filter-btn.active {
  background: #e6f1fb;
  color: #185fa5;
  border-color: #85b7eb;
}

/* ===== Task list ===== */
.task-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

/* ===== Task item ===== */
.task-item {
  display: grid;
  grid-template-columns: 1fr auto auto;
  align-items: start;
  gap: 12px;
  padding: 10px 12px;
  background: #f8f8f5;
  border: 0.5px solid #d8d6cc;
  border-radius: 6px;
  transition: border-color 0.15s, background 0.15s;
}

.task-item.done {
  opacity: 0.45;
}

.task-item.urgent {
  border-color: #f09595;
  background: #fde8e8;
}

.task-title {
  font-size: 14px;
  font-weight: 500;
  line-height: 1.3;
}

.task-title.done-text {
  text-decoration: line-through;
  color: #888780;
}

.task-meta {
  font-size: 12px;
  color: #5a5a56;
  margin-top: 2px;
  display: flex;
  align-items: center;
  gap: 4px;
}

.task-memo {
  font-size: 12px;
  color: #888780;
  margin-top: 3px;
}

/* ===== Remaining time ===== */
.remaining {
  font-size: 12px;
  font-weight: 500;
  white-space: nowrap;
  text-align: right;
  padding-top: 2px;
}

.remaining.ok     { color: #3b6d11; }
.remaining.warn   { color: #854f0b; }
.remaining.danger { color: #a32d2d; }
.remaining.over   { color: #888780; }

/* ===== Task action buttons ===== */
.task-actions {
  display: flex;
  flex-direction: column;
  gap: 4px;
  align-items: flex-end;
}

.btn-done {
  font-size: 12px;
  padding: 4px 10px;
  border: 0.5px solid #d8d6cc;
  border-radius: 6px;
  background: transparent;
  color: #5a5a56;
  cursor: pointer;
  white-space: nowrap;
  display: flex;
  align-items: center;
  gap: 4px;
  font-family: inherit;
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}

.btn-done:hover {
  background: #eaf3de;
  color: #3b6d11;
  border-color: #97c459;
}

.btn-del {
  background: transparent;
  border: none;
  color: #888780;
  cursor: pointer;
  padding: 2px 4px;
  font-size: 14px;
  line-height: 1;
  transition: color 0.15s;
}

.btn-del:hover {
  color: #a32d2d;
}

/* ===== Empty state ===== */
.empty {
  text-align: center;
  padding: 2rem;
  color: #888780;
  font-size: 13px;
}

.empty .ti {
  font-size: 28px;
  display: block;
  margin-bottom: 8px;
}

/* ===== Responsive ===== */
@media (max-width: 500px) {
  .form-row {
    grid-template-columns: 1fr;
  }
  .task-item {
    grid-template-columns: 1fr auto;
  }
  .remaining {
    display: none;
  }
}

/* ===== Dark mode ===== */
@media (prefers-color-scheme: dark) {
  body {
    background: #1c1c1a;
    color: #e8e6de;
  }
  .section {
    background: #2a2a28;
    border-color: #444441;
  }
  .section-title {
    color: #a0a09a;
  }
  input, textarea {
    background: #222220;
    border-color: #444441;
    color: #e8e6de;
  }
  input:focus, textarea:focus {
    border-color: #378add;
    box-shadow: 0 0 0 2px rgba(12,68,124,0.3);
  }
  .task-item {
    background: #222220;
    border-color: #444441;
  }
  .task-item.urgent {
    background: #3d2020;
    border-color: #791f1f;
  }
  .task-meta  { color: #a0a09a; }
  .task-memo  { color: #6a6a66; }
  .btn-done   { color: #a0a09a; border-color: #444441; }
  .stat       { background: #222220; border-color: #444441; color: #a0a09a; }
  .badge      { background: #3d2020; color: #f09595; border-color: #791f1f; }
  .notif-banner { background: #2e2510; border-color: #854f0b; color: #ef9f27; }
  .remaining.ok     { color: #97c459; }
  .remaining.warn   { color: #ef9f27; }
  .remaining.danger { color: #f09595; }
  .filter-btn.active { background: #0c447c; color: #85b7eb; border-color: #185fa5; }
  .btn-add    { background: #0c447c; color: #85b7eb; border-color: #185fa5; }
  .btn-add:hover { background: #378add; color: #fff; }
}
