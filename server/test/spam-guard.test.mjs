/*
 * Contact-form spam guard: tokens, content scoring and repeats.
 *
 * Run with:  npm run test:server
 */
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import {
  issueFormToken,
  checkFormToken,
  scoreMessage,
  isFakePhone,
  isRepeat,
  messageFingerprint,
} from "../lib/spam-guard.mjs";

describe("form tokens", () => {
  test("a token is accepted once, after a person could have filled the form", () => {
    const t0 = Date.now();
    const token = issueFormToken(t0);
    assert.equal(checkFormToken(token, t0 + 500), "early");
    assert.equal(checkFormToken(token, t0 + 10_000), "ok");
    assert.equal(checkFormToken(token, t0 + 11_000), "reused");
  });

  test("missing, forged and expired tokens are refused", () => {
    assert.equal(checkFormToken(undefined), "missing");
    assert.equal(checkFormToken("not-a-token"), "missing");
    const [ts, nonce] = issueFormToken().split(".");
    assert.equal(checkFormToken(`${ts}.${nonce}.forged`), "stale");
    const old = issueFormToken(Date.now() - 25 * 60 * 60 * 1000);
    assert.equal(checkFormToken(old), "stale");
  });
});

describe("content scoring", () => {
  test("the Tourist-group catalogue pitch is flagged", () => {
    const v = scoreMessage({
      name: "Richard Hale",
      email: "richard@tourist-group.com",
      phone: "1000000000",
      message: `Hi,

Some time ago I wrote to you through the contact form on your site. We want to show relaxmagic.net in Tourist. It is a catalog for travelers. You pay nothing and we take no commission. Guests book directly with you.

If you agree, send "yes" to richard@tourist-group.com. I will do everything else.
Or register yourself at tourist-group.com

No interest? Just say so and I will stop writing.

Have a good day,
Richard`,
    });
    assert.equal(v.spam, true, v.reasons.join(", "));
  });

  test("SEO and backlink pitches are flagged", () => {
    const v = scoreMessage({
      name: "Mark",
      email: "mark@rankboost.io",
      message: "I can get rankboost.io style backlinks to put your site on the first page of Google. Reply yes to start.",
    });
    assert.equal(v.spam, true, v.reasons.join(", "));
  });

  test("genuine enquiries get through", () => {
    for (const m of [
      { name: "Wanjiku Mwangi", phone: "0712 345 678", message: "Hi, we need an ERP for our hardware shop in Thika with M-Pesa payments. Can you send a quotation?" },
      { name: "Brian Otieno", email: "brian@gmail.com", message: "Our office network keeps dropping. Can someone come and check it this week? Our current site is otienoandco.com" },
      { name: "Grace", email: "grace@acme.co.ke", phone: "+254 722 111 222", message: "Is there a cost for the first consultation? We want a new website for acme.co.ke." },
    ]) {
      const v = scoreMessage(m);
      assert.equal(v.spam, false, `${m.name}: ${v.reasons.join(", ")}`);
    }
  });

  test("fake phone numbers", () => {
    for (const p of ["1000000000", "0000000000", "1234567890", "12345"]) assert.equal(isFakePhone(p), true, p);
    for (const p of ["0712345678", "+254 722 111 222", "", "0110 123 456"]) assert.equal(isFakePhone(p), false, p);
  });
});

test("the same message is accepted only once a day", () => {
  const key = `msg:${messageFingerprint("Hello there, test " + Math.random())}`;
  assert.equal(isRepeat(key, 1000), false);
  assert.equal(isRepeat(key, 1000), true);
  assert.equal(messageFingerprint("Hello,  THERE!"), messageFingerprint("hello there"));
});
