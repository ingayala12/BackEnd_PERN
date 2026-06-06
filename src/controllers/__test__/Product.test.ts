import request from "supertest";
import server from "../../server";

describe("POST /api/products", () => {
  test("Deberia dar un error 400 al no agregar un producto", async () => {
    const response = await request(server).post("/api/products").send({});

    expect(response.status).toBe(400);
    expect(response.headers["content-type"]).toMatch(/json/);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(3);

    expect(response.status).not.toBe(200);
    expect(response.body).not.toHaveProperty("data");
    expect(response.body.errors).not.toHaveLength(1);
  });

  test("Deberia dar un error 400 al si el precio no es valido", async () => {
    const response = await request(server).post("/api/products").send({
      name: "Mouse",
      price: "hola",
    });

    expect(response.status).toBe(400);
    expect(response.headers["content-type"]).toMatch(/json/);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(2);

    expect(response.status).not.toBe(200);
    expect(response.body).not.toHaveProperty("data");
    expect(response.body.errors).not.toHaveLength(1);
  });

  test("Deberia dar un error 400 al si el precio es menor a cero", async () => {
    const response = await request(server).post("/api/products").send({
      name: "Mouse",
      price: -300,
    });

    expect(response.status).toBe(400);
    expect(response.headers["content-type"]).toMatch(/json/);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(1);

    expect(response.status).not.toBe(200);
    expect(response.body).not.toHaveProperty("data");
    expect(response.body.errors).not.toHaveLength(4);
  });

  test("El resultado deberia ser exitoso 201 creado", async () => {
    const response = await request(server).post("/api/products").send({
      name: "Mouse",
      price: 300,
    });

    expect(response.status).toBe(201);
    expect(response.headers["content-type"]).toMatch(/json/);
    expect(response.body).toHaveProperty("data");

    expect(response.status).not.toBe(400);
    expect(response.body).not.toHaveProperty("errors");
  });
});
