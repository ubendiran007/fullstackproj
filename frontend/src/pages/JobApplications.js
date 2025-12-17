import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../utils/api';

const JobApplications = () => {
  const { jobId } = useParams();
  const [applications, setApplications] = useState([]);
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
    fetchJob();
  }, [jobId]);

  const fetchApplications = async () => {
    try {
      const res = await API.get(`/applications/job/${jobId}`);
      setApplications(res.data);
    } catch (error) {
      console.error('Error fetching applications:', error);
    }
  };

  const fetchJob = async () => {
    try {
      const res = await API.get(`/jobs/${jobId}`);
      setJob(res.data);
    } catch (error) {
      console.error('Error fetching job:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId, status) => {
    try {
      await API.put(`/applications/${applicationId}/status`, { status });
      setApplications(applications.map(app => 
        app._id === applicationId ? { ...app, status } : app
      ));
      alert('Status updated successfully');
    } catch (error) {
      alert('Failed to update status');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Job Applications</h1>
          {job && (
            <p className="text-gray-600">
              {job.title} at {job.company} • {applications.length} applications
            </p>
          )}
        </div>

        {applications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No applications received yet.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map(application => (
              <div key={application._id} className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{application.applicant.name}</h3>
                    <p className="text-gray-600 mb-1">{application.applicant.email}</p>
                    <p className="text-gray-600 mb-2">{application.applicant.phone}</p>
                    
                    {application.coverLetter && (
                      <div className="mb-4">
                        <h4 className="font-semibold mb-2">Cover Letter:</h4>
                        <p className="text-gray-700 bg-gray-50 p-3 rounded">
                          {application.coverLetter}
                        </p>
                      </div>
                    )}
                    
                    <p className="text-gray-500 text-sm">
                      Applied: {new Date(application.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  
                  <div className="ml-6">
                    <div className="mb-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        application.status === 'reviewed' ? 'bg-blue-100 text-blue-800' :
                        application.status === 'accepted' ? 'bg-green-100 text-green-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                      </span>
                    </div>
                    
                    <div className="space-y-2">
                      <a
                        href={`http://localhost:5000/${application.resume}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block bg-blue-600 text-white px-4 py-2 rounded text-center hover:bg-blue-700"
                      >
                        View Resume
                      </a>
                      
                      <select
                        value={application.status}
                        onChange={(e) => updateStatus(application._id, e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded"
                      >
                        <option value="pending">Pending</option>
                        <option value="reviewed">Reviewed</option>
                        <option value="accepted">Accepted</option>
                        <option value="rejected">Rejected</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JobApplications;