import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { StudentDashboard } from './pages/StudentDashboard';
import { AiTutor } from './pages/AiChat';
import { Library } from './pages/Library';
import { Faculty } from './pages/Faculty';
import { Coe } from './pages/Coe';
import { CollegeAdmin } from './pages/CollegeAdmin';
import { ItAdmin } from './pages/ItAdmin';

function ScrollToTop(): null {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App(): JSX.Element {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/ai-tutor" element={<AiTutor />} />
        <Route path="/library" element={<Library />} />
        <Route path="/faculty" element={<Faculty />} />
        <Route path="/coe" element={<Coe />} />
        <Route path="/admin" element={<CollegeAdmin />} />
        <Route path="/it-admin" element={<ItAdmin />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}