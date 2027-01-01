import { expect, test } from "bun:test";
import { orderCertificates } from "./certificate-order";

test("coaching certificate is first even when another certificate is newer", () => {
  expect(orderCertificates([
    { name: "Expert", year: "26.12.2026" },
    { name: "INTERNATIONAL COACH", year: "21.12.2026" },
  ]).map((certificate) => certificate.name)).toEqual(["INTERNATIONAL COACH", "Expert"]);
});

test("remaining certificates run newest to oldest, preserving equal-date order", () => {
  const certificates = [
    { name: "Earlier range", year: "2018–2019" },
    { name: "Older day", year: "02.01.2026" },
    { name: "Expert", year: "26.12.2026" },
    { name: "Jury", year: "26.12.2026" },
    { name: "Year only", year: "2026" },
    { name: "Recent range", year: "2022–2023" },
    { name: "2022 certificate", year: "2022" },
  ];
  expect(orderCertificates(certificates).map((certificate) => certificate.name)).toEqual([
    "Expert", "Jury", "Older day", "Year only", "Recent range", "2022 certificate", "Earlier range",
  ]);
  expect(certificates[0].name).toBe("Earlier range");
});