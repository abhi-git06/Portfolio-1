import CountUp from './CountUp'

const bars = [30, 48, 72, 42, 86, 58, 96, 66, 40, 78, 52, 90, 62, 36, 74, 48, 84, 56, 32, 68]

export default function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-topline">
        <span>ABHISHEK S / PROJECT STUDY</span>
        <span className="visual-live"><i /> INTERACTIVE</span>
      </div>

      {type === 'map' && (
        <div className="map-scene">
          <div className="scan-line" />
          <svg viewBox="0 0 620 440" preserveAspectRatio="xMidYMid meet">
            <defs>
              <pattern id="map-grid" width="42" height="42" patternUnits="userSpaceOnUse">
                <path d="M42 0H0V42" fill="none" stroke="rgba(255,255,255,.09)" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="620" height="440" fill="url(#map-grid)" />
            <g className="contours">
              <path d="M-20 278C76 196 118 310 205 228S348 97 433 161s115 36 212-50" />
              <path d="M-32 322c106-84 166 28 245-48s124-124 218-67 128 26 223-58" />
              <path d="M-15 365c101-64 172 35 254-34s130-102 213-51 118 26 198-31" />
              <path d="M18 191c77-72 137 23 209-45S348 40 418 91s104 38 178-12" />
              <path d="M52 129c61-46 109 18 169-33s110-63 165-28 84 31 140-1" />
            </g>
            <g className="map-nodes">
              <circle cx="173" cy="235" r="6" /><circle cx="328" cy="156" r="6" />
              <circle cx="438" cy="232" r="6" /><circle cx="268" cy="311" r="6" />
              <circle cx="492" cy="125" r="6" />
            </g>
          </svg>
          <div className="map-caption"><strong>CFVI</strong><span>SATELLITE → INDEX → MAP</span></div>
        </div>
      )}

      {type === 'signal' && (
        <div className="signal-scene">
          <div className="signal-bars">
            {bars.map((height, index) => <i key={index} style={{ '--bar-h': `${height}%`, '--bar-i': index }} />)}
          </div>
          <div className="signal-metrics">
            <div><strong><CountUp end={99.95} decimals={2} suffix="%" /></strong><span>MODEL ACCURACY</span></div>
            <div><strong><CountUp end={50859} /></strong><span>TRAINING SAMPLES</span></div>
          </div>
        </div>
      )}

      {type === 'habit' && (
        <div className="habit-scene">
          <div className="orbit orbit-one"><i /></div>
          <div className="orbit orbit-two"><i /></div>
          <div className="orbit orbit-three"><i /></div>
          <div className="habit-core">H<span>·</span></div>
          <div className="habit-label label-a">JWT / SECURE</div>
          <div className="habit-label label-b">CRON / INSIGHTS</div>
          <div className="habit-label label-c">SQL / STREAKS</div>
        </div>
      )}

      {type === 'kanban' && (
        <div className="kanban-scene">
          {['TO DO', 'IN PROGRESS', 'DONE'].map((column, columnIndex) => (
            <div className="kanban-column" key={column}>
              <span>{column}<b>0{columnIndex + 1}</b></span>
              {[0, 1, 2].slice(0, 3 - columnIndex).map((card) => (
                <i key={card} style={{ '--card-i': columnIndex + card }}><b /><b /><b /></i>
              ))}
            </div>
          ))}
          <div className="kanban-cursor">↗</div>
        </div>
      )}

      {type === 'travel' && (
        <div className="travel-scene">
          <div className="travel-word">ASR</div>
          <svg viewBox="0 0 560 260" preserveAspectRatio="none">
            <path className="route-base" d="M20 218C117 222 96 56 216 84s113 151 188 83 64-129 137-119" />
            <path className="route-active" d="M20 218C117 222 96 56 216 84s113 151 188 83 64-129 137-119" />
            <circle cx="20" cy="218" r="7" /><circle cx="216" cy="84" r="7" /><circle cx="541" cy="48" r="7" />
          </svg>
          <div className="travel-meta"><span>TOUR PACKAGES</span><span>VEHICLE LISTINGS</span><span>ADMIN</span></div>
        </div>
      )}

      {type === 'ledger' && (
        <div className="ledger-scene">
          <div className="ledger-flow">
            <span>DONATION</span><i>→</i><span>ALLOCATION</span><i>→</i><span>PUBLIC REPORT</span>
          </div>
          <div className="ledger-table">
            {[86, 64, 74, 48, 68].map((width, index) => (
              <div key={index} style={{ '--row-i': index }}><b>0{index + 1}</b><i style={{ width: `${width}%` }} /><span>VERIFIED</span></div>
            ))}
          </div>
          <div className="ledger-stamp">TRANSPARENCY<br />BY DESIGN</div>
        </div>
      )}
    </div>
  )
}
