export function toKebabCase(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export function formatAcceptance(rate) {
  if (rate === null || rate === undefined || isNaN(rate)) return '—';
  return `${parseFloat(rate).toFixed(1)}%`;
}

export function debounce(fn, delay = 250) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

export function difficultyOrder(diff) {
  const map = { Easy: 1, Medium: 2, Hard: 3 };
  return map[diff] ?? 4;
}

export function difficultyColor(diff) {
  const map = { Easy: 'easy', Medium: 'medium', Hard: 'hard' };
  return map[diff] ?? 'text-muted';
}

const LS_KEY = 'lc_solved';

export function getSolvedSet() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function toggleSolved(id, currentSet) {
  const next = new Set(currentSet);
  if (next.has(id)) {
    next.delete(id);
  } else {
    next.add(id);
  }
  try {
    localStorage.setItem(LS_KEY, JSON.stringify([...next]));
  } catch {}
  return next;
}

const TAG_COLORS = [
  'tag-blue', 'tag-purple', 'tag-teal', 'tag-pink',
  'tag-orange', 'tag-cyan', 'tag-lime', 'tag-rose',
];

const tagColorCache = {};

export function getTagColor(tag) {
  if (!tagColorCache[tag]) {
    let hash = 0;
    for (let i = 0; i < tag.length; i++) {
      hash = (hash * 31 + tag.charCodeAt(i)) % TAG_COLORS.length;
    }
    tagColorCache[tag] = TAG_COLORS[Math.abs(hash) % TAG_COLORS.length];
  }
  return tagColorCache[tag];
}

export function sortQuestions(questions, sortBy) {
  const sorted = [...questions];
  switch (sortBy) {
    case 'difficulty-asc':
      sorted.sort((a, b) => difficultyOrder(a.difficulty) - difficultyOrder(b.difficulty));
      break;
    case 'difficulty-desc':
      sorted.sort((a, b) => difficultyOrder(b.difficulty) - difficultyOrder(a.difficulty));
      break;
    case 'acceptance-asc':
      sorted.sort((a, b) => a.acceptance_rate - b.acceptance_rate);
      break;
    case 'acceptance-desc':
      sorted.sort((a, b) => b.acceptance_rate - a.acceptance_rate);
      break;
    case 'alpha':
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case 'id':
    default:
      sorted.sort((a, b) => a.id - b.id);
      break;
  }
  return sorted;
}

export function filterQuestions(questions, { search, difficulties, tags, companies, status }, solvedSet) {
  const q = search.toLowerCase().trim();

  return questions.filter(item => {
    if (q) {
      const inTitle   = item.title.toLowerCase().includes(q);
      const inTopics  = item.topics.some(t => t.toLowerCase().includes(q));
      const inId      = String(item.id).includes(q);
      if (!inTitle && !inTopics && !inId) return false;
    }

    if (difficulties.size > 0 && !difficulties.has(item.difficulty)) return false;

    if (tags.size > 0) {
      const hasTag = item.topics.some(t => tags.has(t));
      if (!hasTag) return false;
    }

    if (companies.size > 0) {
      const itemCompanies = item.companies || [];
      const hasCompany = itemCompanies.some(c => companies.has(c));
      if (!hasCompany) return false;
    }

    const isSolved = solvedSet.has(item.id);
    if (status === 'solved' && !isSolved) return false;
    if (status === 'unsolved' && isSolved) return false;

    return true;
  });
}
