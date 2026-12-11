import { APIRequestContext, expect } from "@playwright/test";

export class BasketApi {
  constructor(readonly request: APIRequestContext) {}

  async clearBasket(email: string, password: string) {
    const response = await this.request.delete("/api/basket/", {
      headers: {
        Authorization: `Basic ${Buffer.from(`${email}:${password}`).toString("base64")}`,
      },
    });
    await expect(response).toBeOK();
  }
}
