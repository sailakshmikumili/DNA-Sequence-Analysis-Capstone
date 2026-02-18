/* This file contains tests for rendering views */
import request from "supertest";
import type { Response } from "supertest";
import server from "../src/index";

/* An initial placeholder test to render the about page */
describe("/about", () => {
  it("get about page", async () => {
    const res: Response = await request(server).get("/about");
    expect(res.header["content-type"].toLowerCase()).toBe(
      "text/html; charset=utf-8",
    );
    expect(res.statusCode).toBe(200);
    server.close();
  });
});

/* Clean any open handles */
afterAll((done) => {
  server.close();
  return done();
});
