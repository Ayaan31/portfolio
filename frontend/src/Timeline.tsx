import Icon from './Icon'
import type { Role } from './portfolio'

export default function Timeline({ roles }: { roles: Role[] }) {
  return (
    <ol className="timeline">
      {roles.map(role => (
        <li key={role.company + role.dates}>
          <div className="dates">
            {role.dates}
            {role.location && <span>{role.location}</span>}
          </div>
          <div>
            <h3>{role.company}</h3>
            <p className="job-title">{role.title}</p>
            <p>{role.description}</p>
            {role.contributions && (
              <a className="text-link" href={role.contributions} target="_blank" rel="noreferrer">
                View contributions <Icon name="upRight" size={16} />
              </a>
            )}
          </div>
        </li>
      ))}
    </ol>
  )
}
