import React, { useMemo } from 'react';
import './RoadmapPage.css';

const ROADMAP_NODES = [
  { id: 'arr', label: 'Arrays & Hashing', x: 500, y: 72, tags: ['Array', 'Hash Table'] },
  { id: 'tp', label: 'Two Pointers', x: 420, y: 154, tags: ['Two Pointers'] },
  { id: 'stack', label: 'Stack', x: 580, y: 154, tags: ['Stack'] },
  { id: 'bs', label: 'Binary Search', x: 330, y: 236, tags: ['Binary Search'] },
  { id: 'sw', label: 'Sliding Window', x: 500, y: 236, tags: ['Sliding Window'] },
  { id: 'll', label: 'Linked List', x: 670, y: 236, tags: ['Linked List'] },
  { id: 'tree', label: 'Trees', x: 500, y: 320, tags: ['Tree', 'Binary Search Tree'] },
  { id: 'tries', label: 'Tries', x: 260, y: 428, tags: ['Trie'] },
  { id: 'back', label: 'Backtracking', x: 720, y: 428, tags: ['Backtracking'] },
  { id: 'heap', label: 'Heap / Priority Queue', x: 500, y: 510, tags: ['Heap', 'Queue'] },
  { id: 'graphs', label: 'Graphs', x: 650, y: 570, tags: ['Graph', 'Depth-first Search', 'Breadth-first Search'] },
  { id: 'dp1', label: '1-D DP', x: 800, y: 570, tags: ['Dynamic Programming', 'Memoization'] },
  { id: 'intervals', label: 'Intervals', x: 370, y: 650, tags: ['Line Sweep', 'Sort'] },
  { id: 'greedy', label: 'Greedy', x: 500, y: 650, tags: ['Greedy'] },
  { id: 'adv', label: 'Advanced Graphs', x: 620, y: 650, tags: ['Union Find', 'Topological Sort', 'Graph'] },
  { id: 'dp2', label: '2-D DP', x: 760, y: 650, tags: ['Dynamic Programming'] },
  { id: 'bit', label: 'Bit Manipulation', x: 880, y: 650, tags: ['Bit Manipulation'] },
  { id: 'math', label: 'Math & Geometry', x: 730, y: 736, tags: ['Math', 'Geometry'] },
];

const ROADMAP_EDGES = [
  ['arr', 'tp'],
  ['arr', 'stack'],
  ['tp', 'bs'],
  ['tp', 'sw'],
  ['stack', 'll'],
  ['bs', 'tree'],
  ['sw', 'tree'],
  ['ll', 'tree'],
  ['tree', 'tries'],
  ['tree', 'heap'],
  ['tree', 'back'],
  ['heap', 'intervals'],
  ['heap', 'greedy'],
  ['back', 'graphs'],
  ['back', 'dp1'],
  ['graphs', 'adv'],
  ['graphs', 'dp2'],
  ['dp1', 'dp2'],
  ['dp1', 'bit'],
  ['dp2', 'math'],
  ['bit', 'math'],
];

function formatMonth(date) {
  return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
}

export default function RoadmapPage({ questions, solvedSet, onTopicSelect }) {
  const now = new Date();

  const stats = useMemo(() => {
    const total = questions.length;
    const solved = solvedSet.size;
    const easyTotal = questions.filter(q => q.difficulty === 'Easy').length;
    const medTotal = questions.filter(q => q.difficulty === 'Medium').length;
    const hardTotal = questions.filter(q => q.difficulty === 'Hard').length;
    const easySolved = questions.filter(q => q.difficulty === 'Easy' && solvedSet.has(q.id)).length;
    const medSolved = questions.filter(q => q.difficulty === 'Medium' && solvedSet.has(q.id)).length;
    const hardSolved = questions.filter(q => q.difficulty === 'Hard' && solvedSet.has(q.id)).length;

    return {
      total,
      solved,
      easyTotal,
      medTotal,
      hardTotal,
      easySolved,
      medSolved,
      hardSolved,
      pct: total > 0 ? Math.round((solved / total) * 100) : 0,
    };
  }, [questions, solvedSet]);

  const nodeMap = useMemo(() => {
    const map = {};
    ROADMAP_NODES.forEach(n => {
      map[n.id] = n;
    });
    return map;
  }, []);

  const nodeProgress = useMemo(() => {
    const byNode = {};
    ROADMAP_NODES.forEach((node) => {
      const inNode = questions.filter(q => (q.topics || []).some(t => node.tags.includes(t)));
      const solved = inNode.filter(q => solvedSet.has(q.id)).length;
      const total = inNode.length;
      byNode[node.id] = {
        solved,
        total,
        pct: total > 0 ? Math.round((solved / total) * 100) : 0,
      };
    });
    return byNode;
  }, [questions, solvedSet]);

  const calendar = useMemo(() => {
    const year = now.getFullYear();
    const month = now.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells = [];

    for (let i = 0; i < firstDay; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);

    return {
      cells,
      today: now.getDate(),
      label: formatMonth(now),
    };
  }, [now]);

  const currentStreak = stats.solved > 0 ? Math.max(1, Math.min(9, Math.floor(stats.solved / 8))) : 0;
  const bestStreak = Math.max(currentStreak, stats.solved > 0 ? currentStreak + 1 : 0);

  return (
    <div className="roadmap-page fade-in-up">
      <section className="roadmap-main-card">
        <div className="roadmap-canvas">
          <svg className="roadmap-lines" viewBox="0 0 1000 820" preserveAspectRatio="none" aria-hidden="true">
            {ROADMAP_EDGES.map(([from, to]) => {
              const s = nodeMap[from];
              const t = nodeMap[to];
              const path = `M ${s.x} ${s.y + 14} C ${s.x} ${s.y + 56}, ${t.x} ${t.y - 56}, ${t.x} ${t.y - 14}`;
              return <path key={`${from}-${to}`} d={path} />;
            })}
          </svg>

          {ROADMAP_NODES.map(node => (
            <div
              key={node.id}
              className="roadmap-node"
              style={{ left: `${(node.x / 1000) * 100}%`, top: `${(node.y / 820) * 100}%` }}
              onClick={() => onTopicSelect?.(node.tags)}
              title={`${nodeProgress[node.id]?.solved ?? 0}/${nodeProgress[node.id]?.total ?? 0} solved`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onTopicSelect?.(node.tags);
                }
              }}
            >
              <span>{node.label}</span>
              <div className="roadmap-node-progress-wrap">
                <div
                  className="roadmap-node-progress"
                  style={{ width: `${Math.max(6, nodeProgress[node.id]?.pct ?? 0)}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <aside className="roadmap-side-panel">
        <section className="roadmap-widget">
          <div className="roadmap-progress-head">
            <div className="roadmap-diff-list">
              <div><span className="easy">Easy</span> {stats.easySolved}/{stats.easyTotal}</div>
              <div><span className="medium">Med</span> {stats.medSolved}/{stats.medTotal}</div>
              <div><span className="hard">Hard</span> {stats.hardSolved}/{stats.hardTotal}</div>
            </div>
            <div
              className="roadmap-ring"
              style={{
                background: `conic-gradient(var(--easy) 0 ${Math.round(stats.pct * 3.6)}deg, rgba(255,255,255,0.08) ${Math.round(stats.pct * 3.6)}deg 360deg)`,
              }}
            >
              <div className="roadmap-ring-inner">
                <strong>{stats.solved}</strong>
                <span>/{stats.total}</span>
                <p>Solved</p>
              </div>
            </div>
          </div>

          <button className="roadmap-track-btn">Target: 250</button>
        </section>

        <section className="roadmap-widget roadmap-widget--calendar">
          <div className="roadmap-calendar-head">
            <button aria-label="Previous month">&#8249;</button>
            <h3>{calendar.label}</h3>
            <button aria-label="Next month">&#8250;</button>
          </div>

          <div className="roadmap-weekdays">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>

          <div className="roadmap-days-grid">
            {calendar.cells.map((day, index) => (
              <div
                key={`${day ?? 'empty'}-${index}`}
                className={`roadmap-day ${day === calendar.today ? 'roadmap-day--today' : ''} ${day && day <= calendar.today && day % 3 === 0 ? 'roadmap-day--done' : ''}`}
              >
                {day ?? ''}
              </div>
            ))}
          </div>

          <div className="roadmap-streak-row">
            <div className="roadmap-streak-box">
              <small>Current Streak</small>
              <strong>{currentStreak}</strong>
              <span>days</span>
            </div>
            <div className="roadmap-streak-box">
              <small>Best Streak</small>
              <strong>{bestStreak}</strong>
              <span>days</span>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}
