"use client";

import React, { useState } from "react";
import JSZip from "jszip";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

const MAGIC_MARKER = "||HFO_STEALTH_V2||";

export default function StealthTool() {
  const [activeTab, setActiveTab] = useState<"hide" | "unlock">("hide");
  const [camoMode, setCamoMode] = useState<"pdf" | "custompdf" | "custom">("pdf");
  const [secretFiles, setSecretFiles] = useState<FileList | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [password, setPassword] = useState("");
  const [useHint, setUseHint] = useState(true);
  const [hintQuestion, setHintQuestion] = useState("What is your favorite place?");
  const [hintAnswer, setHintAnswer] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ msg: string; type: "info" | "success" | "error" } | null>(null);

  const [cloakedFile, setCloakedFile] = useState<File | null>(null);
  const [unlockPass, setUnlockPass] = useState("");
  const [recoverMode, setRecoverMode] = useState(false);
  const [detectedQuestion, setDetectedQuestion] = useState<string | null>(null);
  const [mediaPreview, setMediaPreview] = useState<{ url: string; name: string; type: string } | null>(null);

  async function deriveKey(secretText: string, salt: Uint8Array) {
    const enc = new TextEncoder();
    const keyMaterial = await crypto.subtle.importKey("raw", enc.encode(secretText.trim().toLowerCase()), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: 100000, hash: "SHA-256" },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  async function generateDecoyPDF(): Promise<ArrayBuffer> {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595, 842]);
    const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const fontReg = await pdfDoc.embedFont(StandardFonts.Helvetica);

    page.drawText("MONTHLY STUDY & PROJECT SCHEDULE - 2026", { x: 50, y: 770, size: 17, font: fontBold, color: rgb(0.1, 0.1, 0.2) });
    page.drawText("Standard Reference Document • Offline Archive", { x: 50, y: 745, size: 11, font: fontReg, color: rgb(0.4, 0.4, 0.4) });

    const lines = [
      "1. Weekly Review & Study Checklist:",
      "   - Review core subject chapters and organize reference summaries.",
      "   - Verify local backup schedules and offline study materials.",
      "   - Maintain clean archival records for upcoming assessments.",
      "",
      "2. General Notes:",
      "   This PDF document is formatted for standard cross-platform viewing.",
    ];
    let yPos = 690;
    lines.forEach((line) => {
      page.drawText(line, { x: 50, y: yPos, size: 12, font: fontReg, color: rgb(0.15, 0.15, 0.15) });
      yPos -= 24;
    });

    const pdfBytes = await pdfDoc.save();
    return pdfBytes.buffer;
  }

  async function handleHide() {
    if (!secretFiles || secretFiles.length === 0) return setStatus({ msg: "❌ Please select at least one secret file.", type: "error" });
    if (!password) return setStatus({ msg: "❌ Please enter a password.", type: "error" });
    if (useHint && !hintAnswer.trim()) return setStatus({ msg: "❌ Please enter your secret recovery answer.", type: "error" });

    try {
      setLoading(true);
      setStatus({ msg: "⏳ Encrypting & building unbreakable camouflage file...", type: "info" });

      let payloadBuffer: ArrayBuffer, payloadName: string, payloadType: string;
      if (secretFiles.length === 1) {
        payloadBuffer = await secretFiles[0].arrayBuffer();
        payloadName = secretFiles[0].name;
        payloadType = secretFiles[0].type || "application/octet-stream";
      } else {
        const zip = new JSZip();
        for (let i = 0; i < secretFiles.length; i++) {
          zip.file(secretFiles[i].name, await secretFiles[i].arrayBuffer());
        }
        payloadBuffer = await zip.generateAsync({ type: "arraybuffer" });
        payloadName = "Hidden_Bundle_" + Date.now() + ".zip";
        payloadType = "application/zip";
      }

      let coverBuffer: ArrayBuffer, outExt: string, outMime: string;
      if (camoMode === "pdf") {
        coverBuffer = await generateDecoyPDF();
        outExt = "pdf";
        outMime = "application/pdf";
      } else {
        if (!coverFile) throw new Error("Please select your cover file first.");
        coverBuffer = await coverFile.arrayBuffer();
        outExt = coverFile.name.split(".").pop() || "pdf";
        outMime = coverFile.type;
      }

      const masterKey = await crypto.subtle.generateKey({ name: "AES-GCM", length: 256 }, true, ["encrypt", "decrypt"]);
      const rawMasterKey = await crypto.subtle.exportKey("raw", masterKey);

      const saltPass = crypto.getRandomValues(new Uint8Array(16));
      const ivPass = crypto.getRandomValues(new Uint8Array(12));
      const passKey = await deriveKey(password, saltPass);
      const wrappedPassKey = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: ivPass }, passKey, rawMasterKey));

      let wrappedHintKey = new Uint8Array(0);
      let saltHint = new Uint8Array(16);
      let ivHint = new Uint8Array(12);
      if (useHint && hintAnswer.trim()) {
        saltHint = crypto.getRandomValues(new Uint8Array(16));
        ivHint = crypto.getRandomValues(new Uint8Array(12));
        const hintKey = await deriveKey(hintAnswer, saltHint);
        wrappedHintKey = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: ivHint }, hintKey, rawMasterKey));
      }

      const enc = new TextEncoder();
      const metaBytes = enc.encode(JSON.stringify({ name: payloadName, type: payloadType }));
      const metaLen = new Uint32Array([metaBytes.length]);
      const combinedPayload = new Uint8Array(4 + metaBytes.length + payloadBuffer.byteLength);
      combinedPayload.set(new Uint8Array(metaLen.buffer), 0);
      combinedPayload.set(metaBytes, 4);
      combinedPayload.set(new Uint8Array(payloadBuffer), 4 + metaBytes.length);

      const ivData = crypto.getRandomValues(new Uint8Array(12));
      const encryptedPayload = await crypto.subtle.encrypt({ name: "AES-GCM", iv: ivData }, masterKey, combinedPayload);

      const headerObj = {
        q: useHint ? hintQuestion : null,
        sp: Array.from(saltPass),
        ip: Array.from(ivPass),
        wp: Array.from(wrappedPassKey),
        sh: useHint ? Array.from(saltHint) : null,
        ih: useHint ? Array.from(ivHint) : null,
        wh: useHint ? Array.from(wrappedHintKey) : null,
        id: Array.from(ivData),
      };
      const headerBytes = enc.encode(JSON.stringify(headerObj));
      const headerLen = new Uint32Array([headerBytes.length]);
      const markerBytes = enc.encode(MAGIC_MARKER);

      const finalBlob = new Blob([coverBuffer, markerBytes, headerLen, headerBytes, encryptedPayload], { type: outMime });
      const outName = outExt === "pdf" ? "Study_Notes_" + Math.floor(1000 + Math.random() * 9000) + ".pdf" : "IMG_2026_" + Math.floor(1000 + Math.random() * 9000) + "." + outExt;

      const a = document.createElement("a");
      a.href = URL.createObjectURL(finalBlob);
      a.download = outName;
      a.click();

      setStatus({ msg: "✅ Saved as " + outName + "! Delete your original file from gallery & Trash now.", type: "success" });

    
    } catch (err: any) {
      setStatus({ msg: "❌ Error: " + err.message, type: "error" });
    } finally {
      setLoading(false);
    }
  }
function findMarker(data: Uint8Array, marker: Uint8Array): number {
    for (let i = 0; i <= data.length - marker.length; i++) {
      let match = true;
      for (let j = 0; j < marker.length; j++) {
        if (data[i + j] !== marker[j]) { match = false; break; }
      }
      if (match) return i;
    }
    return -1;
  }

  async function onCloakedFileChange(file: File | null) {
    setCloakedFile(file);
    setDetectedQuestion(null);
    setRecoverMode(false);
    setMediaPreview(null);
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const markerBytes = new TextEncoder().encode(MAGIC_MARKER);
      const idx = findMarker(bytes, markerBytes);
      if (idx !== -1) {
        const hStart = idx + markerBytes.length;
        const hLen = new Uint32Array(bytes.slice(hStart, hStart + 4).buffer)[0];
        const header = JSON.parse(new TextDecoder().decode(bytes.slice(hStart + 4, hStart + 4 + hLen)));
        if (header.q) setDetectedQuestion(header.q);
      }
    } catch {}
  }

  async function handleUnlock() {
    if (!cloakedFile || !unlockPass) return setStatus({ msg: "Select file and enter password.", type: "error" });
    try {
      setLoading(true);
      setMediaPreview(null);
      setStatus({ msg: "Decrypting locally...", type: "info" });
      const bytes = new Uint8Array(await cloakedFile.arrayBuffer());
      const markerBytes = new TextEncoder().encode(MAGIC_MARKER);
      const idx = findMarker(bytes, markerBytes);
      if (idx === -1) throw new Error("No hidden data found.");

      const hStart = idx + markerBytes.length;
      const hLen = new Uint32Array(bytes.slice(hStart, hStart + 4).buffer)[0];
      const header = JSON.parse(new TextDecoder().decode(bytes.slice(hStart + 4, hStart + 4 + hLen)));
      const ciphertext = bytes.slice(hStart + 4 + hLen);

      let rawMasterKey: ArrayBuffer;
      if (!recoverMode) {
        const passKey = await deriveKey(unlockPass, new Uint8Array(header.sp));
        rawMasterKey = await crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(header.ip) }, passKey, new Uint8Array(header.wp));
      } else {
        if (!header.wh) throw new Error("No secret question set.");
        const hintKey = await deriveKey(unlockPass, new Uint8Array(header.sh));
        rawMasterKey = await crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(header.ih) }, hintKey, new Uint8Array(header.wh));
      }

      const masterKey = await crypto.subtle.importKey("raw", rawMasterKey, { name: "AES-GCM" }, false, ["decrypt"]);
      const decBuf = await crypto.subtle.decrypt({ name: "AES-GCM", iv: new Uint8Array(header.id) }, masterKey, ciphertext);
      const decBytes = new Uint8Array(decBuf);
      const metaLen = new Uint32Array(decBytes.slice(0, 4).buffer)[0];
      const meta = JSON.parse(new TextDecoder().decode(decBytes.slice(4, 4 + metaLen)));
      const fileData = decBytes.slice(4 + metaLen);

      const blobUrl = URL.createObjectURL(new Blob([fileData], { type: meta.type }));
      setMediaPreview({ url: blobUrl, name: meta.name, type: meta.type });
      setStatus({ msg: "Unlocked: " + meta.name, type: "success" });
    } catch {
      setStatus({ msg: "Wrong password or invalid file!", type: "error" });
    } finally {
      setLoading(false);
    }
  }
  return (
    <div className="bg-[#131A2A] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
      <div className="grid grid-cols-2 border-b border-slate-800 bg-[#0B0F19]/60">
        <button onClick={() => { setActiveTab("hide"); setStatus(null); }} className={`py-4 font-bold text-sm ${activeTab === "hide" ? "text-emerald-400 border-b-2 border-emerald-400 bg-[#131A2A]" : "text-slate-400"}`}>
          Hide File
        </button>
        <button onClick={() => { setActiveTab("unlock"); setStatus(null); }} className={`py-4 font-bold text-sm ${activeTab === "unlock" ? "text-emerald-400 border-b-2 border-emerald-400 bg-[#131A2A]" : "text-slate-400"}`}>
          Unlock File
        </button>
      </div>

      {activeTab === "hide" ? (
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">1. Select Secret File(s)</label>
            <input type="file" multiple onChange={(e) => setSecretFiles(e.target.files)} className="w-full text-xs text-slate-300 bg-[#0B0F19] border border-slate-800 rounded-xl p-2.5" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">2. Choose Disguise Format</label>
            <div className="grid grid-cols-3 gap-2">
              <button type="button" onClick={() => setCamoMode("pdf")} className={`p-2.5 rounded-xl border text-xs font-bold ${camoMode === "pdf" ? "border-emerald-500 bg-emerald-500/10 text-emerald-400" : "border-slate-800 text-slate-300"}`}>Smart PDF</button>
              <button type="button" onClick={() => setCamoMode("custompdf")} className={`p-2.5 rounded-xl border text-xs font-bold ${camoMode === "custompdf" ? "border-emerald-500 bg-emerald-500/10 text-emerald-400" : "border-slate-800 text-slate-300"}`}>Own PDF</button>
              <button type="button" onClick={() => setCamoMode("custom")} className={`p-2.5 rounded-xl border text-xs font-bold ${camoMode === "custom" ? "border-emerald-500 bg-emerald-500/10 text-emerald-400" : "border-slate-800 text-slate-300"}`}>Cover Pic</button>
            </div>
            {camoMode !== "pdf" && (
              <input type="file" accept={camoMode === "custompdf" ? "application/pdf" : "image/jpeg,image/png"} onChange={(e) => setCoverFile(e.target.files?.[0] || null)} className="mt-2 w-full text-xs text-slate-400 bg-[#0B0F19] border border-slate-800 rounded-lg p-2" />
            )}
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">3. Set Password</label>
            <div className="relative">
              <input type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter strong password" className="w-full bg-[#0B0F19] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
              <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-2.5 text-xs text-slate-400">{showPass ? "Hide" : "Show"}</button>
            </div>
          </div>
          <div className="bg-[#0B0F19]/80 border border-slate-800 rounded-xl p-3 space-y-2">
            <label className="flex items-center gap-2 text-xs text-emerald-400 cursor-pointer">
              <input type="checkbox" checked={useHint} onChange={(e) => setUseHint(e.target.checked)} />
              Enable Backup Secret Question
            </label>
            {useHint && (
              <div className="space-y-2">
                <select value={hintQuestion} onChange={(e) => setHintQuestion(e.target.value)} className="w-full bg-[#131A2A] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200">
                  <option>What is your favorite place?</option>
                  <option>What is your secret nickname?</option>
                  <option>What is your favorite hobby?</option>
                </select>
                <input type="text" value={hintAnswer} onChange={(e) => setHintAnswer(e.target.value)} placeholder="Your secret answer" className="w-full bg-[#131A2A] border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-white" />
              </div>
            )}
          </div>
          <button onClick={handleHide} disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold py-3 rounded-xl text-sm">
            {loading ? "Processing..." : "Create Safe File & Download"}
          </button>
        </div>
      ) : (
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-400 mb-1">1. Select Cloaked PDF or Photo</label>
            <input type="file" accept="application/pdf,image/jpeg,image/png" onChange={(e) => onCloakedFileChange(e.target.files?.[0] || null)} className="w-full text-xs text-slate-300 bg-[#0B0F19] border border-slate-800 rounded-xl p-2.5" />
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <label className="text-xs font-bold text-slate-400">{recoverMode ? detectedQuestion : "2. Enter Password"}</label>
              {detectedQuestion && (
                <button type="button" onClick={() => { setRecoverMode(!recoverMode); setUnlockPass(""); }} className="text-xs text-emerald-400 underline">
                  {recoverMode ? "Use Password" : "Forgot Password?"}
                </button>
              )}
            </div>
            <input type="password" value={unlockPass} onChange={(e) => setUnlockPass(e.target.value)} placeholder={recoverMode ? "Enter secret answer" : "Enter file password"} className="w-full bg-[#0B0F19] border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white outline-none" />
          </div>
          <button onClick={handleUnlock} disabled={loading} className="w-full bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-extrabold py-3 rounded-xl text-sm">
            {loading ? "Decrypting..." : "Unlock & Reveal File"}
          </button>
          {mediaPreview && (
            <div className="bg-[#0B0F19] border border-slate-800 rounded-xl p-3 text-center space-y-2">
              {mediaPreview.type.startsWith("video/") && <video controls autoPlay src={mediaPreview.url} className="w-full max-h-64 rounded-lg bg-black" />}
              {mediaPreview.type.startsWith("audio/") && <audio controls autoPlay src={mediaPreview.url} className="w-full" />}
              {mediaPreview.type.startsWith("image/") && <img src={mediaPreview.url} alt="Unlocked" className="max-h-64 mx-auto rounded-lg" />}
              {mediaPreview.type === "application/pdf" && <iframe src={mediaPreview.url} className="w-full h-64 rounded-lg" />}
              <a href={mediaPreview.url} download={mediaPreview.name} className="inline-block bg-emerald-500 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs">
                Download Original ({mediaPreview.name})
              </a>
            </div>
          )}
        </div>
      )}

      {status && (
        <div className={`mx-6 mb-6 p-3 rounded-xl text-xs border ${status.type === "error" ? "bg-red-500/10 text-red-300 border-red-500/30" : status.type === "success" ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/30" : "bg-blue-500/10 text-blue-300 border-blue-500/30"}`}>
          {status.msg}
        </div>
      )}
    </div>
  );
}

