import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react'

export function Loading({ label = 'Loading your study essentials...' }) {
  return <div className="state-message"><LoaderCircle className="spin" size={26} /><p>{label}</p></div>
}

export function ErrorState({ message, onRetry }) {
  return <div className="state-message error-state"><AlertCircle size={28} /><h3>We couldn’t load this right now</h3><p>{message || 'Please try again in a moment.'}</p>{onRetry && <button className="button button-outline" onClick={onRetry}>Try again</button>}</div>
}

export function PartnerStatus({ available, message }) {
  return <div className={`partner-status ${available ? 'status-online' : 'status-offline'}`} role="status">
    {available ? <CheckCircle2 size={17} /> : <AlertCircle size={17} />}
    <span><strong>{available ? 'Partner API connected' : 'Partner API unavailable'}</strong>{message && <small>{message}</small>}</span>
  </div>
}
