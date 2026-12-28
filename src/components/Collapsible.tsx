import { useId, useState, type ReactNode } from 'react'
import { Plus } from '@phosphor-icons/react'

interface CollapsibleProps {
  label: string
  className?: string
  children: ReactNode
  /** Si se pasan, el estado lo controla quien lo usa (acordeón). */
  open?: boolean
  onToggle?: () => void
}

export function Collapsible({ label, className = '', children, open: controlled, onToggle }: CollapsibleProps) {
  const [own, setOwn] = useState(false)
  const open = controlled ?? own
  const panelId = useId()

  return (
    <>
      <button
        type="button"
        className={`group/toggle flex cursor-pointer items-center justify-between gap-3 text-left ${className}`}
        onClick={onToggle ?? (() => setOwn((value) => !value))}
        aria-expanded={open}
        aria-controls={panelId}
      >
        {label}
        <span className="toggle-icon" aria-hidden="true">
          <Plus size={15} weight="bold" className={`transition-transform duration-500 ease-smooth ${open ? 'rotate-45' : ''}`} />
        </span>
      </button>
      <div id={panelId} className="collapse-panel" data-open={open} inert={!open}>
        <div className="overflow-hidden">{children}</div>
      </div>
    </>
  )
}
