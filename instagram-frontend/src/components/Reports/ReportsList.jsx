import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchReports } from '../../store/reportsSlice'

const ReportsList = () => {
  const dispatch = useDispatch()
  const { reports, isLoading, error } = useSelector((state) => state.reports)

  useEffect(() => {
    dispatch(fetchReports())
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return '#ffa500'
      case 'resolved': return '#28a745'
      case 'dismissed': return '#6c757d'
      default: return '#007bff'
    }
  }

  if (isLoading) {
    return <div className="loading">Loading reports...</div>
  }

  if (error) {
    return <div className="error-message">Error: {error}</div>
  }

  return (
    <div className="reports-container">
      <h2>Reports</h2>
      
      {reports.length === 0 ? (
        <div className="no-reports">
          <p>No reports found. Reports will appear here when users report content.</p>
        </div>
      ) : (
        <div className="reports-list">
          {reports.map((report) => (
            <div key={report.id} className="report-card">
              <div className="report-header">
                <div className="report-info">
                  <span className="report-type">REPORT</span>
                  <span className="report-id">#{report.id}</span>
                </div>
                <div 
                  className="report-status"
                  style={{ backgroundColor: getStatusColor(report.status) }}
                >
                  {report.status || 'pending'}
                </div>
              </div>
              
              <div className="report-content">
                <div className="report-reason">
                  <strong>Reason:</strong> {report.reason}
                </div>
                
                <div className="report-details">
                  <span><strong>Comment ID:</strong> {report.commentId || report.comment_id}</span>
                  <span><strong>Reported By:</strong> User #{report.reportedBy || report.reported_by}</span>
                  <span><strong>Date:</strong> {formatDate(report.createdAt)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ReportsList