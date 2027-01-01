type DatedCertificate = { name: string; year: string };

function issueDateKey(value: string): number {
  const fullDate = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value);
  if (fullDate) {
    return Number(fullDate[3]) * 10000 + Number(fullDate[2]) * 100 + Number(fullDate[1]);
  }
  const years = value.match(/\d{4}/g);
  return years ? Math.max(...years.map(Number)) * 10000 : 0;
}

export function orderCertificates<T extends DatedCertificate>(certificates: readonly T[]): T[] {
  return [...certificates].sort((a, b) => {
    if (a.name === "INTERNATIONAL COACH" && b.name !== "INTERNATIONAL COACH") return -1;
    if (b.name === "INTERNATIONAL COACH" && a.name !== "INTERNATIONAL COACH") return 1;
    return issueDateKey(b.year) - issueDateKey(a.year);
  });
}