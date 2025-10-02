import React, { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "./AuthContext";
import RegistrationTable from './Fees.jsx'

const API_BASE_URL = "http://localhost:8080/api/admin";

function ProtectedFees() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [hasAcceptedPaper, setHasAcceptedPaper] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user || user.role !== "user") {
      navigate("/auth");
      return;
    }

    const checkPaperStatus = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          navigate("/auth");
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
          // Check accepted or accepted with minor/major revision
          const accepted = data.some(paper => 
            paper.status === 'accepted' || 
            paper.status === 'accepted_with_minor_revision' || 
            paper.status === 'accepted_with_major_revision'
          );
          setHasAcceptedPaper(accepted);
          if (!accepted) {
            navigate("/paper-status");
          }
        } else {
          navigate("/paper-status");
        }
      } catch (err) {
        console.error("Error checking paper status:", err);
        navigate("/paper-status");
      } finally {
        setLoading(false);
      }
    };

    checkPaperStatus();
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg font-medium">Checking access...</p>
        </div>
      </div>
    );
  }

  if (!hasAcceptedPaper) {
    return null; // Will redirect
  }

  return <RegistrationTable />;
}

export default ProtectedFees;
