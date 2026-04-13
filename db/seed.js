import db from "#db/client";
import { createEmployee } from "#db/queries/employees";

await db.connect();
await seedEmployees();
await db.end();
console.log("🌱 Database seeded.");

async function seedEmployees() {
  const employees = [
    { name: "Alice Johnson", birthday: "1990-03-15", salary: 75000 },
    { name: "Bob Smith", birthday: "1985-07-22", salary: 82000 },
    { name: "Carol White", birthday: "1992-11-08", salary: 68000 },
    { name: "David Brown", birthday: "1988-01-30", salary: 91000 },
    { name: "Eva Martinez", birthday: "1995-06-14", salary: 72000 },
    { name: "Frank Lee", birthday: "1983-09-25", salary: 95000 },
    { name: "Grace Kim", birthday: "1991-04-17", salary: 78000 },
    { name: "Henry Davis", birthday: "1987-12-03", salary: 88000 },
    { name: "Iris Wilson", birthday: "1993-08-19", salary: 65000 },
    { name: "Jack Taylor", birthday: "1986-02-28", salary: 99000 },
  ];

  for (const employee of employees) {
    await createEmployee(employee);
  }
}