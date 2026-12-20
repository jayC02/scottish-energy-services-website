import { useEffect, useState } from 'react';
import LogoLoop from '../LogoLoop/LogoLoop.jsx';

// Scale evens out the optical size of square and very wide logos at one height.
const clients = [
  { alt: 'Max Fordham', src: '/images/client-logos/max-fordham.svg', scale: 0.52 },
  { alt: 'Keegans', src: '/images/client-logos/keegans.svg', scale: 0.8 },
  { alt: 'Hilton', src: '/images/client-logos/hilton.png', scale: 1.4 },
  { alt: 'IHG Hotels & Resorts', src: '/images/client-logos/ihg-hotels-resorts.svg', scale: 0.78 },
  { alt: 'Savills', src: '/images/client-logos/savills.svg', scale: 1.45 },
  { alt: 'Knight Frank', src: '/images/client-logos/knight-frank.svg', scale: 1.1 },
  { alt: 'AGS Airports', src: '/images/client-logos/ags-airports.png', scale: 1.3 },
  { alt: 'Marine & Lawn Hotels & Resorts', src: '/images/client-logos/marine-lawn-hotels-resorts.png', scale: 1.05 },
  { alt: 'The University of Edinburgh', src: '/images/client-logos/university-of-edinburgh.png', scale: 0.92 },
  { alt: 'University of Glasgow', src: '/images/client-logos/university-of-glasgow.svg', scale: 1.6 },
  { alt: 'Cairn Group', src: '/images/client-logos/cairn-group.png', scale: 1.45 },
  { alt: 'Peel Retail & Leisure', src: '/images/client-logos/peel-retail-leisure.svg', scale: 0.92 },
  { alt: 'M&S', src: '/images/client-logos/marks-and-spencer.png', scale: 1.1 },
  { alt: 'Aldi', src: '/images/client-logos/aldi.svg', scale: 1.5 },
  { alt: 'Glasgow City Council', src: '/images/client-logos/glasgow-city-council.png', scale: 1 },
  { alt: 'Praxis Real Estate Management', src: '/images/client-logos/praxis-real-estate-management.png', scale: 0.8 },
  { alt: 'Glasgow Life', src: '/images/client-logos/glasgow-life.svg', scale: 0.82 },
  { alt: 'University of the West of Scotland', src: '/images/client-logos/university-of-the-west-of-scotland.svg', scale: 1.4 },
  { alt: 'Estama', src: '/images/client-logos/estama.svg', scale: 0.92 },
  { alt: 'Southside Housing Association', src: '/images/client-logos/southside-housing-association.png', scale: 1.5 }
];

const renderLogo = item => (
  <img
    src={item.src}
    alt={item.alt}
    title={item.alt}
    loading="eager"
    decoding="async"
    draggable={false}
    style={{ height: `calc(var(--logoloop-logoHeight) * ${item.scale})` }}
  />
);

export default function ClientLogoLoop() {
  // Let visitors see the first group in full before the loop starts.
  const [moving, setMoving] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setMoving(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <LogoLoop
      logos={clients}
      speed={moving ? 60 : 0}
      intro={false}
      style={{
        '--logoloop-logoHeight': 'clamp(26px, 3vw, 34px)',
        '--logoloop-gap': 'clamp(19px, 3.2vw, 45px)'
      }}
      muted={0}
      fadeOutWidth={0.02}
      renderItem={renderLogo}
      ariaLabel="Organisations we work with"
      className="hp-logoloop"
    />
  );
}
