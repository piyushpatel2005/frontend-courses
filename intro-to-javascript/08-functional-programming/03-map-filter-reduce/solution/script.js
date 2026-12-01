function averageSalary(employees, department) {
  const salaries = employees
    .filter((employee) => employee.dept === department)
    .map((employee) => employee.salary);
  if (salaries.length === 0) return null;
  const total = salaries.reduce((sum, salary) => sum + salary, 0);
  return Math.round(total / salaries.length);
}

// Supplied probe; leave this in place.
try {
  console.log(
    "CHECK 1: " +
      (() => {
        const employees = [
          { dept: "Engineering", salary: 95000 },
          { dept: "Marketing", salary: 72000 },
          { dept: "Engineering", salary: 108000 },
          { dept: "Engineering", salary: 120000 },
        ];
        const before = JSON.stringify(employees);
        const average = averageSalary(employees, "Engineering");
        const unchanged = JSON.stringify(employees) === before;
        return (
          average === 107667 &&
          unchanged &&
          averageSalary(employees, "Marketing") === 72000 &&
          averageSalary(employees, "engineering") === null &&
          averageSalary([], "Engineering") === null &&
          averageSalary([{ dept: "A", salary: 0 }], "A") === 0
        );
      })(),
  );
} catch (error) {
  console.log("CHECK 1: pending");
}
