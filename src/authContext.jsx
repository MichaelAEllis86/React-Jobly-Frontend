// frontend/src/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import JoblyApi from "../api";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [applications, setApplications] = useState(new Set());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // 👈 new

  // useEffect(() => {
  //    JoblyApi.token = token; // set token for API calls! SYNCS API CLASS TOKEN!!
  //   if (token) {
  //     try {
  //       const decoded = jwtDecode(token);
  //       setUser(decoded);
  //     } catch (err) {
  //       console.error("Invalid token:", err);
  //       setUser(null);
  //       localStorage.removeItem("token");
  //     }
  //   } else {
  //     setUser(null);
  //   }
  //   setLoading(false); // 👈 done checking
  // }, [token]);

  useEffect(() => {
    async function loadUser(){
      setLoading(true); // start loading
      JoblyApi.token = token; // set token for API calls! SYNCS API CLASS TOKEN!!
      if (!token) {
        setUser(null);
        setApplications(new Set());
        setLoading(false);  
        return;
      }
      try{
        const { username } = jwtDecode(token);

        // Fetch authoritative user data
        const userData = await JoblyApi.getUser(username)
        setUser(userData);
        setApplications(new Set(userData.applications || []));
      }
      catch(err){
        console.error("auth loading failed:", err);
        setUser(null);
        setApplications(new Set());
        localStorage.removeItem("token"); // remove invalid token
      }
      finally{
        setLoading(false);  // done loading
      } 
    }
    loadUser();
  },[token]);
  // login function, sets token both in state and localStorage/Api class
  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    JoblyApi.token = newToken;
    navigate("/");
  };
  // logout function, clears token from state, localStorage, and Api class
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
    setApplications(new Set());
    JoblyApi.token = null;
    navigate("/");
  };

 /**
   * 📝 Apply to job
   */
  const applyToJob = async (jobId) => {
    if (!user || applications.has(jobId)) return;

    await JoblyApi.applyToJob(user.username, jobId);

    // Update local state immediately (no refetch)
    setApplications((apps) => new Set([...apps, jobId]));
  };
  

  const hasAppliedToJob = (id) => {
    return applications.has(id);
  }

  return (
    <AuthContext.Provider value={{ token, user, login, logout, loading, hasAppliedToJob, applyToJob }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);