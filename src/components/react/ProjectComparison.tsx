import { useState } from 'react';

interface ProjectData {
  slug: string;
  name: string;
  location: string;
  status: string;
  configs: string[];
  priceStarting: string;
  totalArea: string;
  totalFlats: string;
  possession: string;
  heroImage: string;
  amenities: string[];
}

interface Props {
  projects: ProjectData[];
}

export default function ProjectComparison({ projects }: Props) {
  const [selected1, setSelected1] = useState<string>('');
  const [selected2, setSelected2] = useState<string>('');

  const project1 = projects.find((p) => p.slug === selected1);
  const project2 = projects.find((p) => p.slug === selected2);

  const bothSelected = project1 && project2;

  const isDiff = (val1: string | number, val2: string | number) => val1 !== val2;

  const cellStyle = (highlight: boolean): React.CSSProperties => ({
    color: highlight ? '#B8976A' : '#1C1917',
    fontWeight: highlight ? 600 : 400,
  });

  const rows: { label: string; render: (p: ProjectData) => React.ReactNode; compare?: (a: ProjectData, b: ProjectData) => boolean }[] = [
    {
      label: 'Project Image',
      render: (p) => (
        <img
          src={p.heroImage}
          alt={p.name}
          style={{ width: '100%', height: 180, objectFit: 'cover', borderRadius: 8 }}
        />
      ),
    },
    {
      label: 'Location',
      render: (p) => p.location,
      compare: (a, b) => isDiff(a.location, b.location),
    },
    {
      label: 'Status',
      render: (p) => p.status,
      compare: (a, b) => isDiff(a.status, b.status),
    },
    {
      label: 'Configurations',
      render: (p) => p.configs.join(', '),
      compare: (a, b) => isDiff(a.configs.join(','), b.configs.join(',')),
    },
    {
      label: 'Starting Price',
      render: (p) => p.priceStarting,
      compare: (a, b) => isDiff(a.priceStarting, b.priceStarting),
    },
    {
      label: 'Total Area',
      render: (p) => p.totalArea,
      compare: (a, b) => isDiff(a.totalArea, b.totalArea),
    },
    {
      label: 'Total Units',
      render: (p) => p.totalFlats,
      compare: (a, b) => isDiff(a.totalFlats, b.totalFlats),
    },
    {
      label: 'Possession',
      render: (p) => p.possession,
      compare: (a, b) => isDiff(a.possession, b.possession),
    },
    {
      label: 'Amenities',
      render: (p) => `${p.amenities.length} amenities`,
      compare: (a, b) => isDiff(a.amenities.length, b.amenities.length),
    },
  ];

  return (
    <div style={{ maxWidth: 900, margin: '0 auto' }}>
      {/* Dropdowns */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginBottom: 40 }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#78716C',
              marginBottom: 8,
            }}
          >
            Select Project 1
          </label>
          <select
            value={selected1}
            onChange={(e) => setSelected1(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px',
              fontSize: 15,
              border: '1px solid #E5E2DE',
              borderRadius: 8,
              backgroundColor: '#FAF9F6',
              color: selected1 ? '#1C1917' : '#78716C',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2378716C' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 16px center',
            }}
          >
            <option value="">Choose a project...</option>
            {projects
              .filter((p) => p.slug !== selected2)
              .map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
          </select>
        </div>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: 12,
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.1em',
              color: '#78716C',
              marginBottom: 8,
            }}
          >
            Select Project 2
          </label>
          <select
            value={selected2}
            onChange={(e) => setSelected2(e.target.value)}
            style={{
              width: '100%',
              padding: '14px 16px',
              fontSize: 15,
              border: '1px solid #E5E2DE',
              borderRadius: 8,
              backgroundColor: '#FAF9F6',
              color: selected2 ? '#1C1917' : '#78716C',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2378716C' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 16px center',
            }}
          >
            <option value="">Choose a project...</option>
            {projects
              .filter((p) => p.slug !== selected1)
              .map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name}
                </option>
              ))}
          </select>
        </div>
      </div>

      {/* Comparison Table */}
      {bothSelected ? (
        <div
          style={{
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid #E5E2DE',
            backgroundColor: '#FFFFFF',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '160px 1fr 1fr',
              backgroundColor: '#1C1917',
              padding: '20px 0',
            }}
          >
            <div style={{ padding: '0 20px' }}>
              <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.15em', color: '#B8976A' }}>
                Compare
              </span>
            </div>
            <div style={{ padding: '0 20px', textAlign: 'center' }}>
              <span
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {project1.name}
              </span>
            </div>
            <div style={{ padding: '0 20px', textAlign: 'center' }}>
              <span
                style={{
                  fontFamily: "'Playfair Display', Georgia, serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#FFFFFF',
                }}
              >
                {project2.name}
              </span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => {
            const highlight = row.compare ? row.compare(project1, project2) : false;
            return (
              <div
                key={row.label}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '160px 1fr 1fr',
                  borderBottom: i < rows.length - 1 ? '1px solid #F0EDE8' : 'none',
                  backgroundColor: i % 2 === 0 ? '#FAF9F6' : '#FFFFFF',
                  alignItems: 'center',
                }}
              >
                <div
                  style={{
                    padding: '16px 20px',
                    fontSize: 13,
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#78716C',
                  }}
                >
                  {row.label}
                </div>
                <div
                  style={{
                    padding: '16px 20px',
                    textAlign: 'center',
                    fontSize: 15,
                    ...cellStyle(highlight),
                  }}
                >
                  {row.render(project1)}
                </div>
                <div
                  style={{
                    padding: '16px 20px',
                    textAlign: 'center',
                    fontSize: 15,
                    ...cellStyle(highlight),
                  }}
                >
                  {row.render(project2)}
                </div>
              </div>
            );
          })}

          {/* View Project Buttons */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '160px 1fr 1fr',
              padding: '24px 0',
              backgroundColor: '#F5F0EB',
            }}
          >
            <div />
            <div style={{ padding: '0 20px', textAlign: 'center' }}>
              <a
                href={`/projects/${project1.slug}`}
                style={{
                  display: 'inline-block',
                  padding: '12px 32px',
                  backgroundColor: '#1C1917',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  borderRadius: 4,
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#B8976A')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1C1917')}
              >
                View Project
              </a>
            </div>
            <div style={{ padding: '0 20px', textAlign: 'center' }}>
              <a
                href={`/projects/${project2.slug}`}
                style={{
                  display: 'inline-block',
                  padding: '12px 32px',
                  backgroundColor: '#1C1917',
                  color: '#FFFFFF',
                  fontSize: 13,
                  fontWeight: 600,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  textDecoration: 'none',
                  borderRadius: 4,
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#B8976A')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#1C1917')}
              >
                View Project
              </a>
            </div>
          </div>
        </div>
      ) : (
        <div
          style={{
            textAlign: 'center',
            padding: '60px 20px',
            backgroundColor: '#FAF9F6',
            borderRadius: 16,
            border: '1px dashed #D6D0C8',
          }}
        >
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#B8976A"
            strokeWidth="1.5"
            style={{ margin: '0 auto 16px' }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
          </svg>
          <p style={{ fontSize: 16, color: '#78716C', margin: 0 }}>
            Select two projects above to compare them side by side
          </p>
        </div>
      )}
    </div>
  );
}
