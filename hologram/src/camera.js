// Reads the markers on the wooden blocks. The camera's picture is drawn on a hidden canvas, searched for markers, and drawn
// over by the next one. It is never recorded, never saved and never sent. This file is only loaded when a grown-up turns
// the camera on.
import aruco from "js-aruco2";
import { Blocks, DICTIONARY, MARKERS } from "./blocks.js";

const WIDE = 640, EVERY = 1 / 20, COLORS = ["#3cc0b2", "#f2b84a", "#e8714e"];

export class Camera {
  static async start(video, marks) {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: { ideal: "environment" } } });
    try { video.srcObject = stream; await video.play(); } catch (e) { stream.getTracks().forEach((t) => t.stop()); throw e; }
    return new Camera(video, marks, stream);
  }
  constructor(video, marks, stream) {
    this.video = video; this.marks = marks; this.stream = stream; this.blocks = new Blocks(); this.wait = 0; this.canvas = document.createElement("canvas"); this.c = this.canvas.getContext("2d", { willReadFrequently: true }); this.finder = new aruco.AR.Detector({ dictionaryName: DICTIONARY, maxHammingDistance: 4 });
  }
  /** Looks about twenty times a second. Returns how far each ring should turn, or nothing when it did not look. */
  read(dt) {
    this.wait += dt; const v = this.video; if (this.wait < EVERY || v.readyState < 2 || !v.videoWidth) return null; const passed = this.wait; this.wait = 0;
    const w = WIDE, h = Math.round((WIDE * v.videoHeight) / v.videoWidth); if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = this.marks.width = w; this.canvas.height = this.marks.height = h; }
    this.c.drawImage(v, 0, 0, w, h); const found = this.finder.detect(this.c.getImageData(0, 0, w, h)).filter((m) => MARKERS.includes(m.id)); this.outline(found); return this.blocks.follow(found, passed);
  }
  /** A colored line around every marker, so a grown-up can see that it works. */
  outline(found) {
    const c = this.marks.getContext("2d"); c.clearRect(0, 0, this.marks.width, this.marks.height); c.lineWidth = 8; c.lineJoin = "round";
    for (const m of found) { c.strokeStyle = COLORS[MARKERS.indexOf(m.id)]; c.beginPath(); m.corners.forEach((p, i) => (i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y))); c.closePath(); c.stroke(); }
  }
  stop() { this.stream.getTracks().forEach((t) => t.stop()); this.video.srcObject = null; this.marks.getContext("2d").clearRect(0, 0, this.marks.width, this.marks.height); }
}
