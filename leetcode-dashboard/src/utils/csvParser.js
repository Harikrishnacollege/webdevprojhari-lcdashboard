export function parseCSV(csvText) {
  const lines = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < csvText.length; i++) {
    const char = csvText[i];
    if (char === '"') {
      if (inQuotes && csvText[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === '\n' && !inQuotes) {
      lines.push(current.replace(/\r$/, ''));
      current = '';
    } else {
      current += char;
    }
  }
  if (current) lines.push(current);

  if (lines.length === 0) return [];

  const headers = splitCSVLine(lines[0]);
  const result = [];

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    const values = splitCSVLine(line);
    const obj = {};
    headers.forEach((header, idx) => {
      obj[header.trim()] = (values[idx] || '').trim();
    });
    result.push(obj);
  }

  return result;
}

function splitCSVLine(line) {
  const fields = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        field += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      fields.push(field);
      field = '';
    } else {
      field += char;
    }
  }
  fields.push(field);
  return fields;
}

export function transformQuestions(rawRows) {
  return rawRows
    .filter(r => r.id && r.title)
    .map(r => {
      const topics = r.related_topics
        ? r.related_topics.split(',').map(t => t.trim()).filter(Boolean)
        : [];
      const companies = r.companies
        ? r.companies.split(',').map(c => c.trim()).filter(Boolean).slice(0, 8)
        : [];

      let url = (r.url || '').trim();
      if (!url) {
        url = `https://leetcode.com/problems/${toKebabCase(r.title)}/`;
      } else if (!url.endsWith('/')) {
        url += '/';
      }

      return {
        id:             parseInt(r.id, 10) || 0,
        title:          r.title.trim(),
        difficulty:     r.difficulty.trim() || 'Unknown',
        acceptance_rate: parseFloat(r.acceptance_rate) || 0,
        topics,
        companies,
        url,
        is_premium:     r.is_premium === '1',
        asked_by_faang: r.asked_by_faang === '1',
        likes:          parseInt(r.likes, 10) || 0,
        rating:         parseFloat(r.rating) || 0,
      };
    });
}

import { toKebabCase } from './helpers';
