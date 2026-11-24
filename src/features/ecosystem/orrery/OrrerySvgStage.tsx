import { BOXODE_PROJECTS } from "@/data/ecosystem";
import { AURA_COLORS, ORBIT_CONFIG, ORRERY_CX, ORRERY_CY } from "./orrery-config";

export interface PlanetPosition {
  x: number;
  y: number;
  sin: number;
}

interface OrrerySvgStageProps {
  positions: PlanetPosition[];
  lockedColor: string;
  enableGlowFilter: boolean;
  onSelectProject: (id: string) => void;
}

function PlanetNode({
  name,
  x,
  y,
  color,
  labelOffsetY,
  filterAttr,
  onClick,
}: {
  name: string;
  x: number;
  y: number;
  color: string;
  labelOffsetY: number;
  filterAttr?: string;
  onClick: () => void;
}) {
  return (
    <g onClick={onClick} className="cursor-pointer">
      <circle
        cx={x}
        cy={y}
        r="15"
        fill="none"
        stroke={color}
        strokeWidth="1"
        strokeDasharray="3 3"
        opacity="0.82"
      />
      <circle cx={x} cy={y} r="12" fill={color} opacity="0.3" />
      <circle cx={x} cy={y} r="7.5" fill={color} filter={filterAttr} />
      <circle cx={x - 1.5} cy={y - 1.5} r="2" fill="#FFFFFF" opacity="0.92" />
      <text
        x={x}
        y={y + labelOffsetY}
        textAnchor="middle"
        fill="#EDF1F7"
        fontSize="11"
        fontWeight="500"
        fontFamily="var(--font-jetbrains-mono), monospace"
      >
        {name}
      </text>
    </g>
  );
}

export function OrrerySvgStage({
  positions,
  lockedColor,
  enableGlowFilter,
  onSelectProject,
}: OrrerySvgStageProps) {
  const glowFilter = enableGlowFilter ? "url(#orbitalGlow)" : undefined;

  return (
    <svg
      viewBox="0 0 800 370"
      className="relative z-10 h-full w-full select-none"
      role="img"
      aria-label="Interactive Boxode open-source constellation orrery"
    >
      <defs>
        <radialGradient id="boxodeCoreSphere" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="32%" stopColor="#38BDF8" />
          <stop offset="72%" stopColor="#1C4D70" />
          <stop offset="100%" stopColor="#040814" />
        </radialGradient>
        {enableGlowFilter && (
          <filter id="orbitalGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>

      {/* Ultra-translucent continuous orbital tracks */}
      {ORBIT_CONFIG.map((cfg, idx) => {
        const proj = BOXODE_PROJECTS[idx];
        const c = AURA_COLORS[proj.aura];
        return (
          <g key={proj.id}>
            <ellipse
              cx={ORRERY_CX}
              cy={ORRERY_CY}
              rx={cfg.rx}
              ry={cfg.ry}
              fill="none"
              stroke={c.primary}
              strokeWidth="0.75"
              opacity="0.045"
            />
            <ellipse
              cx={ORRERY_CX}
              cy={ORRERY_CY}
              rx={cfg.rx}
              ry={cfg.ry}
              fill="none"
              stroke="rgba(203, 213, 225, 0.065)"
              strokeWidth="0.7"
            />
          </g>
        );
      })}

      {/* Multi-channel energy signals from Boxode Core to all 4 planets */}
      {BOXODE_PROJECTS.map((proj, idx) => {
        const pos = positions[idx];
        const c = AURA_COLORS[proj.aura];
        return (
          <g key={`signal-${proj.id}`}>
            <line
              x1={ORRERY_CX}
              y1={ORRERY_CY}
              x2={pos.x}
              y2={pos.y}
              stroke={c.primary}
              strokeWidth="0.85"
              strokeOpacity="0.24"
            />
            <line
              x1={ORRERY_CX}
              y1={ORRERY_CY}
              x2={pos.x}
              y2={pos.y}
              stroke={c.primary}
              strokeWidth="1.65"
              strokeOpacity="0.88"
              className="animate-thread-flow"
              style={{ animationDelay: `${idx * -0.72}s` }}
              filter={glowFilter}
            />
          </g>
        );
      })}

      {/* Rear-Arc Planets */}
      {BOXODE_PROJECTS.map((proj, idx) => {
        const pos = positions[idx];
        if (pos.sin >= 0) return null;
        return (
          <PlanetNode
            key={`rear-${proj.id}`}
            name={proj.name}
            x={pos.x}
            y={pos.y}
            color={AURA_COLORS[proj.aura].primary}
            labelOffsetY={-20}
            filterAttr={glowFilter}
            onClick={() => onSelectProject(proj.id)}
          />
        );
      })}

      {/* Central Boxode Core */}
      <g>
        <circle cx={ORRERY_CX} cy={ORRERY_CY} r="52" fill={lockedColor} opacity="0.12" />
        <circle
          cx={ORRERY_CX}
          cy={ORRERY_CY}
          r="34"
          fill="url(#boxodeCoreSphere)"
          stroke="#7DD3FC"
          strokeOpacity="0.65"
          strokeWidth="1.2"
          filter={glowFilter}
        />
        <g transform={`translate(${ORRERY_CX - 12}, ${ORRERY_CY - 13})`}>
          <polygon points="12,1 23,7 12,13 1,7" fill="rgba(255,255,255,0.9)" />
          <polygon points="1,7 12,13 12,25 1,19" fill="rgba(186,230,253,0.55)" />
          <polygon points="23,7 12,13 12,25 23,19" fill="rgba(14,42,71,0.75)" />
        </g>
      </g>

      {/* Front-Arc Planets */}
      {BOXODE_PROJECTS.map((proj, idx) => {
        const pos = positions[idx];
        if (pos.sin < 0) return null;
        return (
          <PlanetNode
            key={`front-${proj.id}`}
            name={proj.name}
            x={pos.x}
            y={pos.y}
            color={AURA_COLORS[proj.aura].primary}
            labelOffsetY={24}
            filterAttr={glowFilter}
            onClick={() => onSelectProject(proj.id)}
          />
        );
      })}
    </svg>
  );
}
