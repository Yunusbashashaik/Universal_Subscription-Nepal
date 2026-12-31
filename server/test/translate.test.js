import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { translateEnglishToNepali } from "../src/services/translate.js";

const originalFetch = globalThis.fetch;

afterEach(() => {
  globalThis.fetch = originalFetch;
});

describe("English to Nepali translation", () => {
  it("translates with the free Google endpoint", async () => {
    globalThis.fetch = async (url) => {
      assert.match(String(url), /clients5\.google\.com\/translate_a\/t/);
      assert.match(String(url), /q=Private%20Screen/);
      return new Response(JSON.stringify(["निजी स्क्रिन"]), {
        status: 200,
        headers: { "content-type": "application/json" },
      });
    };
    const out = await translateEnglishToNepali("Private Screen");
    assert.equal(out, "निजी स्क्रिन");
  });

  it("keeps description line breaks from Google", async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify(["स्ट्रिमिङको आनन्द लिनुहोस्\nतुरुन्त सक्रियता"]),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    const out = await translateEnglishToNepali(
      "Enjoy streaming\nInstant Activation",
    );
    assert.equal(out, "स्ट्रिमिङको आनन्द लिनुहोस्\nतुरुन्त सक्रियता");
  });

  it("falls back to MyMemory when Google is unavailable", async () => {
    globalThis.fetch = async (url) => {
      if (String(url).includes("google")) {
        return new Response("rate limited", { status: 429 });
      }
      return new Response(
        JSON.stringify({
          responseStatus: 200,
          responseData: { translatedText: "नमस्कार" },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    };
    const out = await translateEnglishToNepali("Hello");
    assert.equal(out, "नमस्कार");
  });

  it("does not accept MyMemory quota warnings as Nepali", async () => {
    globalThis.fetch = async () =>
      new Response(
        JSON.stringify({
          responseStatus: 200,
          responseData: {
            translatedText:
              "MYMEMORY WARNING: YOU USED ALL AVAILABLE FREE TRANSLATIONS FOR TODAY",
          },
        }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    await assert.rejects(
      () => translateEnglishToNepali("Hello"),
      /unavailable/i,
    );
  });
});
