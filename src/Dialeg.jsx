import { useEffect, useRef } from 'react'

export function Dialeg({ titol, tanca, className = '', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialeg = ref.current
    dialeg.showModal()
    return () => dialeg.close()
  }, [])
  return <dialog ref={ref} className={'dialeg ' + className} aria-label={titol}
    onCancel={event => { event.preventDefault(); tanca() }}>
    <h2>{titol}</h2>{children}
  </dialog>
}
