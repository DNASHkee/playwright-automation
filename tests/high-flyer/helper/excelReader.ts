import * as XLSX from "xlsx";

export function readExcel() {
  const excelTable = XLSX.readFile("tests/high-flyer/testdata/challenge.xlsx");

  const sheetName = excelTable.SheetNames[0];
  const sheet = excelTable.Sheets[sheetName];

  const users: {
    "First Name": string;
    "Last Name ": string;
    "Company Name": string;
    "Role in Company": string;
    Address: string;
    Email: string;
    "Phone Number": number;
  }[] = XLSX.utils.sheet_to_json(sheet);

  return users;
}
