import { expect, test } from "@playwright/test";

test("GET: single user (/api/users)", async ({ request }) => {
  const response = await request.get(`https://reqres.in/api/users/2`);
  expect(response.status()).toBe(200);
  const responseBody = await response.json();
  expect(responseBody.data.id).toBe(2);
});

test("GET: users List based on page number (/api/users?page=2)", async ({
  request,
}) => {
  const response = await request.get(`https://reqres.in/api/users?page=2`);
  expect(response.status()).toBe(200);
});

test("GET: user not found (/api/users/23)", async ({ request }) => {
  const response = await request.get(`https://reqres.in/api/users/23`);
  expect(response.status()).toBe(404);
});

test("POST: Create user (/api/users)", async ({ request }) => {
  const response = await request.post(`https://reqres.in/api/users`);
  expect(response.status()).toBe(201);
});
