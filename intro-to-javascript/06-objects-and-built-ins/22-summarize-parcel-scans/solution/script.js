function countByZone(scans) {
  const byZone = new Map();
  for (const scan of scans) {
    byZone.set(scan.zone, (byZone.get(scan.zone) ?? 0) + 1);
  }
  return byZone;
}

function parseScans(jsonText) {
  return JSON.parse(jsonText);
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 1: " + ((() => { const s = parseScans('[{"zone":"Dock","tracking":"T1"}]'); return `${Array.isArray(s)}|${s[0].zone}|${s[0].tracking}|${parseScans("[]").length}`; })()));
} catch (error) {
  console.log("CHECK 1: pending");
}

function uniqueIds(scans) {
  const ids = new Set();
  for (const scan of scans) ids.add(scan.tracking);
  return ids;
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 2: " + ((() => { const s = [{tracking:"T1"},{tracking:"T1"},{tracking:"T2"}]; const before = JSON.stringify(s); const ids = uniqueIds(s); const empty = uniqueIds([]); return `${ids instanceof Set}|${ids.size}|${ids.has("T1")}|${ids.has("T2")}|${empty instanceof Set}|${empty.size}|${JSON.stringify(s) === before}`; })()));
} catch (error) {
  console.log("CHECK 2: pending");
}

function summarizeScans(jsonText) {
  const scans = parseScans(jsonText);
  return { byZone: countByZone(scans), uniqueTracking: uniqueIds(scans) };
}

// Supplied probe; leave this in place.
try {
  console.log("CHECK 3: " + ((() => { const r = summarizeScans('[{"zone":"N","tracking":"P1"},{"zone":"S","tracking":"P2"},{"zone":"N","tracking":"P1"}]'); const e = summarizeScans("[]"); return `${r.byZone instanceof Map}|${r.byZone.get("N")}|${r.byZone.get("S")}|${r.uniqueTracking instanceof Set}|${r.uniqueTracking.size}|${e.byZone instanceof Map}|${e.uniqueTracking instanceof Set}|${e.byZone.size}|${e.uniqueTracking.size}`; })()));
} catch (error) {
  console.log("CHECK 3: pending");
}
