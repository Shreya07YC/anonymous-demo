import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchAbuseLogs } from '../../store/abuseSlice'

const AbuseLogs = () => {
  const dispatch = useDispatch()
  const { logs, isLoading, error } = useSelector((state) => state.abuse)

  useEffect(() => {
    dispatch(fetchAbuseLogs())
  }, [dispatch])

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'high': return '#dc3545'
      case 'medium': return '#ffc107'
      case 'low': return '#28a745'
      default: return '#6c757d'
    }
  }

  if (isLoading) {
    return <div className="loading">Loading abuse logs...</div>
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>
  }

  return (
    <div className="abuse-logs-container">
      <h2>Abuse Detection Logs</h2>
      
      {logs.length === 0 ? (
        <div className="no-logs">
          <p>No abuse logs found.</p>
        </div>
      ) : (
        <div className="logs-list">
          {logs.map((log) => (
            <div key={log.id} className="log-card">
              <div className="log-header">
                <div className="log-info">
                  <span className="log-type">COMMENT</span>
                  <span className="log-id">#{log.id}</span>
                </div>
                <div 
                  className="log-severity"
                  style={{ backgroundColor: getSeverityColor(log.label || log.severity) }}
                >
                  {log.label || log.severity || 'unknown'}
                </div>
              </div>
              
              <div className="log-content">
                <div className="log-text">
                  <strong>Content:</strong>
                  <p className="content-preview">{log.text || log.content_text}</p>
                </div>
                
                {log.confidence && (
                  <div className="confidence-score">
                    <strong>Confidence Score:</strong> {(log.confidence * 100).toFixed(1)}%
                  </div>
                )}
                
                <div className="log-details">
                  <span><strong>Comment ID:</strong> {log.commentId || log.comment_id}</span>
                  <span><strong>User ID:</strong> {log.userId || log.user_id}</span>
                  <span><strong>Detected:</strong> {formatDate(log.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default AbuseLogs