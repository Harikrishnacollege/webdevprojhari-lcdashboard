import React, { useMemo, useEffect, useRef } from 'react';
import './AnalyticsPage.css';

export default function AnalyticsPage({ questions, solvedSet }) {
  const topicChartRef = useRef(null);

  const analytics = useMemo(() => {
    const totalQuestions = questions.length;
    const solvedCount = solvedSet.size;
    const overall = {
      solved: solvedCount,
      total: totalQuestions,
      percentage: totalQuestions > 0 ? Math.round((solvedCount / totalQuestions) * 100) : 0,
    };

    // By difficulty
    const byDifficulty = {};
    ['Easy', 'Medium', 'Hard'].forEach(diff => {
      const all = questions.filter(q => q.difficulty === diff);
      const solved = all.filter(q => solvedSet.has(q.id));
      byDifficulty[diff] = {
        solved: solved.length,
        total: all.length,
        percentage: all.length > 0 ? Math.round((solved.length / all.length) * 100) : 0,
      };
    });

    // By topic
    const topicMap = {};
    questions.forEach(q => {
      (q.topics || []).forEach(topic => {
        if (!topicMap[topic]) {
          topicMap[topic] = { solved: 0, total: 0 };
        }
        topicMap[topic].total++;
        if (solvedSet.has(q.id)) {
          topicMap[topic].solved++;
        }
      });
    });

    const byTopic = Object.entries(topicMap)
      .map(([topic, stats]) => ({
        topic,
        ...stats,
        percentage: stats.total > 0 ? Math.round((stats.solved / stats.total) * 100) : 0,
      }))
      .sort((a, b) => a.percentage - b.percentage);

    return {
      overall,
      byDifficulty,
      byTopic,
    };
  }, [questions, solvedSet]);

  const topicsMastered = analytics.byTopic.filter(t => t.percentage === 100);

  useEffect(() => {
    const canvas = topicChartRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, width, height);

    const data = analytics.byTopic
      .slice()
      .sort((a, b) => b.percentage - a.percentage)
      .slice(0, 8);

    const padTop = 22;
    const padRight = 18;
    const padBottom = 26;
    const padLeft = 40;
    const chartWidth = width - padLeft - padRight;
    const chartHeight = height - padTop - padBottom;

    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padTop + (chartHeight / 4) * i;
      ctx.beginPath();
      ctx.moveTo(padLeft, y);
      ctx.lineTo(width - padRight, y);
      ctx.stroke();

      const label = `${100 - i * 25}%`;
      ctx.fillStyle = 'rgba(192,196,204,0.8)';
      ctx.font = '11px JetBrains Mono';
      ctx.fillText(label, 6, y + 4);
    }

    const stepX = data.length > 1 ? chartWidth / (data.length - 1) : chartWidth;

    ctx.beginPath();
    data.forEach((item, idx) => {
      const x = padLeft + idx * stepX;
      const y = padTop + chartHeight * (1 - item.percentage / 100);
      if (idx === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    });
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#22d3ee';
    ctx.stroke();

    data.forEach((item, idx) => {
      const x = padLeft + idx * stepX;
      const y = padTop + chartHeight * (1 - item.percentage / 100);

      ctx.beginPath();
      ctx.arc(x, y, 3.5, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee';
      ctx.fill();

      ctx.fillStyle = 'rgba(122,129,141,0.95)';
      ctx.font = '10px JetBrains Mono';
      const shortLabel = item.topic.length > 10 ? `${item.topic.slice(0, 10)}…` : item.topic;
      ctx.fillText(shortLabel, x - 20, height - 7);
    });
  }, [analytics.byTopic]);

  const getProgressBar = (percent) => {
    const colors = [
      { threshold: 0, color: 'var(--accent-danger)' },
      { threshold: 30, color: 'var(--accent-warning)' },
      { threshold: 60, color: 'var(--accent-info)' },
      { threshold: 100, color: 'var(--accent-success)' },
    ];
    for (let i = colors.length - 1; i >= 0; i--) {
      if (percent >= colors[i].threshold) return colors[i].color;
    }
    return 'var(--accent-danger)';
  };

  return (
    <div className="analytics-page fade-in-up">
      {/* Overall Progress */}
      <section className="analytics-section analytics-section--highlighted">
        <h2 className="analytics-title">Overall Progress</h2>
        <div className="analytics-card analytics-card--large">
          <div className="analytics-chart">
            <div className="analytics-big-number">{analytics.overall.percentage}%</div>
            <div className="analytics-small-text">
              {analytics.overall.solved} / {analytics.overall.total} problems solved
            </div>
          </div>
          <div className="analytics-progress-bar-wrap">
            <div
              className="analytics-progress-bar"
              style={{
                width: `${analytics.overall.percentage}%`,
                backgroundColor: getProgressBar(analytics.overall.percentage),
              }}
            />
          </div>
        </div>
      </section>

      {/* Difficulty Breakdown */}
      <section className="analytics-section">
        <h2 className="analytics-title">Progress by Difficulty</h2>
        <div className="analytics-grid analytics-grid--3">
          {Object.entries(analytics.byDifficulty).map(([diff, stats]) => (
            <div key={diff} className={`analytics-card analytics-card--${diff.toLowerCase()}`}>
              <div className="analytics-card-header">
                <span className="analytics-card-label">{diff}</span>
                <span className="analytics-card-percentage">{stats.percentage}%</span>
              </div>
              <div className="analytics-card-count">
                {stats.solved}/{stats.total}
              </div>
              <div className="analytics-progress-bar-wrap">
                <div
                  className="analytics-progress-bar"
                  style={{
                    width: `${stats.percentage}%`,
                    backgroundColor: getProgressBar(stats.percentage),
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="analytics-section">
        <h2 className="analytics-title">Top Topics Graph</h2>
        <div className="analytics-chart-panel">
          <canvas
            ref={topicChartRef}
            className="analytics-topic-canvas"
            aria-label="Top topic completion graph"
            role="img"
          />
        </div>
      </section>

      {/* Topics Mastered */}
      {topicsMastered.length > 0 && (
        <section className="analytics-section analytics-section--success">
          <h2 className="analytics-title">Topics Mastered</h2>
          <div className="analytics-chips">
            {topicsMastered.map(t => (
              <span key={t.topic} className="analytics-chip analytics-chip--success">
                {t.topic}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* All Topics */}
      <section className="analytics-section">
        <h2 className="analytics-title">All Topics Overview</h2>
        <div className="analytics-table-wrap">
          <table className="analytics-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Solved</th>
                <th>Progress</th>
              </tr>
            </thead>
            <tbody>
              {analytics.byTopic.map(t => (
                <tr key={t.topic} className="analytics-table-row">
                  <td className="analytics-table-topic">{t.topic}</td>
                  <td className="analytics-table-count">
                    {t.solved}/{t.total}
                  </td>
                  <td className="analytics-table-progress">
                    <div className="analytics-progress-bar-wrap">
                      <div
                        className="analytics-progress-bar"
                        style={{
                          width: `${t.percentage}%`,
                          backgroundColor: getProgressBar(t.percentage),
                        }}
                      />
                    </div>
                    <span className="analytics-table-percentage">{t.percentage}%</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
