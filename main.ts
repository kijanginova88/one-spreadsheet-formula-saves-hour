import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Find duplicate payments before you pay twice (Excel 365)
Paste in E2; headers in row 1: A Date, B Vendor, C Amount.
=IFERROR(SORT(FILTER(A2:C1000,(A2:A1000<>"")*(COUNTIFS(A2:A1000,A2:A1000,B2:B1000,B2:B1000,C2:C1000,C2:C1000)>1)),1,1),"No duplicates")
Example input:
2026-12-01 | Acme | 450
2026-12-02 | Beta | 120
2026-12-01 | Acme | 450
Result: both Acme rows spill out; Beta does not. No matches shows "No duplicates".
Google Sheets variant: =SORT(FILTER(A2:C1000,MAP(A2:A1000,B2:B1000,C2:C1000,LAMBDA(a,b,c,COUNTIFS(A2:A1000,a,B2:B1000,b,C2:C1000,c)>1))))
Use it: before every supplier payment run or month-end close, instead of eyeballing hundreds of rows for repeats.
Checklist: convert text amounts ("450") in column C to numbers first; strip hidden times from dates; rent/subscriptions repeat legitimately—review, never auto-delete; past row 1000 extend every range together; keep the spill area empty or Excel shows #SPILL!.
`;

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/entry.txt`, entry);
