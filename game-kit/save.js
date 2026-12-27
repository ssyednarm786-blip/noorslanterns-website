// Saves on this device only. The game still runs when a browser refuses to save.
export class Save {
  constructor(name, fresh) { this.name = name; this.works = true; this.data = fresh; try { const t = localStorage.getItem(name); if (t) { const d = JSON.parse(t); if (d && typeof d === "object") this.data = { ...fresh, ...d, set: { ...fresh.set, ...d.set } }; } localStorage.setItem(name, JSON.stringify(this.data)); } catch { this.works = false; } }
  keep() { try { localStorage.setItem(this.name, JSON.stringify(this.data)); this.works = true; } catch { this.works = false; } return this.works; }
}
