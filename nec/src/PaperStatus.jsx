import React, { useEffect, useState, useContext } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import Header from "./Header";

const API_BASE_URL = "http://localhost:8080/api/admin";

function PaperStatus() {
  const { logout, user, login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "user") {
      navigate("/auth");
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchPaperStatus = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token || !user) {
          setPapers([]);
          setLoading(false);
          return;
        }

        const res = await fetch(`${API_BASE_URL}/paper-status/${user.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        const data = await res.json();
        if (res.ok && Array.isArray(data)) {
          setPapers(data);
        } else {
          setPapers([]);
          console.warn("Failed to fetch paper status:", data);
        }
      } catch (err) {
        console.error("Error fetching paper status:", err);
        setPapers([]);
      } finally {
        setLoading(false);
      }
    };

    if (user && user.role === "user") {
      fetchPaperStatus();
    }
  }, [user]);

  useEffect(() => {
    const token = searchParams.get("token");
    if (token) {
      login(token);
      navigate("/paper-status", { replace: true });
    }
  }, [searchParams, login, navigate]);

  const getStatusColor = (status) => {
    switch (status) {
      case "submitted":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "under_review":
        return "bg-amber-100 text-amber-700 border-amber-200";
      case "accepted":
      case "accepted_with_minor_revision":
      case "accepted_with_major_revision":
        return "bg-green-100 text-green-700 border-green-200";
      case "rejected":
        return "bg-red-100 text-red-700 border-red-200";
      case "published":
        return "bg-purple-100 text-purple-700 border-purple-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "submitted":
        return (
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-8.293l-3-3a1 1 0 00-1.414 0l-3 3a1 1 0 001.414 1.414L9 9.414V13a1 1 0 102 0V9.414l1.293 1.293a1 1 0 001.414-1.414z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "under_review":
        return (
          <svg
            className="w-5 h-5 mr-2 animate-spin"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "accepted":
      case "accepted_with_minor_revision":
      case "accepted_with_major_revision":
        return (
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "rejected":
        return (
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
        );
      case "published":
        return (
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
              clipRule="evenodd"
            />
          </svg>
        );
    }
  };

  const formatAuthors = (authors) => {
    if (typeof authors === "string") {
      try {
        authors = JSON.parse(authors);
      } catch (e) {
        return authors;
      }
    }
    if (Array.isArray(authors)) {
      return authors.map((author) => `${author.name} (${author.email})`).join(", ");
    }
    return "N/A";
  };

  const downloadAbstract = (base64Data, paperTitle) => {
    if (!base64Data) {
      alert("No abstract file available");
      return;
    }
    const cleanedBase64 = base64Data.replace(/\s/g, "");
    const byteCharacters = atob(cleanedBase64);
    const byteNumbers = new Array(byteCharacters.length);
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    const byteArray = new Uint8Array(byteNumbers);

    let mimeType = "application/pdf";
    let extension = "pdf";

    if (byteArray.length > 4) {
      if (
        byteArray[0] === 0x25 &&
        byteArray[1] === 0x50 &&
        byteArray[2] === 0x44 &&
        byteArray[3] === 0x46
      ) {
        mimeType = "application/pdf";
        extension = "pdf";
      } else if (
        byteArray[0] === 0xD0 &&
        byteArray[1] === 0xCF &&
        byteArray[2] === 0x11 &&
        byteArray[3] === 0xE0
      ) {
        mimeType = "application/msword";
        extension = "doc";
      } else if (byteArray[0] === 0x50 && byteArray[1] === 0x4B) {
        mimeType =
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
        extension = "docx";
      }
    }

    const blob = new Blob([byteArray], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = `${paperTitle}_abstract.${extension}`;
    downloadLink.click();
    window.URL.revokeObjectURL(url);
  };

  const getStatusDescription = (status) => {
    switch (status) {
      case "submitted":
        return "Your paper has been submitted and is waiting for review assignment.";
      case "under_review":
        return "Your paper is currently being reviewed by our experts.";
      case "accepted":
        return "Congratulations! Your paper has been accepted for publication.";
      case "accepted_with_minor_revision":
        return "Congratulations! Your paper has been accepted with minor revisions required.";
      case "accepted_with_major_revision":
        return "Congratulations! Your paper has been accepted with major revisions required.";
      case "rejected":
        return "Your paper has been reviewed and unfortunately not accepted at this time.";
      case "published":
        return "Your paper has been published successfully.";
      default:
        return "Status unknown.";
    }
  };

  const canSubmitAnotherPaper = () => {
    const hasMinorRevision = papers.some(paper => paper.status === "accepted_with_minor_revision");
    const hasMajorRevision = papers.some(paper => paper.status === "accepted_with_major_revision");
    return hasMajorRevision && !hasMinorRevision;
  };

  const getAssignedReviewerId = () => {
    const majorRevisionPaper = papers.find(paper => paper.status === "accepted_with_major_revision");
    return majorRevisionPaper ? majorRevisionPaper.assignedReviewerId : null;
  };

  // Find the latest paper by createdAt
  const latestPaper =
    papers.length > 0
      ? papers.reduce((latest, curr) =>
          new Date(curr.createdAt) > new Date(latest.createdAt) ? curr : latest
        )
      : null;

  // Find the latest paper that needs resubmission (minor or major revision)
  const paperToResubmit = papers
    .filter(paper => {
      // Check both status and reviewStatus for minor or major revision
      const statusCheck = paper.status === "accepted_with_minor_revision" || paper.status === "accepted_with_major_revision";
      const reviewStatusCheck = paper.reviewStatus === "accepted_with_minor_revision" || paper.reviewStatus === "accepted_with_major_revision";
      return statusCheck || reviewStatusCheck;
    })
    .reduce((latest, curr) => !latest || new Date(curr.createdAt) > new Date(latest.createdAt) ? curr : latest, null);

  // Determine if "Submit Another" should be enabled based on latest submission only
  const canSubmitAnother =
    papers.length === 0 || // Allow first paper submission
    (paperToResubmit && paperToResubmit.id === latestPaper?.id); // Only if latest paper needs resubmission

  // Helper to navigate to registration with reviewer info
  const handleSubmitAnother = () => {
    if (canSubmitAnother) {
      const paper = latestPaper;
      const isResubmission = !!paper && (paper.status === "accepted_with_minor_revision" || paper.status === "accepted_with_major_revision" || paper.reviewStatus === "accepted_with_minor_revision" || paper.reviewStatus === "accepted_with_major_revision");
      navigate("/registration", {
        state: {
          paper: paper,
          isResubmission: isResubmission,
          assignedReviewerId: paper?.assignedReviewerId
        },
      });
    } else {
      navigate("/registration");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Loading paper status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28">
        <div className="flex gap-8">
          {/* Sidebar */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-8 space-y-6">
              {/* User Profile Card */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="text-center">
                  <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {user?.name || "User"}
                  </h3>
                  <p className="text-gray-600 text-sm">Conference Participant</p>
                  <button
                    onClick={() => {
                      logout();
                      navigate("/auth");
                    }}
                    className="mt-4 inline-flex items-center px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-medium rounded-md shadow-sm transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                  >
                    Logout
                  </button>
                </div>
              </div>

              {/* Quick Actions */}
            
              {/* Status Summary */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                    />
                  </svg>
                  Status Summary
                </h4>
                <div className="space-y-3">
                  {papers.length > 0 && (
                    <>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Total Papers</span>
                        <span className="font-medium text-gray-800">{papers.length}</span>
                      </div>
                      {[
                        "submitted",
                        "under_review",
                        "accepted",
                        "accepted_with_minor_revision",
                        "accepted_with_major_revision",
                        "rejected",
                        "published",
                      ].map((status) => {
                        const count = papers.filter((p) => p.status === status).length;
                        if (count === 0) return null;
                        return (
                          <div
                            key={status}
                            className="flex justify-between items-center"
                          >
                            <span className="text-sm text-gray-600 capitalize">
                              {status.replace("_", " ")}
                            </span>
                            <span
                              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(
                                status
                              )}`}
                            >
                              {count}
                            </span>
                          </div>
                        );
                      })}
                    </>
                  )}
                </div>
              </div>

              {/* Navigation Links */}
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <h4 className="font-semibold text-gray-800 mb-4 flex items-center">
                  <svg
                    className="w-5 h-5 mr-2 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                  Navigation
                </h4>
                <div className="space-y-2">
                  {[
                    { path: "/", label: "Home", icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
                    { path: "/dates", label: "Important Dates", icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" },
                    { path: "/papers", label: "Call for Papers", icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
                    { path: "/schedule", label: "Schedule", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
                  ].map(({ path, label, icon }) => (
                    <button
                      key={path}
                      onClick={() => navigate(path)}
                      className="w-full text-left text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md hover:bg-blue-50 transition-all duration-200 flex items-center space-x-3"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d={icon}
                        />
                      </svg>
                      <span className="text-sm font-medium">{label}</span>
                    </button>
                  ))}
                  {papers.some(paper => paper.status === 'accepted') && (
                    <button
                      onClick={() => navigate('/fees')}
                      className="w-full text-left text-gray-700 hover:text-green-600 px-3 py-2 rounded-md hover:bg-green-50 transition-all duration-200 flex items-center space-x-3"
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"
                        />
                      </svg>
                      <span className="text-sm font-medium">Fees</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-w-0">
            <div className="mb-8">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-blue-100 p-2 rounded-md">
                  <svg
                    className="w-6 h-6 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Your Research Papers
                  </h2>
                  <p className="text-gray-600">
                    Monitor the current status and progress of all your submissions
                  </p>
                </div>
              </div>

              {papers.length > 0 && (
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center font-medium">
                        {papers.length}
                      </div>
                      <span className="text-gray-800 font-medium">
                        {papers.length === 1
                          ? "Paper Submitted"
                          : "Papers Submitted"}
                      </span>
                    </div>
                    <button
                      onClick={handleSubmitAnother}
                      disabled={!canSubmitAnother}
                      className={`text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-1 hover:underline transition-all duration-200 ${
                        !canSubmitAnother
                          ? "opacity-50 cursor-not-allowed pointer-events-none"
                          : ""
                      }`}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 4v16m8-8H4"
                        />
                      </svg>
                      <span>Re-Submit</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {papers.length === 0 ? (
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg
                    className="w-10 h-10 text-blue-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">
                  No Papers Submitted Yet
                </h3>
                <p className="text-gray-600 mb-6">
                  Get started by submitting your first research paper. Join our
                  academic community today!
                </p>
                <button
                  onClick={handleSubmitAnother}
                  disabled={!canSubmitAnother}
                  className={`inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md shadow-sm transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                    !canSubmitAnother
                      ? "opacity-50 cursor-not-allowed pointer-events-none"
                      : ""
                  }`}
                >
                  <svg
                    className="w-5 h-5 mr-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Submit Your First Paper
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                {papers.map((paper, index) => (
                  <div
                    key={paper.id}
                    className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:bg-gray-50 transition-all duration-200"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <div className="flex items-start space-x-4 mb-4">
                          <div className="bg-blue-100 p-2 rounded-md">
                            <svg
                              className="w-6 h-6 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-gray-800 mb-2">
                              {paper.paperTitle}
                            </h3>
                            <div className="space-y-2">
                              <div className="flex items-start space-x-2">
                                <svg
                                  className="w-4 h-4 text-gray-600 mt-1"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-7.5a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z"
                                  />
                                </svg>
                                <p className="text-sm text-gray-600">
                                  <span className="font-medium text-gray-800">
                                    Authors:
                                  </span>{" "}
                                  {formatAuthors(paper.authors)}
                                </p>
                              </div>
                              <div className="flex items-center space-x-2">
                                <svg
                                  className="w-4 h-4 text-gray-600"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                                <p className="text-sm text-gray-600">
                                  <span className="font-medium text-gray-800">
                                    Submitted:
                                  </span>{" "}
                                  {new Date(paper.createdAt).toLocaleDateString(
                                    "en-US",
                                    {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    }
                                  )}
                                </p>
                              </div>
                              {paper.updatedAt &&
                                paper.updatedAt !== paper.createdAt && (
                                  <div className="flex items-center space-x-2">
                                    <svg
                                      className="w-4 h-4 text-gray-600"
                                      fill="none"
                                      stroke="currentColor"
                                      viewBox="0 0 24 24"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                                      />
                                    </svg>
                                    <p className="text-sm text-gray-600">
                                      <span className="font-medium text-gray-800">
                                        Updated:
                                      </span>{" "}
                                      {new Date(paper.updatedAt).toLocaleDateString(
                                        "en-US",
                                        {
                                          year: "numeric",
                                          month: "long",
                                          day: "numeric",
                                        }
                                      )}
                                    </p>
                                  </div>
                                )}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div
                        className={`inline-flex items-center px-4 py-2 rounded-md font-medium text-sm ${getStatusColor(
                          paper.status
                        )}`}
                      >
                        {getStatusIcon(paper.status)}
                        <span>{paper.status.replace("_", " ").toUpperCase()}</span>
                      </div>
                    </div>

                    {/* Abstract Section */}
                    {paper.abstractBlob && (
                      <div className="bg-gray-50 rounded-md p-4 mb-4 border border-gray-200">
                        <div className="flex justify-between items-center">
                          <div className="flex items-center space-x-3">
                            <div className="bg-blue-100 p-2 rounded-md">
                              <svg
                                className="w-5 h-5 text-blue-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                />
                              </svg>
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-800">
                                Research Abstract
                              </h4>
                              <p className="text-sm text-gray-600">
                                Download your submitted abstract
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              downloadAbstract(paper.abstractBlob, paper.paperTitle)
                            }
                            className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md shadow-sm transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                          >
                            <svg
                              className="w-5 h-5 mr-2"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                              />
                            </svg>
                            Download
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Review Status */}
                    {paper.reviewStatus && (
                      <div className="bg-gray-50 rounded-md p-4 mb-4 border border-gray-200">
                        <div className="flex items-start space-x-3">
                          <div className="bg-blue-100 p-2 rounded-md">
                            <svg
                              className="w-5 h-5 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                              />
                            </svg>
                          </div>
                          <div className="flex-1">
                            <h5 className="font-medium text-gray-800 mb-2">
                              Review Information
                            </h5>
                            <p className="text-gray-600 mb-3">
                              <span className="font-medium text-gray-800">
                                Review Status:
                              </span>{" "}
                              {paper.reviewStatus.replace("_", " ").toUpperCase()}
                            </p>
                            {paper.comments && (
                              <div className="bg-blue-50 rounded-md p-3 mb-3">
                                <p className="text-gray-800 font-medium mb-2">
                                  Reviewer Comments:
                                </p>
                                <p className="text-gray-600">{paper.comments}</p>
                              </div>
                            )}
                            {paper.reviewedAt && (
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <svg
                                  className="w-4 h-4"
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                                <span className="font-medium">
                                  Reviewed on:{" "}
                                  {new Date(paper.reviewedAt).toLocaleDateString(
                                    "en-US",
                                    {
                                      year: "numeric",
                                      month: "long",
                                      day: "numeric",
                                    }
                                  )}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Status Actions */}
                    <div className="bg-gray-50 rounded-md p-4 border border-gray-200">
                      <div
                        className={`flex items-center px-4 py-3 rounded-md ${getStatusColor(
                          paper.status
                        )}`}
                      >
                        <div className="p-1 rounded-full mr-3">
                          {getStatusIcon(paper.status)}
                        </div>
                        <div>
                          <span className="font-medium text-base">
                            {paper.status === "accepted"
                              ? "🎉 Paper Accepted!"
                              : paper.status === "accepted_with_minor_revision"
                              ? "🎉 Paper Accepted with Minor Revisions!"
                              : paper.status === "accepted_with_major_revision"
                              ? "🎉 Paper Accepted with Major Revisions!"
                              : paper.status === "rejected"
                              ? "Paper Not Accepted"
                              : paper.status === "published"
                              ? "🚀 Paper Published!"
                              : paper.status === "under_review"
                              ? "Under Review"
                              : paper.assignedReviewerName
                              ? "Reviewer Assigned"
                              : "Submission Received"}
                          </span>
                          <p className="text-sm">
                            {paper.status === "accepted"
                              ? "Your research has been approved for publication"
                              : paper.status === "accepted_with_minor_revision"
                              ? "Your paper has been accepted with minor revisions required"
                              : paper.status === "accepted_with_major_revision"
                              ? "Your paper has been accepted with major revisions required"
                              : paper.status === "rejected"
                              ? "Consider reviewer feedback for future submissions"
                              : paper.status === "published"
                              ? "Your research is now available to the academic community"
                              : paper.status === "under_review"
                              ? "Our experts are currently evaluating your paper"
                              : paper.assignedReviewerName
                              ? `Your paper has been assigned to ${paper.assignedReviewerName} for review`
                              : "Your paper is in the queue for review assignment"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PaperStatus;
