const siteName = "Frontend Lab";
console.log(`Site: ${siteName}`);
function buildLabel() {
  const sectionName = "Variables";
  return `${siteName} - ${sectionName}`;
}
console.log(`Label: ${buildLabel()}`);
console.log(buildLabel());
