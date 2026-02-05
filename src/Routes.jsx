import { Routes, Route } from "react-router-dom";
import CompanyPage from "./CompanyPage";
import CompanyDetailPage from "./CompanyDetailPage";
import JobsPage from "./JobsPage";
import JobsDetailPage from "./JobsDetailPage";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import HomePage from "./HomePage";
import ProfilePage from "./ProfilePage";
import ProtectedRoute from "./ProtectedRoute";
    


function RouteList(){

    return (
    <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/companies" element={<ProtectedRoute><CompanyPage/></ProtectedRoute>}/>
        <Route path="/companies/:handle" element={<ProtectedRoute><CompanyDetailPage/></ProtectedRoute>}/>
        <Route path="/jobs" element={<ProtectedRoute><JobsPage/></ProtectedRoute>}/>
        <Route path="/jobs/:id" element={<ProtectedRoute><JobsDetailPage/></ProtectedRoute>}/>
        <Route path="/login" element={<LoginForm/>}/>
        <Route path="/signup" element={<RegisterForm/>}/>
        <Route path="/profile" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>}/>
    </Routes>
    )

}

export default RouteList;
    
    