import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { createReport } from '../../store/reportsSlice'

const ReportModal = ({ contentType, contentId, onClose }) => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { isLoading } = useSelector((state) => state.reports)
  
  const [reason, setReason] = useState('')

  const reportReasons = [
    'Spam',
    'Harassment',
    'Hate Speech',
    'Violence',
    'Inappropriate Content',
    'Copyright Violation',
    'Other',
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const reportData = {
      comment_id: contentId,
      reported_by: user.id,
      reason,
    }
    
    dispatch(createReport(reportData)).then((result) => {
      if (result.type === 'reports/create/fulfilled') {
        alert('Report submitted successfully')
        onClose()
      }
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Report {contentType}</h3>
          <button onClick={onClose} className="close-button">×</button>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Reason for reporting:</label>
            <select
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
            >
              <option value="">Select a reason</option>
              {reportReasons.map((reasonOption) => (
                <option key={reasonOption} value={reasonOption}>
                  {reasonOption}
                </option>
              ))}
            </select>
          </div>
          
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="cancel-button">
              Cancel
            </button>
            <button type="submit" disabled={isLoading} className="submit-button">
              {isLoading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ReportModal