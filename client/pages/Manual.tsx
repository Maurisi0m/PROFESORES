import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { useI18n } from "@/hooks/use-i18n";
import {
  BookOpen,
  ArrowLeft,
  AlertTriangle,
  ExternalLink,
  Clock,
  Users,
  GraduationCap,
  BarChart3,
  FileText,
  Shield,
} from "lucide-react";

export default function Manual() {
  const navigate = useNavigate();
  const { t } = useI18n();

  return (
    <div
      className="min-h-screen relative"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
          url('https://cdn.builder.io/api/v1/image/assets%2Fb36e4af7e41f44e28ca835fddd3c49bf%2Fc1e9f4b7f5a94e7db1f8c4d6e7c2b9a1?format=webp&width=1920')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center space-x-4 mb-6">
            <Button
              variant="ghost"
              onClick={() => navigate("/dashboard")}
              className="text-white hover:text-professor-gold hover:bg-white/10"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              {t.common.backToDashboard}
            </Button>
          </div>
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader className="text-center">
              <CardTitle className="text-3xl font-bold text-professor-navy dark:text-white flex items-center justify-center">
                <BookOpen className="h-8 w-8 mr-3 text-professor-gold" />
                {t.manual.title}
              </CardTitle>
              <p className="text-professor-gray dark:text-gray-300 mt-2">
                {t.manual.subtitle}
              </p>
            </CardHeader>
          </Card>
        </motion.div>

        {/* Tabla de Contenidos */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white">
                {t.manual.contents}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#getting-started"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <Users className="h-4 w-4 mr-2" />
                    1. {t.manual.gettingStarted}
                  </a>
                </li>
                <li>
                  <a
                    href="#system-access"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <Shield className="h-4 w-4 mr-2" />
                    2. {t.manual.systemAccess}
                  </a>
                </li>
                <li>
                  <a
                    href="#class-management"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <GraduationCap className="h-4 w-4 mr-2" />
                    3. Gestión de Clases
                  </a>
                </li>
                <li>
                  <a
                    href="#grade-management"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <BarChart3 className="h-4 w-4 mr-2" />
                    4. Gestión de Calificaciones
                  </a>
                </li>
                <li>
                  <a
                    href="#important-links"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    5. Enlaces y Documentos Importantes
                  </a>
                </li>
                <li>
                  <a
                    href="#reports"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    6. Reportes Académicos
                  </a>
                </li>
                <li>
                  <a
                    href="#faq"
                    className="text-professor-accent hover:text-professor-gold transition-colors font-medium flex items-center"
                  >
                    <BookOpen className="h-4 w-4 mr-2" />
                    7. {t.manual.frequentlyAsked}
                  </a>
                </li>
              </ul>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Primeros Pasos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="getting-started"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <Users className="h-6 w-6 mr-2 text-professor-gold" />
                {t.manual.gettingStarted}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-professor-gray dark:text-gray-300 leading-relaxed">
                Para los profesores de Universidad La Salle Pachuca, el sistema
                SIGEA proporciona herramientas completas para la gestión
                académica y administrativa. Este manual te guiará a través de
                todas las funcionalidades disponibles.
              </p>

              <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <h5 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                  Acceso Rápido al Sistema:
                </h5>
                <a
                  href="https://sigea.lasallep.edu.mx/profesor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Portal SIGEA Profesores
                </a>
              </div>

              <div className="bg-professor-gold/10 dark:bg-professor-gold/20 p-4 rounded-lg border border-professor-gold/30">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-professor-gold mt-0.5" />
                  <div>
                    <p className="text-professor-gold font-medium">
                      Recomendaciones Importantes:
                    </p>
                    <ul className="text-professor-gray dark:text-gray-300 text-sm mt-1 space-y-1">
                      <li>• Usar Google Chrome como navegador</li>
                      <li>
                        • Utilizar computadora o laptop para mejor visualización
                      </li>
                      <li>
                        • El tiempo de sesión es de 30 minutos de inactividad
                      </li>
                      <li>• Mantener credenciales seguras</li>
                    </ul>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Acceso al Sistema */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="system-access"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <Shield className="h-6 w-6 mr-2 text-professor-gold" />
                {t.manual.systemAccess}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-professor-gray dark:text-gray-300 leading-relaxed">
                {t.manual.systemIntro}
              </p>

              <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                <a
                  href="https://sigea.lasallep.edu.mx/profesor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-medium"
                >
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Portal SIGEA para Profesores
                </a>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-professor-navy dark:text-white">
                  Información de Acceso:
                </h4>
                <ul className="space-y-2 text-professor-gray dark:text-gray-300">
                  <li className="flex items-start space-x-2">
                    <span className="text-professor-gold">•</span>
                    <span>{t.manual.accessInfo}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-professor-gold">•</span>
                    <span>{t.manual.accountNote}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-professor-gold">•</span>
                    <span>{t.manual.systemFeatures}</span>
                  </li>
                </ul>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-950 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-start space-x-3">
                  <Clock className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                  <div>
                    <p className="text-yellow-800 dark:text-yellow-300 font-medium">
                      Información de Sesión
                    </p>
                    <p className="text-yellow-700 dark:text-yellow-400 text-sm mt-1">
                      El tiempo de sesión es de 30 minutos de inactividad.
                      Asegúrate de guardar tu trabajo frecuentemente.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <h5 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                  Datos de Acceso para Profesores:
                </h5>
                <div className="space-y-2 text-sm text-green-700 dark:text-green-400">
                  <p>
                    <strong>Usuario:</strong> Número de empleado institucional
                  </p>
                  <p>
                    <strong>Contraseña:</strong> Proporcionada por Recursos
                    Humanos
                  </p>
                  <p>
                    <strong>Nota:</strong> La misma cuenta para Outlook, Moodle
                    y SIGEA
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Gestión de Clases */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="class-management"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <GraduationCap className="h-6 w-6 mr-2 text-professor-gold" />
                Gestión de Clases
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-professor-gray dark:text-gray-300 leading-relaxed">
                {t.manual.classManagementInfo}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-professor-navy/10 dark:bg-professor-navy/20 p-4 rounded-lg">
                  <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                    Funciones Principales:
                  </h5>
                  <ul className="space-y-1 text-sm text-professor-gray dark:text-gray-300">
                    <li>• Visualizar horarios de clase</li>
                    <li>• Gestionar contenido del curso</li>
                    <li>• Administrar listas de estudiantes</li>
                    <li>• Programar evaluaciones</li>
                  </ul>
                </div>
                <div className="bg-professor-accent/10 dark:bg-professor-accent/20 p-4 rounded-lg">
                  <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                    Control de Asistencia:
                  </h5>
                  <ul className="space-y-1 text-sm text-professor-gray dark:text-gray-300">
                    <li>• Registrar asistencia diaria</li>
                    <li>• Generar reportes de asistencia</li>
                    <li>• Consultar historial de faltas</li>
                    <li>• Notificar ausencias prolongadas</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Gestión de Calificaciones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="grade-management"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <BarChart3 className="h-6 w-6 mr-2 text-professor-gold" />
                Gestión de Calificaciones
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-professor-gray dark:text-gray-300 leading-relaxed">
                {t.manual.gradeManagementInfo}
              </p>

              <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                <h5 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                  Sistema de Calificaciones:
                </h5>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="font-medium text-green-700 dark:text-green-400">
                      Excelente:
                    </span>
                    <span className="text-green-600 dark:text-green-300">
                      {" "}
                      90-100
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-blue-700 dark:text-blue-400">
                      Bueno:
                    </span>
                    <span className="text-blue-600 dark:text-blue-300">
                      {" "}
                      80-89
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-yellow-700 dark:text-yellow-400">
                      Regular:
                    </span>
                    <span className="text-yellow-600 dark:text-yellow-300">
                      {" "}
                      70-79
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-red-700 dark:text-red-400">
                      Insuficiente:
                    </span>
                    <span className="text-red-600 dark:text-red-300">
                      {" "}
                      0-69
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Documentos y Enlaces Importantes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="important-links"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <ExternalLink className="h-6 w-6 mr-2 text-professor-gold" />
                Enlaces y Documentos Importantes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h6 className="font-semibold text-blue-800 dark:text-blue-300 mb-3">
                    Accesos Directos al Sistema
                  </h6>
                  <div className="space-y-2">
                    <a
                      href="https://sigea.lasallep.edu.mx/profesor"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm"
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Portal SIGEA Profesores
                    </a>
                    <a
                      href="https://www.lasallep.edu.mx/ulsap/AlumnoDocente/Calendario.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 text-sm"
                    >
                      <Calendar className="h-4 w-4 mr-2" />
                      Calendario Académico Oficial
                    </a>
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <h6 className="font-semibold text-green-800 dark:text-green-300 mb-3">
                    Plataformas Relacionadas
                  </h6>
                  <div className="space-y-2 text-sm text-green-700 dark:text-green-400">
                    <p>• Outlook (Correo institucional)</p>
                    <p>• Moodle (Plataforma virtual)</p>
                    <p>• Teams (Videoconferencias)</p>
                    <p>• Portal web universitario</p>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 dark:bg-yellow-950 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 dark:text-yellow-400 mt-0.5" />
                  <div>
                    <p className="text-yellow-800 dark:text-yellow-300 font-medium mb-2">
                      Importante: Credenciales Unificadas
                    </p>
                    <p className="text-yellow-700 dark:text-yellow-400 text-sm">
                      Utiliza las mismas credenciales (número de empleado y
                      contraseña) para acceder a todos los sistemas: SIGEA,
                      Outlook, Moodle y Teams. Si tienes problemas con alguna
                      plataforma, es probable que sea la misma solución para
                      todas.
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: Reportes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="reports"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white flex items-center">
                <FileText className="h-6 w-6 mr-2 text-professor-gold" />
                Reportes Académicos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-professor-gray dark:text-gray-300 leading-relaxed">
                {t.manual.reportsInfo}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-50 dark:bg-blue-950 p-4 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h6 className="font-semibold text-blue-800 dark:text-blue-300 mb-2">
                    Reportes de Calificaciones
                  </h6>
                  <ul className="text-sm text-blue-700 dark:text-blue-400 space-y-1">
                    <li>• Promedios por parcial</li>
                    <li>• Distribución de notas</li>
                    <li>• Estudiantes en riesgo</li>
                  </ul>
                </div>
                <div className="bg-green-50 dark:bg-green-950 p-4 rounded-lg border border-green-200 dark:border-green-800">
                  <h6 className="font-semibold text-green-800 dark:text-green-300 mb-2">
                    Reportes de Asistencia
                  </h6>
                  <ul className="text-sm text-green-700 dark:text-green-400 space-y-1">
                    <li>• Asistencia por estudiante</li>
                    <li>• Tendencias de ausentismo</li>
                    <li>• Alertas de inasistencia</li>
                  </ul>
                </div>
                <div className="bg-purple-50 dark:bg-purple-950 p-4 rounded-lg border border-purple-200 dark:border-purple-800">
                  <h6 className="font-semibold text-purple-800 dark:text-purple-300 mb-2">
                    Estadísticas del Curso
                  </h6>
                  <ul className="text-sm text-purple-700 dark:text-purple-400 space-y-1">
                    <li>• Rendimiento general</li>
                    <li>• Comparativa entre grupos</li>
                    <li>• Análisis de desempeño</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Sección: FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
          id="faq"
        >
          <Card className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-xl border border-professor-navy/20">
            <CardHeader>
              <CardTitle className="text-xl text-professor-navy dark:text-white">
                {t.manual.frequentlyAsked}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-l-4 border-professor-gold pl-4">
                <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                  1. ¿Qué hago si olvidé mi contraseña?
                </h5>
                <p className="text-professor-gray dark:text-gray-300">
                  Para recuperar tu contraseña, deberás ingresar tu correo
                  institucional y dar clic en "recuperar contraseña". Deberá
                  llegar un correo al correo institucional con la nueva
                  contraseña.
                </p>
              </div>

              <div className="border-l-4 border-professor-accent pl-4">
                <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                  2. ¿Qué hago si no puedo visualizar las secciones del sistema?
                </h5>
                <p className="text-professor-gray dark:text-gray-300">
                  Verifica que estés entrando en la página correspondiente para
                  profesores. Si ya eres profesor,{" "}
                  <strong>NO ingresar con CURP</strong> ya que no permitirá ver
                  las secciones correspondientes. Usa tu número de empleado.
                </p>
              </div>

              <div className="border-l-4 border-professor-navy pl-4">
                <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                  3. ¿Qué pasa si no puedo entrar al sistema?
                </h5>
                <p className="text-professor-gray dark:text-gray-300">
                  Como primer paso, verifica que esté correctamente escrito el
                  correo institucional y la contraseña. Vuelve a cargar la
                  pantalla ya que en muchos casos el internet está lento e
                  intenta iniciar sesión unos minutos después.
                </p>
              </div>

              <div className="border-l-4 border-blue-500 pl-4">
                <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                  4. ¿Cómo accedo al calendario académico?
                </h5>
                <p className="text-professor-gray dark:text-gray-300">
                  Puedes acceder al calendario oficial a través del enlace en el
                  dashboard o directamente en:
                  <a
                    href="https://www.lasallep.edu.mx/ulsap/AlumnoDocente/Calendario.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-professor-accent font-medium hover:underline"
                  >
                    Calendario Académico Oficial
                  </a>
                </p>
              </div>

              <div className="border-l-4 border-red-500 pl-4">
                <h5 className="font-semibold text-professor-navy dark:text-white mb-2">
                  5. ¿Cómo contacto al soporte técnico?
                </h5>
                <p className="text-professor-gray dark:text-gray-300">
                  Para problemas técnicos del sistema, puedes contactar al
                  departamento de IT a través del correo:
                  <span className="text-professor-accent font-medium">
                    {" "}
                    it.support@lasallep.edu.mx
                  </span>{" "}
                  o extensión{" "}
                  <span className="text-professor-accent font-medium">
                    2345
                  </span>
                  .
                </p>
              </div>

              <div className="bg-professor-navy/10 dark:bg-professor-navy/20 p-4 rounded-lg mt-6">
                <h6 className="font-semibold text-professor-navy dark:text-white mb-2">
                  Recursos Adicionales:
                </h6>
                <ul className="space-y-2 text-sm text-professor-gray dark:text-gray-300">
                  <li>
                    •{" "}
                    <a
                      href="https://sigea.lasallep.edu.mx/profesor"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-professor-accent hover:underline"
                    >
                      Portal SIGEA Profesores
                    </a>
                  </li>
                  <li>
                    •{" "}
                    <a
                      href="https://www.lasallep.edu.mx/ulsap/AlumnoDocente/Calendario.html"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-professor-accent hover:underline"
                    >
                      Calendario Académico
                    </a>
                  </li>
                  <li>• Manual de Moodle (plataforma virtual)</li>
                  <li>• Guía de Outlook institucional</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
