import { useState, useEffect } from 'react';

type MilestoneStatus = 'completed' | 'in-progress' | 'upcoming';

interface Milestone {
  title: string;
  date: string;
  status: MilestoneStatus;
  description: string;
}

const milestones: Milestone[] = [
  {
    title: 'Foundation & Structure',
    date: 'Jan 2024',
    status: 'completed',
    description: 'Excavation, piling, and foundation work completed on schedule.',
  },
  {
    title: 'Plinth Level Work',
    date: 'May 2024',
    status: 'completed',
    description: 'Plinth beams, waterproofing, and backfilling completed.',
  },
  {
    title: '1st to 5th Floor RCC',
    date: 'Nov 2024',
    status: 'completed',
    description: 'RCC structure for floors 1–5 including slabs, columns, and beams.',
  },
  {
    title: '6th to 10th Floor RCC',
    date: 'Expected Apr 2025',
    status: 'in-progress',
    description: 'Ongoing RCC work for upper floors. Currently on 8th floor slab.',
  },
  {
    title: 'Brickwork & Plastering',
    date: 'Expected Jul 2025',
    status: 'upcoming',
    description: 'Internal and external brickwork, plastering, and waterproofing.',
  },
  {
    title: 'Electrical & Plumbing',
    date: 'Expected Oct 2025',
    status: 'upcoming',
    description: 'MEP rough-in, wiring, piping, and fixture preparation.',
  },
  {
    title: 'Finishing & Handover',
    date: 'Expected Dec 2026',
    status: 'upcoming',
    description: 'Flooring, painting, fixtures, landscaping, and OC procurement.',
  },
];

const overallProgress = 65;

export default function ConstructionTimeline() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section style={{ padding: '5rem 0', background: '#FAFAF8' }}>
      <div style={{ maxWidth: '56rem', margin: '0 auto', padding: '0 1rem' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <p
            style={{
              color: '#B8976A',
              fontWeight: 500,
              fontSize: '0.75rem',
              textTransform: 'uppercase',
              letterSpacing: '0.3em',
              marginBottom: '1rem',
            }}
          >
            Construction Progress
          </p>
          <h2
            style={{
              fontSize: 'clamp(1.875rem, 4vw, 3rem)',
              fontWeight: 700,
              color: '#1C1917',
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Project Timeline
          </h2>
        </div>

        {/* Progress Bar Card */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '1rem',
            padding: '2rem',
            marginBottom: '3rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
            border: '1px solid rgba(0,0,0,0.04)',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '0.75rem',
            }}
          >
            <span
              style={{
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#1C1917',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
              }}
            >
              Overall Progress
            </span>
            <span
              style={{
                fontSize: '1.5rem',
                fontWeight: 700,
                color: '#059669',
                fontFamily: 'ui-monospace, monospace',
              }}
            >
              {overallProgress}%
            </span>
          </div>
          <div
            style={{
              width: '100%',
              height: '0.5rem',
              background: '#E7E5E4',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: visible ? `${overallProgress}%` : '0%',
                height: '100%',
                background: 'linear-gradient(90deg, #059669, #34D399)',
                borderRadius: '999px',
                transition: 'width 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </div>
          <p
            style={{
              fontSize: '0.8125rem',
              color: '#78716C',
              marginTop: '0.5rem',
              marginBottom: 0,
            }}
          >
            {milestones.filter((m) => m.status === 'completed').length} of{' '}
            {milestones.length} milestones completed
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>
          {milestones.map((milestone, index) => (
            <TimelineItem
              key={index}
              milestone={milestone}
              isLast={index === milestones.length - 1}
              delay={index * 120}
              visible={visible}
            />
          ))}
        </div>
      </div>

      {/* Pulse animation for in-progress dot */}
      <style>{`
        @keyframes ctPulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(184, 151, 106, 0.5); }
          50% { box-shadow: 0 0 0 8px rgba(184, 151, 106, 0); }
        }
      `}</style>
    </section>
  );
}

function TimelineItem({
  milestone,
  isLast,
  delay,
  visible,
}: {
  milestone: Milestone;
  isLast: boolean;
  delay: number;
  visible: boolean;
}) {
  const isCompleted = milestone.status === 'completed';
  const isInProgress = milestone.status === 'in-progress';

  const dotSize = isInProgress ? 20 : 16;

  const dotStyle: React.CSSProperties = {
    width: dotSize,
    height: dotSize,
    borderRadius: '50%',
    flexShrink: 0,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    zIndex: 2,
    ...(isCompleted
      ? { background: '#059669' }
      : isInProgress
        ? {
            background: '#B8976A',
            animation: 'ctPulse 2s ease-in-out infinite',
          }
        : {
            background: '#D6D3D1',
            border: '3px solid #E7E5E4',
          }),
  };

  const statusLabel = isCompleted
    ? 'Completed'
    : isInProgress
      ? 'In Progress'
      : 'Upcoming';

  const statusColor = isCompleted
    ? '#059669'
    : isInProgress
      ? '#B8976A'
      : '#78716C';

  const statusBg = isCompleted
    ? 'rgba(5, 150, 105, 0.08)'
    : isInProgress
      ? 'rgba(184, 151, 106, 0.1)'
      : 'rgba(120, 113, 108, 0.08)';

  return (
    <div
      style={{
        display: 'flex',
        gap: '1.25rem',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(16px)',
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      {/* Dot column */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          paddingTop: '0.25rem',
        }}
      >
        <div style={dotStyle}>
          {isCompleted && (
            <svg
              width="10"
              height="10"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
        </div>
        {!isLast && (
          <div
            style={{
              width: 2,
              flexGrow: 1,
              background: isCompleted
                ? '#059669'
                : 'linear-gradient(to bottom, #D6D3D1, #E7E5E4)',
              marginTop: 4,
              marginBottom: 4,
              borderRadius: 1,
              minHeight: 40,
            }}
          />
        )}
      </div>

      {/* Content card */}
      <div
        style={{
          flex: 1,
          paddingBottom: isLast ? 0 : '1.5rem',
        }}
      >
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: '0.75rem',
            padding: '1.25rem 1.5rem',
            border: isInProgress
              ? '1px solid rgba(184, 151, 106, 0.3)'
              : '1px solid rgba(0,0,0,0.04)',
            boxShadow: isInProgress
              ? '0 2px 8px rgba(184, 151, 106, 0.1)'
              : '0 1px 3px rgba(0,0,0,0.04)',
            transition: 'box-shadow 0.3s ease, transform 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.boxShadow =
              '0 4px 12px rgba(0,0,0,0.08)';
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.boxShadow = isInProgress
              ? '0 2px 8px rgba(184, 151, 106, 0.1)'
              : '0 1px 3px rgba(0,0,0,0.04)';
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '0.5rem',
              marginBottom: '0.375rem',
            }}
          >
            <h3
              style={{
                fontSize: '1rem',
                fontWeight: 600,
                color: '#1C1917',
                margin: 0,
              }}
            >
              {milestone.title}
            </h3>
            <span
              style={{
                fontSize: '0.6875rem',
                fontWeight: 600,
                color: statusColor,
                background: statusBg,
                padding: '0.2rem 0.625rem',
                borderRadius: '999px',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {statusLabel}
            </span>
          </div>
          <p
            style={{
              fontSize: '0.75rem',
              color: '#78716C',
              margin: '0 0 0.5rem 0',
              fontFamily: 'ui-monospace, monospace',
            }}
          >
            {milestone.date}
          </p>
          <p
            style={{
              fontSize: '0.875rem',
              color: '#57534E',
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            {milestone.description}
          </p>
        </div>
      </div>
    </div>
  );
}
