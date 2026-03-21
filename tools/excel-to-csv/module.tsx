import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { ExcelToCsv as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'excel-to-csv',
    name: 'Excel to CSV',
    description: 'Convert Excel to CSV format',
    category: 'data',
    keywords: ['excel', 'csv', 'convert', 'xlsx', 'spreadsheet']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert Excel files (.xlsx, .xls) to CSV format. Upload your Excel file,
        preview the data, and download as a comma-separated values file. Great for
        data portability and compatibility with various applications.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Upload Excel files (.xlsx, .xls)</li>
        <li>Select sheet to convert</li>
        <li>Choose output delimiter</li>
        <li>Preview before downloading</li>
        <li>Export as CSV, TSV, or custom delimiter</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Click to upload or drag and drop your Excel file.</li>
        <li>Select the sheet you want to convert.</li>
        <li>Choose the output delimiter.</li>
        <li>Preview the converted data.</li>
        <li>Download the CSV file.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example Output</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`Name,Email,Department
John Doe,john@example.com,Engineering
Jane Smith,jane@example.com,Marketing`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What Excel formats are supported?</strong></p><p>.xlsx (Excel 2007+) and .xls (Excel 97-2003) formats are supported.</p></div>
      <div><p><strong>Are multiple sheets supported?</strong></p><p>Yes, you can select which sheet to convert. Each sheet needs to be converted separately.</p></div>
      <div><p><strong>What about formatting and formulas?</strong></p><p>Only cell values are exported. Formatting, formulas, and charts are not preserved in CSV.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/csv-to-excel">CSV to Excel</a> - convert CSV to Excel.</li>
      <li><a className="underline" href="/tools/csv-to-json">CSV to JSON</a> - convert CSV to JSON.</li>
      <li><a className="underline" href="/tools/json-to-csv">JSON to CSV</a> - convert JSON to CSV.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
