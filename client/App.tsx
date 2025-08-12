import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LoadingProvider, useLoading } from "@/hooks/use-loading";
import { UserProvider } from "@/hooks/use-user";
import { I18nProvider, useI18n } from "@/hooks/use-i18n";
import Loading from "@/components/ui/loading";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  Clock,
  BookOpen,
  Calendar,
  ClipboardList,
  Settings,
  FileText,
  Users,
  EditIcon,
  UserCheck,
  BarChart3,
  FolderOpen,
} from "lucide-react";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Manual from "./pages/Manual";
import Placeholder from "./pages/Placeholder";
import NotFound from "./pages/NotFound";
import TeacherClasses from "./pages/TeacherClasses";
import GradeManagement from "./pages/GradeManagement";

const queryClient = new QueryClient();

const AppContent = () => {
  const { isLoading } = useLoading();
  const { t } = useI18n();

  return (
    <>
      <Loading show={isLoading} />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Secciones Específicas para Profesores */}
          <Route path="/mis-clases" element={<TeacherClasses />} />
          <Route path="/gestion-calificaciones" element={<GradeManagement />} />
          <Route
            path="/gestion-estudiantes"
            element={
              <Placeholder
                title={t.sections.studentManagement}
                description={t.sections.studentManagementDesc}
                icon={<Users className="h-16 w-16 text-blue-500" />}
              />
            }
          />
          <Route
            path="/editar-calificaciones"
            element={
              <Placeholder
                title={t.sections.editGrades}
                description={t.sections.editGradesDesc}
                icon={<EditIcon className="h-16 w-16 text-green-500" />}
              />
            }
          />
          <Route
            path="/calendario-academico"
            element={
              <Placeholder
                title={t.sections.teacherCalendar}
                description={t.sections.teacherCalendarDesc}
                icon={<Calendar className="h-16 w-16 text-purple-500" />}
              />
            }
          />
          <Route
            path="/horario-clases"
            element={
              <Placeholder
                title={t.sections.classSchedule}
                description={t.sections.classScheduleDesc}
                icon={<Clock className="h-16 w-16 text-blue-500" />}
              />
            }
          />
          <Route
            path="/control-asistencia"
            element={
              <Placeholder
                title={t.sections.attendance}
                description={t.sections.attendanceDesc}
                icon={<UserCheck className="h-16 w-16 text-green-500" />}
              />
            }
          />
          <Route
            path="/reportes"
            element={
              <Placeholder
                title={t.sections.reports}
                description={t.sections.reportsDesc}
                icon={<BarChart3 className="h-16 w-16 text-orange-500" />}
              />
            }
          />
          <Route
            path="/contenido-curso"
            element={
              <Placeholder
                title={t.sections.courseContent}
                description={t.sections.courseContentDesc}
                icon={<FolderOpen className="h-16 w-16 text-teal-500" />}
              />
            }
          />
          <Route
            path="/evaluaciones"
            element={
              <Placeholder
                title={t.sections.evaluations}
                description={t.sections.evaluationsDesc}
                icon={<ClipboardList className="h-16 w-16 text-red-500" />}
              />
            }
          />
          <Route
            path="/expedientes"
            element={
              <Placeholder
                title={t.sections.academicRecords}
                description={t.sections.academicRecordsDesc}
                icon={<FileText className="h-16 w-16 text-indigo-500" />}
              />
            }
          />
          <Route path="/manual" element={<Manual />} />
          <Route
            path="/soporte"
            element={
              <Placeholder
                title={t.sections.technicalSupport}
                description={t.sections.technicalSupportDesc}
                icon={<Settings className="h-16 w-16 text-gray-600" />}
              />
            }
          />
          <Route
            path="/forgot-password"
            element={
              <Placeholder
                title={t.auth.recoverPassword}
                description={t.auth.enterCredentials}
                icon={<Settings className="h-16 w-16 text-red-600" />}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <UserProvider>
        <LoadingProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppContent />
          </TooltipProvider>
        </LoadingProvider>
      </UserProvider>
    </I18nProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
