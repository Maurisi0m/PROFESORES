import { createContext, useContext, useState, ReactNode } from "react";

type Language = "es" | "en";

interface Translations {
  common: {
    welcome: string;
    backToDashboard: string;
    loading: string;
    search: string;
    settings: string;
    logout: string;
    save: string;
    cancel: string;
    close: string;
    edit: string;
    delete: string;
    add: string;
    view: string;
  };
  auth: {
    login: string;
    password: string;
    rememberMe: string;
    forgotPassword: string;
    enterSystem: string;
    recoverPassword: string;
    contactSupport: string;
    loginProblems: string;
    employeeId: string;
    enterCredentials: string;
  };
  dashboard: {
    welcome: string;
    academicSummary: string;
    teacherInfo: string;
    employeeId: string;
    department: string;
    semester: string;
    subjects: string;
    quickActions: string;
    totalStudents: string;
    activeClasses: string;
    pendingGrades: string;
  };
  sections: {
    // Secciones específicas para profesores
    myClasses: string;
    myClassesDesc: string;
    studentManagement: string;
    studentManagementDesc: string;
    gradeManagement: string;
    gradeManagementDesc: string;
    editGrades: string;
    editGradesDesc: string;
    teacherCalendar: string;
    teacherCalendarDesc: string;
    classSchedule: string;
    classScheduleDesc: string;
    attendance: string;
    attendanceDesc: string;
    reports: string;
    reportsDesc: string;
    courseContent: string;
    courseContentDesc: string;
    evaluations: string;
    evaluationsDesc: string;
    technicalSupport: string;
    technicalSupportDesc: string;
    academicRecords: string;
    academicRecordsDesc: string;
  };
  manual: {
    title: string;
    subtitle: string;
    contents: string;
    gettingStarted: string;
    accessInstructions: string;
    frequentlyAsked: string;
    importantNotes: string;
    sessionTime: string;
    recoverPassword: string;
    systemAccess: string;
    troubleshooting: string;
    // Contenido específico para manual de profesores
    teacherIntro: string;
    systemIntro: string;
    accessInfo: string;
    accountNote: string;
    systemFeatures: string;
    chromeRecommendation: string;
    faq1Question: string;
    faq1Answer: string;
    faq2Question: string;
    faq2Answer: string;
    faq3Question: string;
    faq3Answer: string;
    useInstitutionalEmail: string;
    institutionalEmailLabel: string;
    important: string;
    underConstruction: string;
    // Contenido detallado para profesores
    teacherSystemIntro: string;
    classManagementInfo: string;
    gradeManagementInfo: string;
    attendanceInfo: string;
    reportsInfo: string;
  };
  settings: {
    title: string;
    appearance: string;
    darkMode: string;
    language: string;
    spanish: string;
    english: string;
    support: string;
    contactSupport: string;
    profile: string;
    preferences: string;
  };
  placeholder: {
    underConstruction: string;
    continueMessage: string;
  };
}

const translations: Record<Language, Translations> = {
  es: {
    common: {
      welcome: "Bienvenido",
      backToDashboard: "Regresar al Panel",
      loading: "Cargando",
      search: "Buscar",
      settings: "Configuración",
      logout: "Cerrar Sesión",
      save: "Guardar",
      cancel: "Cancelar",
      close: "Cerrar",
      edit: "Editar",
      delete: "Eliminar",
      add: "Agregar",
      view: "Ver",
    },
    auth: {
      login: "Iniciar Sesión",
      password: "Contraseña",
      rememberMe: "Recordarme",
      forgotPassword: "¿Olvidaste tu contraseña?",
      enterSystem: "Ingresar al Sistema",
      recoverPassword: "Recuperar Contraseña",
      contactSupport: "Contactar Soporte",
      loginProblems: "¿Problemas para iniciar sesión?",
      employeeId: "Número de Empleado",
      enterCredentials:
        "Ingresa tus credenciales institucionales para acceder al sistema",
    },
    dashboard: {
      welcome: "Bienvenido, Profesor",
      academicSummary:
        "Aquí tienes un resumen de tu información académica actual",
      teacherInfo: "Información del Profesor",
      employeeId: "Número de Empleado",
      department: "Departamento",
      semester: "Semestre Actual",
      subjects: "Materias Asignadas",
      quickActions: "Acciones Rápidas",
      totalStudents: "Total de Estudiantes",
      activeClasses: "Clases Activas",
      pendingGrades: "Calificaciones Pendientes",
    },
    sections: {
      myClasses: "Mis Clases",
      myClassesDesc: "Gestiona y visualiza todas tus clases asignadas",
      studentManagement: "Gestión de Estudiantes",
      studentManagementDesc:
        "Administra la información y progreso de tus estudiantes",
      gradeManagement: "Gestión de Calificaciones",
      gradeManagementDesc:
        "Consulta y administra las calificaciones de tus estudiantes",
      editGrades: "Editar Calificaciones",
      editGradesDesc:
        "Modifica y actualiza las calificaciones de los estudiantes",
      teacherCalendar: "Calendario Académico",
      teacherCalendarDesc: "Consulta fechas importantes y eventos académicos",
      classSchedule: "Horario de Clases",
      classScheduleDesc: "Visualiza tu horario de clases semanal",
      attendance: "Control de Asistencia",
      attendanceDesc: "Registra y consulta la asistencia de tus estudiantes",
      reports: "Reportes Académicos",
      reportsDesc: "Genera reportes de rendimiento y estadísticas",
      courseContent: "Contenido del Curso",
      courseContentDesc: "Gestiona el material y contenido de tus materias",
      evaluations: "Evaluaciones",
      evaluationsDesc: "Crea y administra exámenes y evaluaciones",
      technicalSupport: "Soporte Técnico",
      technicalSupportDesc: "Obtén ayuda y soporte técnico del sistema",
      academicRecords: "Expedientes Académicos",
      academicRecordsDesc: "Consulta expedientes y historiales académicos",
    },
    manual: {
      title: "Manual del Usuario - Profesores",
      subtitle:
        "Guía completa del Sistema Integral de Gestión Estudiantil y Académica para Profesores",
      contents: "Contenido",
      gettingStarted: "Primeros Pasos",
      accessInstructions: "Instrucciones de Acceso",
      frequentlyAsked: "Preguntas Frecuentes",
      importantNotes: "Notas Importantes",
      sessionTime: "El tiempo de sesión es de 20 minutos de inactividad.",
      recoverPassword: "Recuperar Contraseña",
      systemAccess: "Acceso al Sistema",
      troubleshooting: "Solución de Problemas",
      important: "Importante",
      underConstruction:
        "Esta sección está en construcción. Continúa desarrollando el contenido específico para esta página.",
      // Contenido específico para profesores
      teacherIntro:
        "Para los profesores de Universidad La Salle Pachuca, el sistema SIGEA proporciona herramientas completas para la gestión académica y administrativa.",
      systemIntro:
        "Los profesores pueden ingresar al sistema mediante el siguiente enlace:",
      accessInfo:
        "Para acceder al sistema, los profesores deben usar su número de empleado y contraseña institucional proporcionados por el departamento de Recursos Humanos.",
      accountNote:
        "La cuenta será la misma que utilizas para acceder a Outlook (correo institucional), Moodle (plataforma virtual) y otros sistemas institucionales.",
      systemFeatures:
        "Dentro del SIGEA los profesores pueden gestionar sus clases, calificar estudiantes, generar reportes, consultar horarios, administrar asistencias y mucho más.",
      chromeRecommendation:
        "Usar Google Chrome como navegador. De preferencia utilizar una computadora o laptop para visualizar el sistema correctamente.",
      faq1Question: "¿Cómo puedo recuperar mi contraseña?",
      faq1Answer:
        'Para recuperar tu contraseña debes ingresar tu correo institucional y dar clic en "recuperar contraseña", deberá llegar un correo al correo institucional con la nueva contraseña.',
      faq2Question:
        "¿Qué hago si no puedo visualizar las secciones del sistema?",
      faq2Answer:
        "Verifica que estás ingresando con tu número de empleado correcto. Si el problema persiste, contacta al departamento de IT.",
      faq3Question: "¿Qué hago si no puedo iniciar sesión?",
      faq3Answer:
        "Como primer paso verifica que el número de empleado y contraseña estén correctamente escritos, recarga la pantalla ya que en muchos casos la conexión está lenta e intenta iniciar sesión unos minutos después.",
      useInstitutionalEmail:
        "Por favor usa tu número de empleado y contraseña institucional",
      institutionalEmailLabel: "Número de empleado:",
      teacherSystemIntro:
        "El sistema SIGEA para profesores está diseñado para facilitar la gestión académica diaria.",
      classManagementInfo:
        "Gestiona tus clases, horarios y contenido académico de manera eficiente.",
      gradeManagementInfo:
        "Registra, modifica y consulta las calificaciones de todos tus estudiantes.",
      attendanceInfo:
        "Lleva un control detallado de la asistencia de tus estudiantes.",
      reportsInfo:
        "Genera reportes académicos y estadísticas de rendimiento estudiantil.",
    },
    settings: {
      title: "Configuración",
      appearance: "Apariencia",
      darkMode: "Modo Oscuro",
      language: "Idioma",
      spanish: "Español",
      english: "English",
      support: "Soporte",
      contactSupport: "Contactar Soporte",
      profile: "Perfil",
      preferences: "Preferencias",
    },
    placeholder: {
      underConstruction: "Esta sección está en construcción.",
      continueMessage:
        "Continúa desarrollando el contenido específico para esta página.",
    },
  },
  en: {
    common: {
      welcome: "Welcome",
      backToDashboard: "Back to Dashboard",
      loading: "Loading",
      search: "Search",
      settings: "Settings",
      logout: "Logout",
      save: "Save",
      cancel: "Cancel",
      close: "Close",
      edit: "Edit",
      delete: "Delete",
      add: "Add",
      view: "View",
    },
    auth: {
      login: "Login",
      password: "Password",
      rememberMe: "Remember Me",
      forgotPassword: "Forgot your password?",
      enterSystem: "Enter System",
      recoverPassword: "Recover Password",
      contactSupport: "Contact Support",
      loginProblems: "Login problems?",
      employeeId: "Employee ID",
      enterCredentials:
        "Enter your institutional credentials to access the system",
    },
    dashboard: {
      welcome: "Welcome, Professor",
      academicSummary: "Here's a summary of your current academic information",
      teacherInfo: "Teacher Information",
      employeeId: "Employee ID",
      department: "Department",
      semester: "Current Semester",
      subjects: "Assigned Subjects",
      quickActions: "Quick Actions",
      totalStudents: "Total Students",
      activeClasses: "Active Classes",
      pendingGrades: "Pending Grades",
    },
    sections: {
      myClasses: "My Classes",
      myClassesDesc: "Manage and view all your assigned classes",
      studentManagement: "Student Management",
      studentManagementDesc: "Administer student information and progress",
      gradeManagement: "Grade Management",
      gradeManagementDesc: "View and manage your students' grades",
      editGrades: "Edit Grades",
      editGradesDesc: "Modify and update student grades",
      teacherCalendar: "Academic Calendar",
      teacherCalendarDesc: "View important dates and academic events",
      classSchedule: "Class Schedule",
      classScheduleDesc: "View your weekly class schedule",
      attendance: "Attendance Control",
      attendanceDesc: "Record and check your students' attendance",
      reports: "Academic Reports",
      reportsDesc: "Generate performance reports and statistics",
      courseContent: "Course Content",
      courseContentDesc: "Manage material and content for your subjects",
      evaluations: "Evaluations",
      evaluationsDesc: "Create and manage exams and evaluations",
      technicalSupport: "Technical Support",
      technicalSupportDesc: "Get help and technical support for the system",
      academicRecords: "Academic Records",
      academicRecordsDesc: "View academic records and histories",
    },
    manual: {
      title: "User Manual - Teachers",
      subtitle:
        "Complete Guide to the Integrated Student and Academic Management System for Teachers",
      contents: "Contents",
      gettingStarted: "Getting Started",
      accessInstructions: "Access Instructions",
      frequentlyAsked: "Frequently Asked Questions",
      importantNotes: "Important Notes",
      sessionTime: "Session time is 20 minutes of inactivity.",
      recoverPassword: "Recover Password",
      systemAccess: "System Access",
      troubleshooting: "Troubleshooting",
      important: "Important",
      underConstruction:
        "This section is under construction. Continue developing the specific content for this page.",
      // Teacher-specific content
      teacherIntro:
        "For Universidad La Salle Pachuca teachers, the SIGEA system provides comprehensive tools for academic and administrative management.",
      systemIntro: "Teachers can access the system through the following link:",
      accessInfo:
        "To access the system, teachers must use their employee ID and institutional password provided by the Human Resources department.",
      accountNote:
        "The account will be the same one you use to access Outlook (institutional email), Moodle (virtual platform) and other institutional systems.",
      systemFeatures:
        "Within SIGEA, teachers can manage their classes, grade students, generate reports, check schedules, manage attendance and much more.",
      chromeRecommendation:
        "Use Google Chrome as your browser. Preferably use a computer or laptop to view the system correctly.",
      faq1Question: "How can I recover my password?",
      faq1Answer:
        'To recover your password you must enter your institutional email and click "recover password", an email should arrive at your institutional email with the new password.',
      faq2Question: "What do I do if I cannot see the system sections?",
      faq2Answer:
        "Verify that you are entering with your correct employee ID. If the problem persists, contact the IT department.",
      faq3Question: "What do I do if I can't log in?",
      faq3Answer:
        "As a first step, verify that the employee ID and password are correctly written, reload the screen as the connection is often slow and try to log in a few minutes later.",
      useInstitutionalEmail:
        "Please use your employee ID and institutional password",
      institutionalEmailLabel: "Employee ID:",
      teacherSystemIntro:
        "The SIGEA system for teachers is designed to facilitate daily academic management.",
      classManagementInfo:
        "Manage your classes, schedules and academic content efficiently.",
      gradeManagementInfo:
        "Record, modify and check grades for all your students.",
      attendanceInfo: "Keep detailed control of your students' attendance.",
      reportsInfo:
        "Generate academic reports and student performance statistics.",
    },
    settings: {
      title: "Settings",
      appearance: "Appearance",
      darkMode: "Dark Mode",
      language: "Language",
      spanish: "Español",
      english: "English",
      support: "Support",
      contactSupport: "Contact Support",
      profile: "Profile",
      preferences: "Preferences",
    },
    placeholder: {
      underConstruction: "This section is under construction.",
      continueMessage:
        "Continue developing the specific content for this page.",
    },
  },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    // Verificar si el idioma está almacenado en localStorage
    const stored = localStorage.getItem("sigea-teacher-language");
    return (stored as Language) || "es";
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("sigea-teacher-language", lang);
  };

  const t = translations[language];

  return (
    <I18nContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (context === undefined) {
    throw new Error("useI18n debe ser usado dentro de un I18nProvider");
  }
  return context;
}
