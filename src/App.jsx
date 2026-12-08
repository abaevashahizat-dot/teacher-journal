import React, { useState, useEffect, useMemo } from 'react';
import { 
  BookOpen, Plus, Trash2, CheckCircle2, Clock, 
  Download, Layers, AlertCircle, Filter, 
  LogOut, User, Lock, UserPlus, LogIn, Users,
  GraduationCap, ClipboardList, FileSpreadsheet
} from 'lucide-react';

const DEFAULT_SUBJECTS = [
  {
    id: 'subj-1',
    name: 'Бағдарламалық жасақтаманы жобалау және әзірлеу',
    course: '3 курс',
    group: 'ПО-32',
    hasSubgroups: true,
    totalLectures: 20,
    totalLabs: 30,
  }
];

export default function App() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('tj_users');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('tj_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({ fullName: '', login: '', password: '' });
  const [authError, setAuthError] = useState('');

  useEffect(() => {
    localStorage.setItem('tj_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('tj_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('tj_current_user');
    }
  }, [currentUser]);

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    const cleanLogin = authForm.login.trim().toLowerCase();
    const cleanPassword = authForm.password.trim();

    if (!cleanLogin || !cleanPassword) {
      setAuthError('Заполните логин и пароль');
      return;
    }

    if (authMode === 'register') {
      if (!authForm.fullName.trim()) {
        setAuthError('Укажите ваше ФИО');
        return;
      }
      if (users.some(u => u.login === cleanLogin)) {
        setAuthError('Пользователь с таким логином уже существует');
        return;
      }

      const newUser = {
        id: `user-${Date.now()}`,
        fullName: authForm.fullName.trim(),
        login: cleanLogin,
        password: cleanPassword,
      };

      setUsers([...users, newUser]);
      localStorage.setItem(`tj_subjects_${newUser.id}`, JSON.stringify(DEFAULT_SUBJECTS));
      localStorage.setItem(`tj_logs_${newUser.id}`, JSON.stringify([]));
      localStorage.setItem(`tj_students_${newUser.id}`, JSON.stringify([]));
      localStorage.setItem(`tj_tasks_${newUser.id}`, JSON.stringify([]));
      localStorage.setItem(`tj_grades_${newUser.id}`, JSON.stringify({}));
      
      setCurrentUser(newUser);
      setAuthForm({ fullName: '', login: '', password: '' });
    } else {
      const found = users.find(u => u.login === cleanLogin && u.password === cleanPassword);
      if (!found) {
        setAuthError('Неверный логин или пароль');
        return;
      }
      setCurrentUser(found);
      setAuthForm({ fullName: '', login: '', password: '' });
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 max-w-md w-full p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-md mb-3">
              <BookOpen className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Журнал преподавателя</h1>
            <p className="text-sm text-slate-500 mt-1">
              {authMode === 'login' 
                ? 'Войдите в аккаунт для учета часов, подгрупп и оценок' 
                : 'Создайте учетную запись для сохранения вашего РУП'}
            </p>
          </div>

          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setAuthError(''); }}
              className={`py-2 text-sm font-medium rounded-lg transition ${
                authMode === 'login' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Вход
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('register'); setAuthError(''); }}
              className={`py-2 text-sm font-medium rounded-lg transition ${
                authMode === 'register' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Регистрация
            </button>
          </div>

          {authError && (
            <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            {authMode === 'register' && (
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">ФИО преподавателя</label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="Например: Абаева Ш.Т."
                    value={authForm.fullName}
                    onChange={(e) => setAuthForm({ ...authForm, fullName: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Логин или Email</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Введите логин"
                  value={authForm.login}
                  onChange={(e) => setAuthForm({ ...authForm, login: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Пароль</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={authForm.password}
                  onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl text-sm shadow-sm transition flex items-center justify-center gap-2 mt-2"
            >
              {authMode === 'login' ? (
                <><LogIn className="w-4 h-4" /> Войти в кабинет</>
              ) : (
                <><UserPlus className="w-4 h-4" /> Создать аккаунт</>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <TeacherDashboard user={currentUser} onLogout={() => setCurrentUser(null)} />;
}

function TeacherDashboard({ user, onLogout }) {
  const subjectsKey = `tj_subjects_${user.id}`;
  const logsKey = `tj_logs_${user.id}`;
  const studentsKey = `tj_students_${user.id}`;
  const tasksKey = `tj_tasks_${user.id}`;
  const gradesKey = `tj_grades_${user.id}`;

  // Навигация между разделами
  const [activeTab, setActiveTab] = useState('hours'); // 'hours' | 'grades'

  // Данные РУП и часов
  const [subjects, setSubjects] = useState(() => {
    const saved = localStorage.getItem(subjectsKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [logs, setLogs] = useState(() => {
    const saved = localStorage.getItem(logsKey);
    return saved ? JSON.parse(saved) : [];
  });

  // Данные студентов и оценок
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem(studentsKey);
    return saved ? JSON.parse(saved) : [];
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem(tasksKey);
    return saved ? JSON.parse(saved) : [];
  });

  // Формат grades: { [subjectId]: { [studentId]: { [taskId]: "95" } } }
  const [grades, setGrades] = useState(() => {
    const saved = localStorage.getItem(gradesKey);
    return saved ? JSON.parse(saved) : {};
  });

  // Сохранение в localStorage
  useEffect(() => localStorage.setItem(subjectsKey, JSON.stringify(subjects)), [subjects, subjectsKey]);
  useEffect(() => localStorage.setItem(logsKey, JSON.stringify(logs)), [logs, logsKey]);
  useEffect(() => localStorage.setItem(studentsKey, JSON.stringify(students)), [students, studentsKey]);
  useEffect(() => localStorage.setItem(tasksKey, JSON.stringify(tasks)), [tasks, tasksKey]);
  useEffect(() => localStorage.setItem(gradesKey, JSON.stringify(grades)), [grades, gradesKey]);

  // === СОСТОЯНИЯ ВКЛАДКИ "УЧЕТ ПАР" ===
  const [selectedSubjectId, setSelectedSubjectId] = useState(subjects[0]?.id || '');
  const [lessonType, setLessonType] = useState('lab');
  const [subgroup, setSubgroup] = useState('1');
  const [pairsCount, setPairsCount] = useState(1);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [topic, setTopic] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSubj, setNewSubj] = useState({
    name: '',
    course: '3 курс',
    group: '',
    hasSubgroups: true,
    totalLectures: 16,
    totalLabs: 24
  });

  const [filterSubject, setFilterSubject] = useState('all');

  const activeSubject = useMemo(
    () => subjects.find(s => s.id === selectedSubjectId),
    [subjects, selectedSubjectId]
  );

  useEffect(() => {
    if (!selectedSubjectId && subjects.length > 0) {
      setSelectedSubjectId(subjects[0].id);
    }
  }, [subjects, selectedSubjectId]);

  useEffect(() => {
    if (lessonType === 'lecture' || !activeSubject?.hasSubgroups) {
      setSubgroup('all');
    } else if (subgroup === 'all') {
      setSubgroup('1');
    }
  }, [lessonType, activeSubject]);

  const subjectsWithStats = useMemo(() => {
    return subjects.map(subj => {
      const subjLogs = logs.filter(l => l.subjectId === subj.id);
      const doneLectures = subjLogs
        .filter(l => l.type === 'lecture')
        .reduce((acc, item) => acc + Number(item.pairs), 0);
      const remLectures = subj.totalLectures - doneLectures;

      if (subj.hasSubgroups) {
        const doneLabs1 = subjLogs
          .filter(l => l.type === 'lab' && (l.subgroup === '1' || l.subgroup === 'all'))
          .reduce((acc, item) => acc + Number(item.pairs), 0);
        const doneLabs2 = subjLogs
          .filter(l => l.type === 'lab' && (l.subgroup === '2' || l.subgroup === 'all'))
          .reduce((acc, item) => acc + Number(item.pairs), 0);

        const remLabs1 = subj.totalLabs - doneLabs1;
        const remLabs2 = subj.totalLabs - doneLabs2;

        const totalPlan = Number(subj.totalLectures) + Number(subj.totalLabs) * 2;
        const totalDone = doneLectures + doneLabs1 + doneLabs2;
        const progress = totalPlan > 0 ? Math.min(100, Math.round((totalDone / totalPlan) * 100)) : 0;

        return { ...subj, doneLectures, remLectures, doneLabs1, remLabs1, doneLabs2, remLabs2, totalPlan, totalDone, progress };
      } else {
        const doneLabs = subjLogs
          .filter(l => l.type === 'lab')
          .reduce((acc, item) => acc + Number(item.pairs), 0);
        const remLabs = subj.totalLabs - doneLabs;

        const totalPlan = Number(subj.totalLectures) + Number(subj.totalLabs);
        const totalDone = doneLectures + doneLabs;
        const progress = totalPlan > 0 ? Math.min(100, Math.round((totalDone / totalPlan) * 100)) : 0;

        return { ...subj, doneLectures, remLectures, doneLabs, remLabs, totalPlan, totalDone, progress };
      }
    });
  }, [subjects, logs]);

  const handleAddLog = (e) => {
    e.preventDefault();
    if (!selectedSubjectId) return;
    const finalSubgroup = (lessonType === 'lecture' || !activeSubject?.hasSubgroups) ? 'all' : subgroup;

    const newLog = {
      id: `log-${Date.now()}`,
      subjectId: selectedSubjectId,
      type: lessonType,
      subgroup: finalSubgroup,
      pairs: Number(pairsCount),
      date,
      topic: topic.trim() || (lessonType === 'lab' ? 'Лабораторная / практическая работа' : 'Лекционное занятие')
    };

    setLogs([newLog, ...logs]);
    setTopic('');
  };

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!newSubj.name.trim()) return;

    const created = {
      id: `subj-${Date.now()}`,
      name: newSubj.name.trim(),
      course: newSubj.course.trim(),
      group: newSubj.group.trim() || 'Без группы',
      hasSubgroups: Boolean(newSubj.hasSubgroups),
      totalLectures: Number(newSubj.totalLectures) || 0,
      totalLabs: Number(newSubj.totalLabs) || 0,
    };

    setSubjects([...subjects, created]);
    setSelectedSubjectId(created.id);
    setGradeSubjectId(created.id);
    setNewSubj({ name: '', course: '3 курс', group: '', hasSubgroups: true, totalLectures: 16, totalLabs: 24 });
    setIsModalOpen(false);
  };

  const handleDeleteSubject = (id) => {
    if (!window.confirm('Удалить предмет и все связанные записи из журнала?')) return;
    setSubjects(subjects.filter(s => s.id !== id));
    setLogs(logs.filter(l => l.subjectId !== id));
  };

  // === СОСТОЯНИЯ И ЛОГИКА ВКЛАДКИ "УСПЕВАЕМОСТЬ И СТУДЕНТЫ" ===
  const [gradeSubjectId, setGradeSubjectId] = useState(subjects[0]?.id || '');
  const [gradeSubgroupFilter, setGradeSubgroupFilter] = useState('all'); // 'all' | '1' | '2'
  
  // Модалка массового добавления студентов
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [bulkStudentsText, setBulkStudentsText] = useState('');
  const [newStudentSubgroup, setNewStudentSubgroup] = useState('1');

  // Добавление нового задания (колонки в ведомость)
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskMaxScore, setNewTaskMaxScore] = useState(100);

  useEffect(() => {
    if (!gradeSubjectId && subjects.length > 0) {
      setGradeSubjectId(subjects[0].id);
    }
  }, [subjects, gradeSubjectId]);

  const activeGradeSubject = useMemo(
    () => subjects.find(s => s.id === gradeSubjectId),
    [subjects, gradeSubjectId]
  );

  // Студенты текущей выбранной группы
  const groupStudents = useMemo(() => {
    if (!activeGradeSubject) return [];
    return students
      .filter(st => st.group.toLowerCase() === activeGradeSubject.group.toLowerCase())
      .filter(st => gradeSubgroupFilter === 'all' || st.subgroup === gradeSubgroupFilter)
      .sort((a, b) => a.fullName.localeCompare(b.fullName));
  }, [students, activeGradeSubject, gradeSubgroupFilter]);

  // Задания текущей выбранной дисциплины
  const subjectTasks = useMemo(() => {
    if (!activeGradeSubject) return [];
    return tasks.filter(t => t.subjectId === activeGradeSubject.id);
  }, [tasks, activeGradeSubject]);

  const handleAddBulkStudents = (e) => {
    e.preventDefault();
    if (!activeGradeSubject || !bulkStudentsText.trim()) return;

    const lines = bulkStudentsText
      .split('\n')
      .map(line => line.replace(/^\d+[\.\)\s]+/, '').trim()) // убираем нумерацию "1. Иванов"
      .filter(Boolean);

    const createdStudents = lines.map((name, idx) => ({
      id: `stud-${Date.now()}-${idx}`,
      fullName: name,
      group: activeGradeSubject.group,
      subgroup: activeGradeSubject.hasSubgroups ? newStudentSubgroup : '1'
    }));

    setStudents([...students, ...createdStudents]);
    setBulkStudentsText('');
    setIsStudentModalOpen(false);
  };

  const handleDeleteStudent = (studentId) => {
    if (!window.confirm('Удалить студента из списка группы?')) return;
    setStudents(students.filter(s => s.id !== studentId));
  };

  const handleToggleStudentSubgroup = (studentId) => {
    setStudents(students.map(s => {
      if (s.id !== studentId) return s;
      return { ...s, subgroup: s.subgroup === '1' ? '2' : '1' };
    }));
  };

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!activeGradeSubject || !newTaskTitle.trim()) return;

    const createdTask = {
      id: `task-${Date.now()}`,
      subjectId: activeGradeSubject.id,
      title: newTaskTitle.trim(),
      maxScore: Number(newTaskMaxScore) || 100
    };

    setTasks([...tasks, createdTask]);
    setNewTaskTitle('');
  };

  const handleDeleteTask = (taskId) => {
    if (!window.confirm('Удалить это задание и все оценки по нему?')) return;
    setTasks(tasks.filter(t => t.id !== taskId));
  };

  const handleGradeChange = (studentId, taskId, value) => {
    if (!activeGradeSubject) return;
    const subjId = activeGradeSubject.id;

    setGrades(prev => ({
      ...prev,
      [subjId]: {
        ...(prev[subjId] || {}),
        [studentId]: {
          ...((prev[subjId] && prev[subjId][studentId]) || {}),
          [taskId]: value
        }
      }
    }));
  };

  // Экспорт часов в Excel
  const handleExportHoursCSV = () => {
    let csv = '\uFEFF';
    csv += `Преподаватель: ${user.fullName}\n\n`;
    csv += 'СВОДКА ПО УЧЕБНОМУ ПЛАНУ (В ПАРАХ)\n';
    csv += 'Дисциплина;Курс;Группа;Подгруппы;Лекции (План/Проведено/Остаток);Лаб 1 подгр (План/Проведено/Остаток);Лаб 2 подгр (План/Проведено/Остаток)\n';
    
    subjectsWithStats.forEach(s => {
      const lecStr = `${s.totalLectures} / ${s.doneLectures} / ${s.remLectures}`;
      if (s.hasSubgroups) {
        const lab1Str = `${s.totalLabs} / ${s.doneLabs1} / ${s.remLabs1}`;
        const lab2Str = `${s.totalLabs} / ${s.doneLabs2} / ${s.remLabs2}`;
        csv += `"${s.name}";"${s.course}";"${s.group}";Да;"${lecStr}";"${lab1Str}";"${lab2Str}"\n`;
      } else {
        const labStr = `${s.totalLabs} / ${s.doneLabs} / ${s.remLabs}`;
        csv += `"${s.name}";"${s.course}";"${s.group}";Нет;"${lecStr}";"${labStr}";"—"\n`;
      }
    });

    csv += '\nЖУРНАЛ ПРОВЕДЕННЫХ ЗАНЯТИЙ\n';
    csv += 'Дата;Дисциплина;Группа;Подгруппа;Тип занятия;Кол-во пар;Академ. часов;Тема\n';
    
    logs.forEach(l => {
      const s = subjects.find(item => item.id === l.subjectId);
      const typeLabel = l.type === 'lab' ? 'Лабораторная / Практ.' : 'Лекция';
      const subLabel = l.subgroup === '1' ? '1 подгруппа' : l.subgroup === '2' ? '2 подгруппа' : 'Вся группа';
      csv += `${l.date};"${s?.name || 'Удален'}";"${s?.group || ''}";"${subLabel}";${typeLabel};${l.pairs};${l.pairs * 2};"${l.topic.replace(/"/g, '""')}"\n`;
    });

    downloadCSV(csv, `Учет_часов_${user.fullName}_${new Date().toISOString().split('T')[0]}.csv`);
  };

  // Экспорт ведомости оценок в Excel
  const handleExportGradesCSV = () => {
    if (!activeGradeSubject) return;
    let csv = '\uFEFF';
    csv += `Ведомость успеваемости: ${activeGradeSubject.name} (${activeGradeSubject.group})\n`;
    csv += `Преподаватель: ${user.fullName}\n\n`;

    const headers = ['№', 'ФИО студента', 'Подгруппа', ...subjectTasks.map(t => t.title), 'Средний балл'];
    csv += headers.map(h => `"${h}"`).join(';') + '\n';

    const subjGrades = grades[activeGradeSubject.id] || {};

    groupStudents.forEach((st, index) => {
      const stGrades = subjGrades[st.id] || {};
      const numericScores = [];
      const rowScores = subjectTasks.map(t => {
        const val = stGrades[t.id];
        if (val !== undefined && val !== '' && !isNaN(Number(val))) {
          numericScores.push(Number(val));
        }
        return val || '';
      });

      const avg = numericScores.length > 0 
        ? (numericScores.reduce((a, b) => a + b, 0) / numericScores.length).toFixed(1).replace('.', ',')
        : '';

      const row = [
        index + 1,
        `"${st.fullName}"`,
        activeGradeSubject.hasSubgroups ? `${st.subgroup} подгр.` : 'Общая',
        ...rowScores,
        avg
      ];
      csv += row.join(';') + '\n';
    });

    downloadCSV(csv, `Ведомость_${activeGradeSubject.group}_${new Date().toISOString().split('T')[0]}.csv`);
  };

  const downloadCSV = (content, filename) => {
    const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  const filteredLogs = filterSubject === 'all' 
    ? logs 
    : logs.filter(l => l.subjectId === filterSubject);

  return (
    <div className="min-h-screen text-slate-800 pb-12">
      {/* Шапка */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-sm">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Журнал преподавателя</h1>
              <p className="text-xs text-slate-500">Преподаватель: <span className="font-semibold text-slate-700">{user.fullName}</span></p>
            </div>
          </div>

          {/* Переключатель разделов */}
          <nav className="flex bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => setActiveTab('hours')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'hours' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Clock className="w-4 h-4" />
              Учет часов и пар
            </button>
            <button
              onClick={() => setActiveTab('grades')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                activeTab === 'grades' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Студенты и оценки
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-1.5 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-3 py-2 rounded-lg text-sm font-medium transition"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Предмет</span>
            </button>
            <button
              onClick={activeTab === 'hours' ? handleExportHoursCSV : handleExportGradesCSV}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-sm transition"
              title="Выгрузить текущий раздел в Excel"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Excel</span>
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 px-3 py-2 rounded-lg text-sm font-medium transition"
              title="Выйти"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* =====================================================================
          ВКЛАДКА 1: УЧЕТ ПАР И ОСТАТКОВ ЧАСОВ
      ====================================================================== */}
      {activeTab === 'hours' && (
        <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              Отметить проведенное занятие
            </h2>

            {subjects.length === 0 ? (
              <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-600 mb-3">Сначала добавьте хотя бы одну дисциплину из вашего РУП</p>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  + Добавить дисциплину
                </button>
              </div>
            ) : (
              <form onSubmit={handleAddLog} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-4">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Предмет и группа</label>
                  <select
                    value={selectedSubjectId}
                    onChange={(e) => setSelectedSubjectId(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.name} ({s.group} · {s.course})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Тип занятия</label>
                  <select
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  >
                    <option value="lab">Лаб. / Практическая</option>
                    <option value="lecture">Лекция</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Подгруппа</label>
                  {lessonType === 'lab' && activeSubject?.hasSubgroups ? (
                    <select
                      value={subgroup}
                      onChange={(e) => setSubgroup(e.target.value)}
                      className="w-full rounded-lg border border-indigo-300 bg-indigo-50/40 px-3 py-2.5 text-sm font-medium text-indigo-900 focus:ring-2 focus:ring-indigo-500 outline-none"
                    >
                      <option value="1">1-я подгруппа</option>
                      <option value="2">2-я подгруппа</option>
                      <option value="all">Обе подгруппы</option>
                    </select>
                  ) : (
                    <div className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-500">
                      Вся группа
                    </div>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Кол-во пар ({pairsCount * 2} ч.)
                  </label>
                  <input
                    type="number"
                    min="0.5"
                    max="8"
                    step="0.5"
                    value={pairsCount}
                    onChange={(e) => setPairsCount(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Дата</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-10">
                  <input
                    type="text"
                    placeholder="Тема или № лабораторной (например: Лаб. №2 — Работа с БД, 2 пары подряд)"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 outline-none"
                  />
                </div>

                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition shadow-sm h-full"
                  >
                    Записать
                  </button>
                </div>
              </form>
            )}
          </section>

          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Layers className="w-5 h-5 text-indigo-600" />
                Остаток часов по дисциплинам
              </h2>
              <span className="text-xs text-slate-500">1 пара = 2 академических часа</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {subjectsWithStats.map(subj => {
                const isCompleted = subj.hasSubgroups
                  ? (subj.remLectures <= 0 && subj.remLabs1 <= 0 && subj.remLabs2 <= 0)
                  : (subj.remLectures <= 0 && subj.remLabs <= 0);
                const isOver = subj.hasSubgroups
                  ? (subj.remLectures < 0 || subj.remLabs1 < 0 || subj.remLabs2 < 0)
                  : (subj.remLectures < 0 || subj.remLabs < 0);

                return (
                  <div 
                    key={subj.id} 
                    className={`bg-white rounded-2xl border p-5 shadow-sm transition ${
                      isOver ? 'border-amber-300' : isCompleted ? 'border-emerald-300 bg-emerald-50/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex justify-between items-start gap-3 mb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                            {subj.group}
                          </span>
                          <span className="text-xs text-slate-500">{subj.course}</span>
                          {subj.hasSubgroups && (
                            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 flex items-center gap-1">
                              <Users className="w-3 h-3" /> 2 подгруппы
                            </span>
                          )}
                        </div>
                        <h3 className="font-bold text-slate-900 leading-snug">{subj.name}</h3>
                      </div>
                      <button
                        onClick={() => handleDeleteSubject(subj.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 rounded transition"
                        title="Удалить дисциплину"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-600">Вычитано: {subj.totalDone} из {subj.totalPlan} пар ({subj.totalDone * 2} из {subj.totalPlan * 2} ч.)</span>
                        <span className="font-semibold text-indigo-600">{subj.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full transition-all duration-300 ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                          style={{ width: `${subj.progress}%` }}
                        />
                      </div>
                    </div>

                    {subj.hasSubgroups ? (
                      <div className="space-y-2.5">
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex items-center justify-between">
                          <div>
                            <div className="text-xs text-slate-500">Лекции (вся группа)</div>
                            <div className={`text-base font-bold ${subj.remLectures < 0 ? 'text-amber-600' : subj.remLectures === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                              {subj.remLectures > 0 ? `Осталось: ${subj.remLectures} пар (${subj.remLectures * 2} ч.)` : subj.remLectures === 0 ? 'Выполнено' : `Перебор: +${Math.abs(subj.remLectures)} пар`}
                            </div>
                          </div>
                          <span className="text-xs font-medium text-slate-500 bg-white px-2.5 py-1 rounded-lg border border-slate-200">
                            {subj.doneLectures} / {subj.totalLectures} пар
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <div className="bg-purple-50/40 rounded-xl p-3 border border-purple-100">
                            <div className="text-xs font-medium text-purple-800 mb-1">Лаб. — 1 подгруппа</div>
                            <div className={`text-base font-bold ${subj.remLabs1 < 0 ? 'text-amber-600' : subj.remLabs1 === 0 ? 'text-emerald-600' : 'text-indigo-700'}`}>
                              {subj.remLabs1 > 0 ? `Осталось: ${subj.remLabs1} п.` : subj.remLabs1 === 0 ? 'Готово' : `+${Math.abs(subj.remLabs1)} п.`}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              Проведено: {subj.doneLabs1} из {subj.totalLabs} пар
                            </div>
                          </div>

                          <div className="bg-purple-50/40 rounded-xl p-3 border border-purple-100">
                            <div className="text-xs font-medium text-purple-800 mb-1">Лаб. — 2 подгруппа</div>
                            <div className={`text-base font-bold ${subj.remLabs2 < 0 ? 'text-amber-600' : subj.remLabs2 === 0 ? 'text-emerald-600' : 'text-indigo-700'}`}>
                              {subj.remLabs2 > 0 ? `Осталось: ${subj.remLabs2} п.` : subj.remLabs2 === 0 ? 'Готово' : `+${Math.abs(subj.remLabs2)} п.`}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              Проведено: {subj.doneLabs2} из {subj.totalLabs} пар
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                          <div className="text-xs text-slate-500 mb-1">Лекции</div>
                          <div className="flex items-baseline justify-between">
                            <span className={`text-base font-bold ${subj.remLectures < 0 ? 'text-amber-600' : subj.remLectures === 0 ? 'text-emerald-600' : 'text-slate-800'}`}>
                              {subj.remLectures > 0 ? `Осталось: ${subj.remLectures} п.` : subj.remLectures === 0 ? 'Выполнено' : `Перебор: +${Math.abs(subj.remLectures)}`}
                            </span>
                            <span className="text-xs text-slate-400">{subj.doneLectures}/{subj.totalLectures}</span>
                          </div>
                        </div>

                        <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                          <div className="text-xs text-slate-500 mb-1">Лаб. / Практические</div>
                          <div className="flex items-baseline justify-between">
                            <span className={`text-base font-bold ${subj.remLabs < 0 ? 'text-amber-600' : subj.remLabs === 0 ? 'text-emerald-600' : 'text-indigo-600'}`}>
                              {subj.remLabs > 0 ? `Осталось: ${subj.remLabs} п.` : subj.remLabs === 0 ? 'Выполнено' : `Перебор: +${Math.abs(subj.remLabs)}`}
                            </span>
                            <span className="text-xs text-slate-400">{subj.doneLabs}/{subj.totalLabs}</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {isOver && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 px-3 py-1.5 rounded-lg">
                        <AlertCircle className="w-4 h-4 shrink-0" />
                        Проведено больше пар, чем заложено в учебном плане.
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                Журнал проведенных занятий ({filteredLogs.length})
              </h2>

              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-slate-400" />
                <select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm bg-slate-50 outline-none"
                >
                  <option value="all">Все дисциплины</option>
                  {subjects.map(s => (
                    <option key={s.id} value={s.id}>{s.name} ({s.group})</option>
                  ))}
                </select>
              </div>
            </div>

            {filteredLogs.length === 0 ? (
              <p className="text-sm text-slate-500 text-center py-8">Записей пока нет. Отметьте первую пару выше.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                      <th className="py-3 px-3">Дата</th>
                      <th className="py-3 px-3">Дисциплина / Группа</th>
                      <th className="py-3 px-3">Тип / Подгруппа</th>
                      <th className="py-3 px-3">Пары (часы)</th>
                      <th className="py-3 px-3">Тема</th>
                      <th className="py-3 px-3 text-right">Действие</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {filteredLogs.map(log => {
                      const subj = subjects.find(s => s.id === log.subjectId);
                      return (
                        <tr key={log.id} className="hover:bg-slate-50">
                          <td className="py-3 px-3 whitespace-nowrap text-slate-600">{log.date}</td>
                          <td className="py-3 px-3">
                            <div className="font-medium text-slate-900">{subj?.name || 'Удаленный предмет'}</div>
                            <div className="text-xs text-slate-500">{subj?.group} · {subj?.course}</div>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className={`px-2.5 py-0.5 rounded-md text-xs font-medium ${
                                log.type === 'lab' 
                                  ? 'bg-purple-50 text-purple-700' 
                                  : 'bg-sky-50 text-sky-700'
                              }`}>
                                {log.type === 'lab' ? 'Лаб./Практ.' : 'Лекция'}
                              </span>
                              {log.subgroup && log.subgroup !== 'all' && (
                                <span className="px-2 py-0.5 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700">
                                  {log.subgroup} подгр.
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 whitespace-nowrap">
                            <span className="font-semibold">{log.pairs} п.</span>
                            <span className="text-xs text-slate-400 ml-1">({log.pairs * 2} ч.)</span>
                          </td>
                          <td className="py-3 px-3 text-slate-600">{log.topic}</td>
                          <td className="py-3 px-3 text-right">
                            <button
                              onClick={() => setLogs(logs.filter(l => l.id !== log.id))}
                              className="text-slate-400 hover:text-rose-600 p-1 rounded transition"
                              title="Удалить запись"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      )}

      {/* =====================================================================
          ВКЛАДКА 2: СПИСОК СТУДЕНТОВ И ВЕДОМОСТЬ ОЦЕНОК
      ====================================================================== */}
      {activeTab === 'grades' && (
        <main className="max-w-7xl mx-auto px-4 mt-8 space-y-6">
          {/* Панель выбора дисциплины и управления */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 flex-1">
                <div className="min-w-[280px] flex-1 max-w-md">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Дисциплина и группа</label>
                  <select
                    value={gradeSubjectId}
                    onChange={(e) => {
                      setGradeSubjectId(e.target.value);
                      setGradeSubgroupFilter('all');
                    }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-white"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>
                        {s.group} — {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {activeGradeSubject?.hasSubgroups && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Подгруппа</label>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      {['all', '1', '2'].map(sub => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setGradeSubgroupFilter(sub)}
                          className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                            gradeSubgroupFilter === sub 
                              ? 'bg-white text-indigo-700 shadow-xs' 
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {sub === 'all' ? 'Все' : `${sub} подгр.`}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {activeGradeSubject && (
                <button
                  onClick={() => setIsStudentModalOpen(true)}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm transition"
                >
                  <UserPlus className="w-4 h-4" />
                  Добавить студентов в {activeGradeSubject.group}
                </button>
              )}
            </div>

            {/* Форма добавления нового задания / лабораторной в таблицу оценок */}
            {activeGradeSubject && (
              <form onSubmit={handleAddTask} className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[220px]">
                  <label className="block text-xs font-medium text-slate-600 mb-1">
                    Добавить задание / лабораторную в ведомость
                  </label>
                  <input
                    type="text"
                    placeholder="Например: Лаб. №1, Практическая №2 или СРС"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
                <div className="w-32">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Макс. балл</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={newTaskMaxScore}
                    onChange={(e) => setNewTaskMaxScore(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-slate-800 hover:bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  Добавить колонку
                </button>
              </form>
            )}
          </section>

          {/* Таблица ведомости */}
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ClipboardList className="w-5 h-5 text-indigo-600" />
                <h2 className="text-base font-bold text-slate-900">
                  Ведомость успеваемости {activeGradeSubject ? `— группа ${activeGradeSubject.group}` : ''}
                </h2>
              </div>
              <span className="text-xs text-slate-500">
                Оценки сохраняются автоматически при вводе
              </span>
            </div>

            {!activeGradeSubject ? (
              <div className="p-8 text-center text-sm text-slate-500">Сначала создайте дисциплину</div>
            ) : groupStudents.length === 0 ? (
              <div className="p-10 text-center">
                <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                <p className="text-sm text-slate-600 mb-3">
                  В группе <b>{activeGradeSubject.group}</b> пока нет ни одного студента.
                </p>
                <button
                  onClick={() => setIsStudentModalOpen(true)}
                  className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 px-4 py-2 rounded-lg text-sm font-medium transition"
                >
                  + Загрузить список группы
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                      <th className="py-3 px-3 w-10 text-center">№</th>
                      <th className="py-3 px-3 min-w-[220px] sticky left-0 bg-slate-50 z-10">ФИО студента</th>
                      {activeGradeSubject.hasSubgroups && (
                        <th className="py-3 px-3 w-28 text-center">Подгруппа</th>
                      )}
                      {subjectTasks.map(task => (
                        <th key={task.id} className="py-3 px-3 min-w-[130px] text-center border-l border-slate-200">
                          <div className="flex items-center justify-center gap-1">
                            <span className="font-semibold text-slate-800">{task.title}</span>
                            <button
                              onClick={() => handleDeleteTask(task.id)}
                              className="text-slate-300 hover:text-rose-500 p-0.5 transition"
                              title="Удалить колонку"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <div className="text-[10px] font-normal text-slate-400">макс. {task.maxScore}</div>
                        </th>
                      ))}
                      <th className="py-3 px-3 w-28 text-center border-l border-slate-200 bg-indigo-50/40 font-bold text-indigo-900">
                        Средний
                      </th>
                      <th className="py-3 px-2 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {groupStudents.map((student, idx) => {
                      const subjGrades = grades[activeGradeSubject.id] || {};
                      const studentScores = subjGrades[student.id] || {};

                      const validNumbers = subjectTasks
                        .map(t => studentScores[t.id])
                        .filter(val => val !== undefined && val !== '' && !isNaN(Number(val)))
                        .map(Number);

                      const avgScore = validNumbers.length > 0
                        ? (validNumbers.reduce((a, b) => a + b, 0) / validNumbers.length).toFixed(1)
                        : '—';

                      return (
                        <tr key={student.id} className="hover:bg-slate-50/80">
                          <td className="py-2.5 px-3 text-center text-xs text-slate-400">{idx + 1}</td>
                          <td className="py-2.5 px-3 font-medium text-slate-900 sticky left-0 bg-white">
                            {student.fullName}
                          </td>
                          {activeGradeSubject.hasSubgroups && (
                            <td className="py-2.5 px-3 text-center">
                              <button
                                onClick={() => handleToggleStudentSubgroup(student.id)}
                                className={`px-2 py-0.5 rounded text-xs font-medium transition ${
                                  student.subgroup === '1'
                                    ? 'bg-purple-50 text-purple-700 hover:bg-purple-100'
                                    : 'bg-sky-50 text-sky-700 hover:bg-sky-100'
                                }`}
                                title="Нажмите, чтобы переключить подгруппу"
                              >
                                {student.subgroup} подгр.
                              </button>
                            </td>
                          )}
                          {subjectTasks.map(task => {
                            const val = studentScores[task.id] ?? '';
                            const num = Number(val);
                            let inputColor = 'border-slate-200 focus:border-indigo-500';
                            if (val !== '' && !isNaN(num)) {
                              const ratio = num / task.maxScore;
                              if (ratio >= 0.85) inputColor = 'border-emerald-300 bg-emerald-50/40 text-emerald-900 font-semibold';
                              else if (ratio >= 0.65) inputColor = 'border-sky-300 bg-sky-50/40 text-sky-900';
                              else if (ratio < 0.5) inputColor = 'border-rose-300 bg-rose-50/40 text-rose-900';
                            }

                            return (
                              <td key={task.id} className="py-2 px-2 text-center border-l border-slate-100">
                                <input
                                  type="text"
                                  value={val}
                                  placeholder="—"
                                  onChange={(e) => handleGradeChange(student.id, task.id, e.target.value)}
                                  className={`w-16 text-center rounded-lg border py-1.5 text-sm outline-none transition ${inputColor}`}
                                />
                              </td>
                            );
                          })}
                          <td className="py-2.5 px-3 text-center border-l border-slate-100 bg-indigo-50/20 font-bold text-indigo-700">
                            {avgScore}
                          </td>
                          <td className="py-2.5 px-2 text-right">
                            <button
                              onClick={() => handleDeleteStudent(student.id)}
                              className="text-slate-300 hover:text-rose-600 p-1 transition"
                              title="Удалить студента"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </main>
      )}

      {/* =====================================================================
          МОДАЛЬНОЕ ОКНО: ДОБАВЛЕНИЕ ДИСЦИПЛИНЫ
      ====================================================================== */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-4">Новая дисциплина из РУП</h3>
            <form onSubmit={handleAddSubject} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Название предмета</label>
                <input
                  type="text"
                  required
                  placeholder="Например: Бағдарламалық жасақтама"
                  value={newSubj.name}
                  onChange={(e) => setNewSubj({ ...newSubj, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Курс / Семестр</label>
                  <input
                    type="text"
                    placeholder="3 курс"
                    value={newSubj.course}
                    onChange={(e) => setNewSubj({ ...newSubj, course: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Группа</label>
                  <input
                    type="text"
                    placeholder="ПО-32"
                    value={newSubj.group}
                    onChange={(e) => setNewSubj({ ...newSubj, group: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <label className="flex items-start gap-2.5 p-3 rounded-xl border border-slate-200 bg-slate-50 cursor-pointer">
                <input
                  type="checkbox"
                  checked={newSubj.hasSubgroups}
                  onChange={(e) => setNewSubj({ ...newSubj, hasSubgroups: e.target.checked })}
                  className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                />
                <div className="text-xs">
                  <div className="font-semibold text-slate-800">Делить лабораторные на 2 подгруппы</div>
                  <div className="text-slate-500 mt-0.5">
                    Остаток лабораторных и список студентов будут разделены на 1-ю и 2-ю подгруппы.
                  </div>
                </div>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Всего лекций (пар)</label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newSubj.totalLectures}
                    onChange={(e) => setNewSubj({ ...newSubj, totalLectures: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    {newSubj.hasSubgroups ? 'Лаб. на 1 подгруппу (пар)' : 'Всего лаб/практ (пар)'}
                  </label>
                  <input
                    type="number"
                    min="0"
                    required
                    value={newSubj.totalLabs}
                    onChange={(e) => setNewSubj({ ...newSubj, totalLabs: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg"
                >
                  Сохранить предмет
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          МОДАЛЬНОЕ ОКНО: ДОБАВЛЕНИЕ СПИСКА СТУДЕНТОВ
      ====================================================================== */}
      {isStudentModalOpen && activeGradeSubject && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-1">Добавить студентов</h3>
            <p className="text-xs text-slate-500 mb-4">
              Группа: <b>{activeGradeSubject.group}</b>. Вставьте список ФИО (каждый студент с новой строки — можно скопировать прямо из SmartNation или Excel).
            </p>

            <form onSubmit={handleAddBulkStudents} className="space-y-4">
              {activeGradeSubject.hasSubgroups && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">В какую подгруппу добавить?</label>
                  <select
                    value={newStudentSubgroup}
                    onChange={(e) => setNewStudentSubgroup(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    <option value="1">1-я подгруппа</option>
                    <option value="2">2-я подгруппа</option>
                  </select>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Список ФИО (по одному на строку)</label>
                <textarea
                  rows="7"
                  required
                  placeholder={"Ахметов Данияр\nИванова Алина\nСериков Арман"}
                  value={bulkStudentsText}
                  onChange={(e) => setBulkStudentsText(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsStudentModalOpen(false)}
                  className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Отмена
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg"
                >
                  Добавить в список
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}