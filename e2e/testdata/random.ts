import { EmployeeDetails } from "./appIntefaces";
import { faker } from "@faker-js/faker";

export function getEmployeeDetails(): EmployeeDetails {
  return {
    firstName: faker.person.firstName(),
    middleName: faker.person.middleName(),
    lastName: faker.person.lastName(),
    empId: faker.number.int({ min: 1, max: 10000 }).toString(),
  };
}
