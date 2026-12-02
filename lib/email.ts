import template from "lodash/template";
import { MAILER_API_KEY, MAILER_FROM } from "./config";

const shipped = template("Hi <%= name %>, your Northpeak order <%= orderId %> is on its way.");
const reset = template("Hi <%= name %>, reset your Northpeak password here: <%= link %>");

async function send(to: string, text: string): Promise<void> {
  await fetch("https://api.mailer.example/v1/send", {
    method: "POST",
    headers: { authorization: `Bearer ${MAILER_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: MAILER_FROM, to, text }),
  });
}

export async function sendShippedEmail(to: string, name: string, orderId: string): Promise<void> {
  await send(to, shipped({ name, orderId }));
}

export async function sendResetEmail(to: string, name: string, link: string): Promise<void> {
  await send(to, reset({ name, link }));
}
