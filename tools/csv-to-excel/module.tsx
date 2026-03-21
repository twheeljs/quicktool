import type { ToolModule, ToolMeta } from '@/lib/tools/types'
import { CsvToExcel as ToolClient } from './tool-client'

export function getMetadata(): ToolMeta {
  return {
    slug: 'csv-to-excel',
    name: 'CSV to Excel',
    description: 'Convert CSV to Excel format',
    category: 'data',
    keywords: ['csv', 'excel', 'convert', 'xlsx', 'spreadsheet']
  }
}

export const Tool: ToolModule['Tool'] = () => <ToolClient />

function Description() {
  return (
    <div>
      <p>
        Convert CSV (Comma-Separated Values) data to Excel format. Paste your CSV data,
        preview it in a table, and download as an Excel-compatible file. Perfect for
        importing CSV data into spreadsheet applications.
      </p>
      <h3 className="mt-4 text-base font-semibold">Key features</h3>
      <ul className="list-disc pl-5">
        <li>Parse CSV with automatic delimiter detection</li>
        <li>Preview data in table format</li>
        <li>Download as Excel file (.xlsx)</li>
        <li>Handle headers and special characters</li>
        <li>Support for large datasets</li>
      </ul>
    </div>
  )
}

function HowTo() {
  return (
    <div>
      <ol className="list-decimal pl-5">
        <li>Paste your CSV data into the input area.</li>
        <li>Adjust delimiter if needed (comma, tab, semicolon).</li>
        <li>Toggle header row option.</li>
        <li>Preview the parsed data in the table.</li>
        <li>Download the Excel file.</li>
      </ol>
    </div>
  )
}

function Example() {
  return (
    <div>
      <h3 className="text-base font-semibold">Example CSV Input</h3>
      <pre className="bg-gray-50 dark:bg-gray-800 p-3 rounded border dark:border-gray-700 overflow-auto text-xs">{`Name,Email,Department
John Doe,john@example.com,Engineering
Jane Smith,jane@example.com,Marketing
Bob Wilson,bob@example.com,Sales`}</pre>
    </div>
  )
}

function FAQ() {
  return (
    <div className="space-y-3">
      <div><p><strong>What delimiters are supported?</strong></p><p>Comma, tab, semicolon, and pipe delimiters are automatically detected or can be manually selected.</p></div>
      <div><p><strong>Can I convert large CSV files?</strong></p><p>Yes, but very large files may cause browser slowdown. For files over 10MB, consider using desktop software.</p></div>
      <div><p><strong>Are formulas preserved?</strong></p><p>No, CSV does not support formulas. Only raw data values are converted.</p></div>
    </div>
  )
}

function Related() {
  return (
    <ul className="list-disc pl-5 text-sm">
      <li><a className="underline" href="/tools/excel-to-csv">Excel to CSV</a> - convert Excel to CSV.</li>
      <li><a className="underline" href="/tools/csv-to-json">CSV to JSON</a> - convert CSV to JSON.</li>
      <li><a className="underline" href="/tools/json-to-csv">JSON to CSV</a> - convert JSON to CSV.</li>
    </ul>
  )
}

export { Description, HowTo, Example, FAQ, Related }
