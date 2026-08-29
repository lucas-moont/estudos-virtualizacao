import { MILESTONES, type MilestoneId } from '../types/milestone'

type MilestoneNavProps = {
  current: MilestoneId
  onChange: (id: MilestoneId) => void
}

export function MilestoneNav({ current, onChange }: MilestoneNavProps) {
  return (
    <nav className="milestone-nav" aria-label="Milestones">
      {MILESTONES.map((milestone) => (
        <button
          key={milestone.id}
          type="button"
          className={current === milestone.id ? 'nav-btn is-active' : 'nav-btn'}
          disabled={!milestone.implemented}
          onClick={() => onChange(milestone.id)}
        >
          {milestone.shortLabel}
        </button>
      ))}
    </nav>
  )
}
