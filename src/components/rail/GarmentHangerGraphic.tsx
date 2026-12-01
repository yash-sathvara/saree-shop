import type { RailItem } from '../../data/railItems'

interface GarmentHangerGraphicProps {
  item: RailItem
  view?: 'FRONT' | 'BACK'
}

export function GarmentHangerGraphic({
  item,
  view = 'FRONT',
}: GarmentHangerGraphicProps) {
  const { silhouette, pattern, bodyColor, borderColor, zariColor, image, name } =
    item
  const isBack = view === 'BACK'

  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`noolam-rail-garment-img ${isBack ? 'is-back' : ''}`}
        loading="lazy"
      />
    )
  }

  return (
    <svg viewBox="0 0 180 270" fill="none" aria-hidden="true">
      {/* Chrome Hook */}
      <path
        d="M90 6C90 2 96 2 96 7C96 10 90 12 90 17V24"
        stroke="#7a828e"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Wooden Hanger */}
      <path
        d="M90 22L28 48C23 50 24 56 30 56H150C156 56 157 50 152 48L90 22Z"
        fill="#a87344"
        stroke="#784d27"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M44 49H136" stroke="#c89462" strokeWidth="1.4" strokeLinecap="round" />

      {silhouette === 'silk-saree' && (
        <g>
          {/* Folded Silk Saree Body */}
          <rect
            x="40"
            y="48"
            width="100"
            height="196"
            rx="4"
            fill={bodyColor}
            stroke="rgba(0,0,0,0.12)"
            strokeWidth="1"
          />
          {/* Vertical Silk Pleat Shadows */}
          <path
            d="M58 48V244M78 48V244M98 48V244M118 48V244"
            stroke="rgba(0,0,0,0.14)"
            strokeWidth="2"
          />
          <path
            d="M62 48V244M82 48V244M102 48V244M122 48V244"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.2"
          />

          {/* Pattern Overlay */}
          {pattern === 'checks' && (
            <g opacity="0.55">
              <path
                d="M40 72H140M40 96H140M40 120H140M40 144H140M40 168H140M40 192H140"
                stroke={borderColor}
                strokeWidth="3.5"
              />
              <path
                d="M54 48V214M74 48V214M94 48V214M114 48V214M130 48V214"
                stroke={zariColor}
                strokeWidth="2"
              />
            </g>
          )}

          {pattern === 'temple' && (
            <path
              d="M40 70L58 84L40 98L58 112L40 126L58 140L40 154L58 168L40 182L58 196L40 210"
              fill={borderColor}
              opacity="0.88"
            />
          )}

          {pattern === 'brocade' && (
            <g fill={zariColor} opacity="0.65">
              {[76, 114, 152, 190].map((cy) =>
                [60, 90, 120].map((cx) => (
                  <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.8" />
                )),
              )}
            </g>
          )}

          {/* Side & Bottom Zari Border */}
          <rect
            x={isBack ? 40 : 124}
            y="48"
            width="16"
            height="196"
            fill={borderColor}
            opacity="0.92"
          />
          <rect x="40" y="216" width="100" height="28" fill={borderColor} />
          <path d="M40 216H140M40 223H140M40 238H140" stroke={zariColor} strokeWidth="1.8" />
        </g>
      )}

      {silhouette === 'half-saree' && (
        <g>
          {/* Blouse Top */}
          <path
            d="M58 50L90 60L122 50L132 76L116 82V104H64V82L48 76L58 50Z"
            fill={borderColor}
          />
          {/* Flared Lehenga Skirt */}
          <path
            d="M64 104H116L142 238H38L64 104Z"
            fill={bodyColor}
          />
          <path
            d="M74 104L58 238M90 104V238M106 104L122 238"
            stroke="rgba(0,0,0,0.16)"
            strokeWidth="2"
          />
          {/* Diagonal Half-Saree Voni Drape */}
          <path
            d={isBack ? 'M64 52L120 140L106 154L56 66Z' : 'M116 52L58 164L74 176L124 66Z'}
            fill={borderColor}
            opacity="0.9"
          />
          {/* Bottom Zari Border */}
          <path d="M41 220H139L142 238H38L41 220Z" fill={zariColor} opacity="0.88" />
        </g>
      )}

      {silhouette === 'full-sleeve-blouse' && (
        <g>
          {/* Long Sleeves + Torso */}
          <path
            d="M56 50C68 58 112 58 124 50L156 146L140 152L122 86V174H58V86L40 152L24 146L56 50Z"
            fill={bodyColor}
          />
          {/* Neckline */}
          <path
            d={
              isBack
                ? 'M70 52C74 96 106 96 110 52'
                : 'M72 52C76 76 104 76 108 52'
            }
            fill="#f5f5f7"
            stroke={zariColor}
            strokeWidth="2"
          />
          {/* Zari Cuffs & Waist Border */}
          <path d="M26 140L42 146L40 152L24 146Z" fill={zariColor} />
          <path d="M154 140L138 146L140 152L156 146Z" fill={zariColor} />
          <rect x="58" y="164" width="64" height="10" fill={borderColor} />
          <path d="M58 164H122" stroke={zariColor} strokeWidth="1.5" />
        </g>
      )}

      {silhouette === 'half-sleeve-blouse' && (
        <g>
          {/* Short Sleeves + Torso */}
          <path
            d="M56 50C68 58 112 58 124 50L150 96L132 106L120 82V172H60V82L48 106L30 96L56 50Z"
            fill={bodyColor}
          />
          {/* Neckline */}
          <path
            d={
              isBack
                ? 'M68 52C72 102 108 102 112 52'
                : 'M72 52C76 78 104 78 108 52'
            }
            fill="#f5f5f7"
            stroke={zariColor}
            strokeWidth="2"
          />
          {/* Sleeve & Hem Zari Trim */}
          <path d="M34 90L50 100L48 106L30 96Z" fill={zariColor} />
          <path d="M146 90L130 100L132 106L150 96Z" fill={zariColor} />
          <rect x="60" y="162" width="60" height="10" fill={borderColor} />
          <path d="M60 162H120" stroke={zariColor} strokeWidth="1.5" />
        </g>
      )}
    </svg>
  )
}
