import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import SettingsPanel from "@/components/ui/settings-panel";
import { useState } from "react";
import {
  BookOpen,
  Users,
  GraduationCap,
  EditIcon,
  Calendar,
  Clock,
  ClipboardList,
  BarChart3,
  FileText,
  UserCheck,
  Settings,
  LogOut,
  FolderOpen,
} from "lucide-react";

export default function Dashboard() {
  const navigate = useNavigate();
  const { t } = useI18n();
  const [settingsOpen, setSettingsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("sigea-teacher-language");
    navigate("/");
  };

  // Secciones específicas para profesores
  const quickActions: Array<{
    title: string;
    description: string;
    icon: any;
    color: string;
    link: string;
    external?: boolean;
  }> = [
    {
      title: t.sections.myClasses,
      description: t.sections.myClassesDesc,
      icon: BookOpen,
      color: "bg-professor-navy",
      link: "/mis-clases",
    },
    {
      title: t.sections.studentManagement,
      description: t.sections.studentManagementDesc,
      icon: Users,
      color: "bg-professor-gray",
      link: "/gestion-estudiantes",
    },
    {
      title: t.sections.gradeManagement,
      description: t.sections.gradeManagementDesc,
      icon: GraduationCap,
      color: "bg-professor-accent",
      link: "/gestion-calificaciones",
    },
    {
      title: t.sections.editGrades,
      description: t.sections.editGradesDesc,
      icon: EditIcon,
      color: "bg-emerald-600",
      link: "/editar-calificaciones",
    },
    {
      title: t.sections.teacherCalendar,
      description: t.sections.teacherCalendarDesc,
      icon: Calendar,
      color: "bg-purple-600",
      link: "https://www.lasallep.edu.mx/ulsap/AlumnoDocente/Calendario.html",
      external: true,
    },
    {
      title: t.sections.classSchedule,
      description: t.sections.classScheduleDesc,
      icon: Clock,
      color: "bg-blue-600",
      link: "/horario-clases",
    },
    {
      title: t.sections.attendance,
      description: t.sections.attendanceDesc,
      icon: UserCheck,
      color: "bg-green-600",
      link: "/control-asistencia",
    },
    {
      title: t.sections.reports,
      description: t.sections.reportsDesc,
      icon: BarChart3,
      color: "bg-orange-600",
      link: "/reportes",
    },
    {
      title: t.sections.courseContent,
      description: t.sections.courseContentDesc,
      icon: FolderOpen,
      color: "bg-teal-600",
      link: "/contenido-curso",
    },
    {
      title: t.sections.evaluations,
      description: t.sections.evaluationsDesc,
      icon: ClipboardList,
      color: "bg-red-600",
      link: "/evaluaciones",
    },
    {
      title: t.sections.academicRecords,
      description: t.sections.academicRecordsDesc,
      icon: FileText,
      color: "bg-indigo-600",
      link: "/expedientes",
    },
    {
      title: t.sections.technicalSupport,
      description: t.sections.technicalSupportDesc,
      icon: Settings,
      color: "bg-gray-600",
      link: "/soporte",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.1,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
      },
    },
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)),
          url('https://cdn.builder.io/api/v1/image/assets%2Fb36e4af7e41f44e28ca835fddd3c49bf%2Fc1e9f4b7f5a94e7db1f8c4d6e7c2b9a1?format=webp&width=1920')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="relative z-10">
        {/* Header */}
        <motion.header
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-professor-navy/20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-4">
                <img
                  src="https://cdn.builder.io/api/v1/image/assets%2Fb36e4af7e41f44e28ca835fddd3c49bf%2F3593875d6b494a9cb99b9a85064b1311?format=webp&width=800"
                  alt="Universidad La Salle Pachuca"
                  className="h-8 w-auto"
                />
                <div>
                  <h1 className="text-xl font-bold text-professor-navy dark:text-white">
                    SIGEA Profesores
                  </h1>
                  <p className="text-sm text-professor-gray dark:text-gray-300">
                    Universidad La Salle Pachuca
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSettingsOpen(true)}
                  className="text-professor-navy hover:text-professor-gold hover:bg-professor-gold/10 dark:text-white dark:hover:text-professor-gold"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  {t.common.settings}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="text-professor-navy hover:text-red-600 hover:bg-red-50 dark:text-white dark:hover:text-red-400"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  {t.common.logout}
                </Button>
              </div>
            </div>
          </div>
        </motion.header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
              <CardHeader className="pb-4">
                <CardTitle className="text-2xl font-bold text-professor-navy dark:text-white flex items-center">
                  <GraduationCap className="h-6 w-6 mr-2 text-professor-gold" />
                  {t.dashboard.welcome}
                </CardTitle>
                <p className="text-professor-gray dark:text-gray-300">
                  {t.dashboard.academicSummary}
                </p>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <div className="bg-professor-navy/10 dark:bg-professor-navy/20 p-4 rounded-lg">
                    <h3 className="font-semibold text-professor-navy dark:text-white">
                      {t.dashboard.teacherInfo}
                    </h3>
                    <p className="text-sm text-professor-gray dark:text-gray-300">
                      {t.dashboard.employeeId}: EMP001
                    </p>
                    <p className="text-sm text-professor-gray dark:text-gray-300">
                      {t.dashboard.department}: Ingeniería
                    </p>
                    <p className="text-sm text-professor-gray dark:text-gray-300">
                      {t.dashboard.semester}: 2024-1
                    </p>
                  </div>
                  <div className="bg-professor-accent/10 dark:bg-professor-accent/20 p-4 rounded-lg">
                    <h3 className="font-semibold text-professor-navy dark:text-white">
                      {t.dashboard.activeClasses}
                    </h3>
                    <p className="text-2xl font-bold text-professor-accent dark:text-professor-accent">
                      8
                    </p>
                  </div>
                  <div className="bg-professor-gold/10 dark:bg-professor-gold/20 p-4 rounded-lg">
                    <h3 className="font-semibold text-professor-navy dark:text-white">
                      {t.dashboard.totalStudents}
                    </h3>
                    <p className="text-2xl font-bold text-professor-gold dark:text-professor-gold">
                      156
                    </p>
                  </div>
                  <div className="bg-orange-500/10 dark:bg-orange-500/20 p-4 rounded-lg">
                    <h3 className="font-semibold text-professor-navy dark:text-white">
                      {t.dashboard.pendingGrades}
                    </h3>
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                      23
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              {t.dashboard.quickActions}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {quickActions.map((action, index) => (
                <motion.div key={index} variants={itemVariants}>
                  <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer group">
                    <CardHeader className="pb-4">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`p-3 rounded-lg ${action.color} group-hover:scale-110 transition-transform duration-300`}
                        >
                          <action.icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-lg font-bold text-professor-navy dark:text-white group-hover:text-professor-gold transition-colors duration-300">
                            {action.title}
                          </CardTitle>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-professor-gray dark:text-gray-300 mb-4">
                        {action.description}
                      </p>
                      <Button
                        onClick={() => {
                          if (action.external) {
                            window.open(
                              action.link,
                              "_blank",
                              "noopener,noreferrer",
                            );
                          } else {
                            navigate(action.link);
                          }
                        }}
                        className="w-full bg-professor-navy hover:bg-professor-gold text-white font-semibold transition-all duration-300"
                      >
                        {action.external ? "Abrir Calendario" : "Acceder"}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </main>
      </div>

      <SettingsPanel
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  );
}
