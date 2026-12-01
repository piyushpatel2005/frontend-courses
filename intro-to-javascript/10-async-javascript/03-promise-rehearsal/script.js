// Offline timer fixture: no request leaves this preview.
function waitForCue(ms, cue) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (cue === "") reject(new Error("Missing cue"));
      else resolve(cue);
    }, ms);
  });
}
async function readCue(cueText) {
  // TODO: Step 1 - await the cue, then return its uppercase text.
}
readCue("sound check")
  .then((cue) => console.log(`Rehearsal: ${cue}`))
  .catch((error) => console.log(`Rehearsal failed: ${error.message}`));
console.log("Rehearsal requested");
