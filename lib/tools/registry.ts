import type { ToolMeta } from './types'

export type ToolRegistryItem = ToolMeta & {
  importPath: string
}

export const tools: ToolRegistryItem[] = [
  {
    slug: 'json-viewer',
    name: 'JSON Viewer',
    description: 'Pretty‑print and explore JSON',
    category: 'json',
    keywords: ['json', 'formatter', 'viewer'],
    importPath: '@/tools/json-viewer/module'
  },
  {
    slug: 'json-minifier',
    name: 'JSON Minifier',
    description: 'Minify JSON by removing whitespace',
    category: 'json',
    keywords: ['json', 'minify', 'compress'],
    importPath: '@/tools/json-minifier/module'
  },
  {
    slug: 'json-to-csv',
    name: 'JSON to CSV',
    description: 'Convert JSON arrays to CSV',
    category: 'json',
    keywords: ['json', 'csv', 'convert'],
    importPath: '@/tools/json-to-csv/module'
  },
  {
    slug: 'csv-to-json',
    name: 'CSV to JSON',
    description: 'Convert CSV rows to JSON',
    category: 'json',
    keywords: ['csv', 'json', 'convert'],
    importPath: '@/tools/csv-to-json/module'
  },
  {
    slug: 'json-to-xml',
    name: 'JSON to XML',
    description: 'Convert simple JSON to XML',
    category: 'json',
    keywords: ['json', 'xml', 'convert'],
    importPath: '@/tools/json-to-xml/module'
  },
  {
    slug: 'xml-to-json',
    name: 'XML to JSON',
    description: 'Convert simple XML to JSON',
    category: 'json',
    keywords: ['xml', 'json', 'convert'],
    importPath: '@/tools/xml-to-json/module'
  },
  {
    slug: 'json-diff',
    name: 'JSON Diff',
    description: 'Compare two JSON documents',
    category: 'json',
    keywords: ['json', 'diff', 'compare'],
    importPath: '@/tools/json-diff/module'
  },
  {
    slug: 'json-schema-validator',
    name: 'JSON Schema Validator',
    description: 'Validate JSON against a simple JSON Schema',
    category: 'json',
    keywords: ['json', 'schema', 'validate'],
    importPath: '@/tools/json-schema-validator/module'
  },
  {
    slug: 'base64-decoder',
    name: 'Base64 Decoder',
    description: 'Decode Base64 strings',
    category: 'encoding',
    keywords: ['base64', 'decode', 'text'],
    importPath: '@/tools/base64-decoder/module'
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Format JSON with consistent indentation',
    category: 'json',
    keywords: ['json', 'format', 'pretty'],
    importPath: '@/tools/json-formatter/module'
  },
  {
    slug: 'json-validator',
    name: 'JSON Validator',
    description: 'Validate JSON and show parse errors',
    category: 'json',
    keywords: ['json', 'validate', 'syntax'],
    importPath: '@/tools/json-validator/module'
  },
  {
    slug: 'base64-encoder',
    name: 'Base64 Encoder',
    description: 'Encode text to Base64',
    category: 'encoding',
    keywords: ['base64', 'encode', 'text'],
    importPath: '@/tools/base64-encoder/module'
  },
  {
    slug: 'url-encoder',
    name: 'URL Encoder',
    description: 'Percent‑encode text for URLs',
    category: 'encoding',
    keywords: ['url', 'encode', 'uri'],
    importPath: '@/tools/url-encoder/module'
  },
  {
    slug: 'url-decoder',
    name: 'URL Decoder',
    description: 'Decode percent‑encoded URLs',
    category: 'encoding',
    keywords: ['url', 'decode', 'uri'],
    importPath: '@/tools/url-decoder/module'
  },
  {
    slug: 'html-encoder',
    name: 'HTML Encoder',
    description: 'Escape HTML special characters to entities',
    category: 'encoding',
    keywords: ['html','encode','entities'],
    importPath: '@/tools/html-encoder/module'
  },
  {
    slug: 'html-decoder',
    name: 'HTML Decoder',
    description: 'Decode HTML entities to text',
    category: 'encoding',
    keywords: ['html','decode','entities'],
    importPath: '@/tools/html-decoder/module'
  },
  {
    slug: 'unicode-encoder',
    name: 'Unicode Encoder',
    description: 'Convert text to \\uXXXX escapes',
    category: 'encoding',
    keywords: ['unicode','encode','escape'],
    importPath: '@/tools/unicode-encoder/module'
  },
  {
    slug: 'unicode-decoder',
    name: 'Unicode Decoder',
    description: 'Decode \\uXXXX escapes to text',
    category: 'encoding',
    keywords: ['unicode','decode','escape'],
    importPath: '@/tools/unicode-decoder/module'
  },
  {
    slug: 'text-to-binary',
    name: 'Text to Binary',
    description: 'Convert text to 8‑bit binary',
    category: 'encoding',
    keywords: ['binary','text','convert'],
    importPath: '@/tools/text-to-binary/module'
  },
  {
    slug: 'binary-to-text',
    name: 'Binary to Text',
    description: 'Convert 8‑bit binary to text',
    category: 'encoding',
    keywords: ['binary','text','convert'],
    importPath: '@/tools/binary-to-text/module'
  },
  {
    slug: 'timestamp-converter',
    name: 'Timestamp Converter',
    description: 'Convert between UNIX timestamps and dates',
    category: 'data',
    keywords: ['time', 'epoch', 'date'],
    importPath: '@/tools/timestamp-converter/module'
  },
  {
    slug: 'jwt-decoder',
    name: 'JWT Decoder',
    description: 'Decode JWT header and payload',
    category: 'web',
    keywords: ['jwt', 'token', 'decode'],
    importPath: '@/tools/jwt-decoder/module'
  },
  {
    slug: 'regex-tester',
    name: 'Regex Tester',
    description: 'Test regular expressions on text',
    category: 'dev',
    keywords: ['regex', 'test', 'match'],
    importPath: '@/tools/regex-tester/module'
  },
  {
    slug: 'uuid-generator',
    name: 'UUID Generator',
    description: 'Generate UUID v4 values',
    category: 'dev',
    keywords: ['uuid', 'id', 'random'],
    importPath: '@/tools/uuid-generator/module'
  },
  {
    slug: 'word-counter',
    name: 'Word Counter',
    description: 'Count words, characters, and lines',
    category: 'text',
    keywords: ['word', 'count', 'text'],
    importPath: '@/tools/word-counter/module'
  },
  {
    slug: 'text-diff',
    name: 'Text Diff',
    description: 'Compare two texts and see changes',
    category: 'dev',
    keywords: ['diff', 'compare', 'text'],
    importPath: '@/tools/text-diff/module'
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    description: 'Convert text case (upper, lower, snake, etc.)',
    category: 'text',
    keywords: ['case', 'convert', 'text'],
    importPath: '@/tools/case-converter/module'
  },
  {
    slug: 'random-string-generator',
    name: 'Random String',
    description: 'Generate random strings with custom charset',
    category: 'web',
    keywords: ['random', 'string', 'generator'],
    importPath: '@/tools/random-string-generator/module'
  },
  {
    slug: 'slug-generator',
    name: 'Slug Generator',
    description: 'Create URL‑friendly slugs from text',
    category: 'text',
    keywords: ['slug', 'url', 'text'],
    importPath: '@/tools/slug-generator/module'
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    description: 'Count characters including/excluding spaces',
    category: 'text',
    keywords: ['character','count','text'],
    importPath: '@/tools/character-counter/module'
  },
  {
    slug: 'text-sorter',
    name: 'Text Sorter',
    description: 'Sort lines ascending/descending/unique',
    category: 'text',
    keywords: ['sort','lines','text'],
    importPath: '@/tools/text-sorter/module'
  },
  {
    slug: 'remove-duplicate-lines',
    name: 'Duplicate Line Remover',
    description: 'Remove duplicate lines from text',
    category: 'text',
    keywords: ['duplicate','lines','remove'],
    importPath: '@/tools/remove-duplicate-lines/module'
  },
  {
    slug: 'remove-whitespace',
    name: 'Whitespace Remover',
    description: 'Strip spaces, tabs, and newlines',
    category: 'text',
    keywords: ['whitespace','remove','cleanup'],
    importPath: '@/tools/remove-whitespace/module'
  },
  {
    slug: 'remove-line-breaks',
    name: 'Line Break Remover',
    description: 'Remove line breaks from text',
    category: 'text',
    keywords: ['newline','remove','cleanup'],
    importPath: '@/tools/remove-line-breaks/module'
  },
  {
    slug: 'reverse-text',
    name: 'Text Reverser',
    description: 'Reverse the characters in text',
    category: 'text',
    keywords: ['reverse','text','utility'],
    importPath: '@/tools/reverse-text/module'
  },
  {
    slug: 'random-text-generator',
    name: 'Random Text Generator',
    description: 'Generate random lorem-like text',
    category: 'text',
    keywords: ['random','text','generator'],
    importPath: '@/tools/random-text-generator/module'
  },
  {
    slug: 'markdown-preview',
    name: 'Markdown Preview',
    description: 'Preview Markdown with a lightweight renderer',
    category: 'web',
    keywords: ['markdown', 'preview', 'md'],
    importPath: '@/tools/markdown-preview/module'
  },
  {
    slug: 'css-formatter',
    name: 'CSS Formatter',
    description: 'Pretty‑print CSS with basic indentation',
    category: 'web',
    keywords: ['css', 'format', 'style'],
    importPath: '@/tools/css-formatter/module'
  },
  {
    slug: 'js-formatter',
    name: 'JS Formatter',
    description: 'Pretty‑print JavaScript (basic)',
    category: 'web',
    keywords: ['js', 'format', 'code'],
    importPath: '@/tools/js-formatter/module'
  },
  {
    slug: 'html-formatter',
    name: 'HTML Formatter',
    description: 'Pretty‑print HTML (basic)',
    category: 'web',
    keywords: ['html', 'format', 'markup'],
    importPath: '@/tools/html-formatter/module'
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    description: 'Create strong passwords with custom rules',
    category: 'dev',
    keywords: ['password', 'generator', 'security'],
    importPath: '@/tools/password-generator/module'
  },
  {
    slug: 'random-number-generator',
    name: 'Random Number Generator',
    description: 'Generate random integers within a range',
    category: 'web',
    keywords: ['random', 'number', 'range'],
    importPath: '@/tools/random-number-generator/module'
  },
  {
    slug: 'jwt-encoder',
    name: 'JWT Encoder',
    description: 'Create signed HS256 JWTs from JSON',
    category: 'web',
    keywords: ['jwt', 'token', 'encode'],
    importPath: '@/tools/jwt-encoder/module'
  },
  {
    slug: 'regex-generator',
    name: 'Regex Generator',
    description: 'Build regular expressions from options',
    category: 'dev',
    keywords: ['regex', 'generate', 'pattern'],
    importPath: '@/tools/regex-generator/module'
  },
  {
    slug: 'cron-generator',
    name: 'Cron Generator',
    description: 'Compose 5-field cron expressions',
    category: 'dev',
    keywords: ['cron', 'schedule', 'generator'],
    importPath: '@/tools/cron-generator/module'
  },
  {
    slug: 'cron-parser',
    name: 'Cron Parser',
    description: 'Explain 5-field cron expressions',
    category: 'dev',
    keywords: ['cron', 'parse', 'schedule'],
    importPath: '@/tools/cron-parser/module'
  },
  {
    slug: 'user-agent-parser',
    name: 'User Agent Parser',
    description: 'Parse browser and OS from a UA string',
    category: 'web',
    keywords: ['user agent', 'browser', 'os'],
    importPath: '@/tools/user-agent-parser/module'
  },
  {
    slug: 'http-header-parser',
    name: 'HTTP Header Parser',
    description: 'Parse raw HTTP headers into a list',
    category: 'web',
    keywords: ['http', 'headers', 'parse'],
    importPath: '@/tools/http-header-parser/module'
  },
  {
    slug: 'url-parser',
    name: 'URL Parser',
    description: 'Inspect URL components and query params',
    category: 'web',
    keywords: ['url', 'parse', 'query'],
    importPath: '@/tools/url-parser/module'
  },
  {
    slug: 'query-string-parser',
    name: 'Query String Parser',
    description: 'Convert query strings to JSON',
    category: 'web',
    keywords: ['query', 'parse', 'params'],
    importPath: '@/tools/query-string-parser/module'
  },
  {
    slug: 'query-string-builder',
    name: 'Query String Builder',
    description: 'Build query strings from key–value pairs',
    category: 'web',
    keywords: ['query', 'build', 'params'],
    importPath: '@/tools/query-string-builder/module'
  },
  {
    slug: 'html-minifier',
    name: 'HTML Minifier',
    description: 'Minify HTML by removing comments and spaces',
    category: 'web',
    keywords: ['html', 'minify', 'optimize'],
    importPath: '@/tools/html-minifier/module'
  },
  {
    slug: 'css-minifier',
    name: 'CSS Minifier',
    description: 'Minify CSS by removing comments and spaces',
    category: 'web',
    keywords: ['css', 'minify', 'optimize'],
    importPath: '@/tools/css-minifier/module'
  },
  {
    slug: 'js-minifier',
    name: 'JS Minifier',
    description: 'Minify JavaScript (naïve) for quick use',
    category: 'web',
    keywords: ['js', 'minify', 'optimize'],
    importPath: '@/tools/js-minifier/module'
  },
  {
    slug: 'hex-to-rgb',
    name: 'HEX to RGB',
    description: 'Convert hex color codes to RGB/A',
    category: 'color',
    keywords: ['color', 'hex', 'rgb'],
    importPath: '@/tools/hex-to-rgb/module'
  },
  {
    slug: 'rgb-to-hex',
    name: 'RGB to HEX',
    description: 'Convert RGB/A to hex color codes',
    category: 'color',
    keywords: ['color', 'rgb', 'hex'],
    importPath: '@/tools/rgb-to-hex/module'
  },
  {
    slug: 'random-color',
    name: 'Random Color',
    description: 'Generate random colors and copy hex',
    category: 'color',
    keywords: ['color', 'random', 'hex'],
    importPath: '@/tools/random-color/module'
  },
  {
    slug: 'color-contrast-checker',
    name: 'Contrast Checker',
    description: 'Check contrast ratio and WCAG levels',
    category: 'color',
    keywords: ['color', 'contrast', 'wcag'],
    importPath: '@/tools/color-contrast-checker/module'
  },
  {
    slug: 'hsl-converter',
    name: 'HSL Converter',
    description: 'Convert between HSL and RGB',
    category: 'color',
    keywords: ['color', 'hsl', 'rgb'],
    importPath: '@/tools/hsl-converter/module'
  },
  {
    slug: 'rgba-converter',
    name: 'RGBA Converter',
    description: 'Convert between RGBA and HEX with alpha',
    category: 'color',
    keywords: ['color', 'rgba', 'hex'],
    importPath: '@/tools/rgba-converter/module'
  },
  {
    slug: 'base-converter',
    name: 'Base Converter',
    description: 'Convert numbers between bases 2–36',
    category: 'data',
    keywords: ['number', 'base', 'convert'],
    importPath: '@/tools/base-converter/module'
  },
  {
    slug: 'bytes-converter',
    name: 'Bytes Converter',
    description: 'Convert between B, KB, MB, GB, TB',
    category: 'data',
    keywords: ['bytes', 'convert', 'storage'],
    importPath: '@/tools/bytes-converter/module'
  },
  {
    slug: 'temperature-converter',
    name: 'Temperature Converter',
    description: 'Convert between °C, °F, and K',
    category: 'data',
    keywords: ['temperature', 'convert', 'celsius'],
    importPath: '@/tools/temperature-converter/module'
  }
]

export function getToolBySlug(slug: string) {
  return tools.find(t => t.slug === slug)
}
