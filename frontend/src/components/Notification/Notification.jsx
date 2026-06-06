import './Notification.css'

function Notification({ notification, onClose }) {
  if (!notification) return null

  return (
    <div className={`alert ${notification.type === 'success' ? 'alert-success' : 'alert-danger'} d-flex align-items-center gap-2 mb-4`} role="alert">
      <span className="badge bg-white text-dark flex-shrink-0">
        {notification.type === 'success' ? '✓' : '✕'}
      </span>
      <span>{notification.message}</span>
    </div>
  )
}

export default Notification
