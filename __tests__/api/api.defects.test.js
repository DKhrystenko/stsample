const axios = require("axios");
const { prepare } = require("../setup/test-helper");

const status = (p) => p.then(r => r.status, e => e.response.status);
const login = async (email, password = "12345") =>
  (await axios.post(prepare("/login"), { email, password })).data;
const auth = (t) => ({ headers: { Authorization: `Bearer ${t}` } });
const NO_ID = "000000000000000000000000";

describe("Defect-revealing tests", () => {
  let user, admin;
  beforeAll(async () => {
    user = await login("testuser@test.com");
    admin = await login("test@test.com");
  });

  it.failing("SEC1: public registration must not grant Admin role", async () => {
    await status(axios.post(prepare("/register"), {
      name: "Esc", email: "testescalate@test.com", password: "12345",
      address: "A", role: "Admin" }));
    const me = await login("testescalate@test.com");
    expect(me.user.role).toEqual("User");
  });

  it.failing("SEC2: user list must not expose password hashes", async () => {
    const r = await axios.get(prepare("/users"), auth(admin.accessToken));
    r.data.forEach(u => expect(u.password).toBeUndefined());
  });

  it.failing("FUN1: admin GET /user/:id returns that user", async () => {
    const r = await axios.get(prepare(`/user/${user.user.id}`), auth(admin.accessToken));
    expect(r.data.email).toEqual("testuser@test.com");
  });

  it.failing("FUN2: user can log in after changing password", async () => {
    await status(axios.post(prepare("/register"), {
      name: "Pw", email: "testpwchange@test.com", password: "12345", address: "A" }));
    const u = await login("testpwchange@test.com");
    await axios.put(prepare("/me"), { password: "newpass" }, auth(u.accessToken));
    expect(await status(axios.post(prepare("/login"),
      { email: "testpwchange@test.com", password: "newpass" }))).toEqual(200);
  });

  it.failing("ROB1: updating a non-existent order returns 404", async () => {
    expect(await status(axios.put(prepare("/order"),
      { _id: NO_ID, type: "Box2" }, auth(user.accessToken)))).toEqual(404);
  });

  it.failing("ROB2: deleting a non-existent order returns 404", async () => {
    expect(await status(axios.delete(prepare(`/order/${NO_ID}`),
      auth(user.accessToken)))).toEqual(404);
  });
});