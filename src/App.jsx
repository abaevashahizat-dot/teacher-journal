import React, { useState, useEffect, useMemo } from 'react';
import mammoth from 'mammoth';
import { supabase } from './supabaseClient';
import { 
  BookOpen, Plus, Trash2, CheckCircle2, Clock, 
  Download, AlertCircle, LogOut, User, Lock, 
  UserPlus, LogIn, GraduationCap, FileUp, Loader2
} from 'lucide-react';

export default function App() {
  const [session, setSession] = useState(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [authMode, setAuthMode] = useState('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [submittingAuth, setSubmittingAuth] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoadingAuth(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setSubmittingAuth(true);

    try {
      if (authMode === 'register') {
        const { error } = await supabase.auth.signUp({
          email: email.trim(),
          password: password.trim(),
          options: {
            data: { full_name: fullName.trim() || 'Преподаватель' }
          }
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password: password.trim(),
        });
        if (error) throw error;
      }
    } catch (err) {
      setAuthError(err.message || 'Ошибка авторизации');
    } finally {
      setSubmittingAuth(false);
    }
  };

  if (loadingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-200 max-w-md w-full p-8">
          <div className="flex flex-col items-center text-center mb-6">
            <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-md mb-3">
              <BookOpen className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900">Журнал преподавателя</h1>
            <p className="text-sm text-slate-500 mt-1">
              Облачный учет пар, подгрупп и оценок (ПК + телефон)
            </p>
          </div>

          <div className="grid grid-cols-2 bg-slate-100 p-1 rounded-xl mb-6">
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setAuthError(''); }}
              className={`py-2 text-sm font-medium rounded-lg transition ${
                authMode === 'login' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
              }`}
            >
              Вход
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('register'); setAuthError(''); }}
              className={`py-2 text-sm font-medium rounded-lg transition ${
                authMode === 'register' ? 'bg-white text-indigo-600 shadow-xs' : 'text-slate-600'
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
                    placeholder="Абаева Ш.Т."
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Email</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="email"
                  placeholder="teacher@college.kz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Пароль (минимум 6 символов)</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="password"
                  minLength={6}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submittingAuth}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-xl text-sm shadow-sm transition flex items-center justify-center gap-2"
            >
              {submittingAuth ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                authMode === 'login' ? <><LogIn className="w-4 h-4" /> Войти</> : <><UserPlus className="w-4 h-4" /> Создать аккаунт</>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return <TeacherDashboard session={session} />;
}

function TeacherDashboard({ session }) {
  const user = session.user;
  const teacherName = user.user_metadata?.full_name || user.email;

  const [activeTab, setActiveTab] = useState('hours');
  const [loadingData, setLoadingData] = useState(true);

  const [subjects, setSubjects] = useState([]);
  const [logs, setLogs] = useState([]);
  const [students, setStudents] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [gradesMap, setGradesMap] = useState({});

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoadingData(true);
    const [subjRes, logsRes, studRes, taskRes, gradRes] = await Promise.all([
      supabase.from('subjects').select('*').order('created_at', { ascending: true }),
      supabase.from('lesson_logs').select('*').order('lesson_date', { ascending: false }).order('created_at', { ascending: false }),
      supabase.from('students').select('*').order('full_name', { ascending: true }),
      supabase.from('tasks').select('*').order('created_at', { ascending: true }),
      supabase.from('grades').select('*')
    ]);

    if (subjRes.data) {
      setSubjects(subjRes.data);
      if (subjRes.data.length > 0) {
        setSelectedSubjectId(prev => prev || subjRes.data[0].id);
        setGradeSubjectId(prev => prev || subjRes.data[0].id);
      }
    }
    if (logsRes.data) setLogs(logsRes.data);
    if (studRes.data) setStudents(studRes.data);
    if (taskRes.data) setTasks(taskRes.data);
    if (gradRes.data) {
      const map = {};
      gradRes.data.forEach(g => {
        if (!map[g.subject_id]) map[g.subject_id] = {};
        if (!map[g.subject_id][g.student_id]) map[g.subject_id][g.student_id] = {};
        map[g.subject_id][g.student_id][g.task_id] = g.value;
      });
      setGradesMap(map);
    }
    setLoadingData(false);
  };

  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [lessonType, setLessonType] = useState('lab');
  const [subgroup, setSubgroup] = useState('1');
  const [pairsCount, setPairsCount] = useState(1);
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [topic, setTopic] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSubj, setNewSubj] = useState({
    name: '',
    course: '3 курс',
    group_name: '',
    has_subgroups: true,
    total_lectures: 16,
    total_labs: 24
  });

  const activeSubject = useMemo(
    () => subjects.find(s => s.id === selectedSubjectId),
    [subjects, selectedSubjectId]
  );

  useEffect(() => {
    if (lessonType === 'lecture' || !activeSubject?.has_subgroups) {
      setSubgroup('all');
    } else if (subgroup === 'all') {
      setSubgroup('1');
    }
  }, [lessonType, activeSubject]);

  const handleDocxUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const text = result.value;

      const moduleMatch = text.match(/(?:ПМ[-\s]?\d+|Модуль|Дисциплина|Пән)[:\s«"]*([^\n\r»"]+)/i);
      const hoursMatches = text.match(/(\d{2,3})\s*(?:сағат|часов|ч\.)/gi);

      let extractedName = moduleMatch ? moduleMatch[1].trim() : file.name.replace('.docx', '');
      let totalHours = hoursMatches && hoursMatches[0] ? parseInt(hoursMatches[0]) : 72;
      const totalPairs = Math.round(totalHours / 2);

      setNewSubj(prev => ({
        ...prev,
        name: extractedName.slice(0, 120),
        total_lectures: Math.round(totalPairs * 0.4),
        total_labs: Math.round(totalPairs * 0.6)
      }));
    } catch (err) {
      alert('Не удалось прочитать файл .docx. Заполните поля вручную.');
    }
  };

  const subjectsWithStats = useMemo(() => {
    return subjects.map(subj => {
      const subjLogs = logs.filter(l => l.subject_id === subj.id);
      const doneLectures = subjLogs
        .filter(l => l.type === 'lecture')
        .reduce((acc, item) => acc + Number(item.pairs), 0);
      const remLectures = subj.total_lectures - doneLectures;

      if (subj.has_subgroups) {
        const doneLabs1 = subjLogs
          .filter(l => l.type === 'lab' && (l.subgroup === '1' || l.subgroup === 'all'))
          .reduce((acc, item) => acc + Number(item.pairs), 0);
        const doneLabs2 = subjLogs
          .filter(l => l.type === 'lab' && (l.subgroup === '2' || l.subgroup === 'all'))
          .reduce((acc, item) => acc + Number(item.pairs), 0);

        const remLabs1 = subj.total_labs - doneLabs1;
        const remLabs2 = subj.total_labs - doneLabs2;
        const totalPlan = Number(subj.total_lectures) + Number(subj.total_labs) * 2;
        const totalDone = doneLectures + doneLabs1 + doneLabs2;
        const progress = totalPlan > 0 ? Math.min(100, Math.round((totalDone / totalPlan) * 100)) : 0;

        return { ...subj, doneLectures, remLectures, doneLabs1, remLabs1, doneLabs2, remLabs2, totalPlan, totalDone, progress };
      } else {
        const doneLabs = subjLogs
          .filter(l => l.type === 'lab')
          .reduce((acc, item) => acc + Number(item.pairs), 0);
        const remLabs = subj.total_labs - doneLabs;
        const totalPlan = Number(subj.total_lectures) + Number(subj.total_labs);
        const totalDone = doneLectures + doneLabs;
        const progress = totalPlan > 0 ? Math.min(100, Math.round((totalDone / totalPlan) * 100)) : 0;

        return { ...subj, doneLectures, remLectures, doneLabs, remLabs, totalPlan, totalDone, progress };
      }
    });
  }, [subjects, logs]);

  const handleAddLog = async (e) => {
    e.preventDefault();
    if (!selectedSubjectId) return;
    const finalSubgroup = (lessonType === 'lecture' || !activeSubject?.has_subgroups) ? 'all' : subgroup;

    const payload = {
      user_id: user.id,
      subject_id: selectedSubjectId,
      type: lessonType,
      subgroup: finalSubgroup,
      pairs: Number(pairsCount),
      lesson_date: date,
      topic: topic.trim() || (lessonType === 'lab' ? 'Лабораторная / практическая работа' : 'Лекционное занятие')
    };

    const { data, error } = await supabase.from('lesson_logs').insert([payload]).select().single();
    if (!error && data) {
      setLogs([data, ...logs]);
      setTopic('');
    }
  };

  const handleDeleteLog = async (id) => {
    const { error } = await supabase.from('lesson_logs').delete().eq('id', id);
    if (!error) setLogs(logs.filter(l => l.id !== id));
  };

  const handleAddSubject = async (e) => {
    e.preventDefault();
    if (!newSubj.name.trim()) return;

    const payload = {
      user_id: user.id,
      name: newSubj.name.trim(),
      course: newSubj.course.trim(),
      group_name: newSubj.group_name.trim() || 'Без группы',
      has_subgroups: Boolean(newSubj.has_subgroups),
      total_lectures: Number(newSubj.total_lectures) || 0,
      total_labs: Number(newSubj.total_labs) || 0,
    };

    const { data, error } = await supabase.from('subjects').insert([payload]).select().single();
    if (!error && data) {
      setSubjects([...subjects, data]);
      setSelectedSubjectId(data.id);
      setGradeSubjectId(data.id);
      setNewSubj({ name: '', course: '3 курс', group_name: '', has_subgroups: true, total_lectures: 16, total_labs: 24 });
      setIsModalOpen(false);
    }
  };

  const handleDeleteSubject = async (id) => {
    if (!window.confirm('Удалить предмет и все связанные данные?')) return;
    const { error } = await supabase.from('subjects').delete().eq('id', id);
    if (!error) {
      setSubjects(subjects.filter(s => s.id !== id));
      setLogs(logs.filter(l => l.subject_id !== id));
    }
  };

  const [gradeSubjectId, setGradeSubjectId] = useState('');
  const [gradeSubgroupFilter, setGradeSubgroupFilter] = useState('all');
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false);
  const [bulkStudentsText, setBulkStudentsText] = useState('');
  const [newStudentSubgroup, setNewStudentSubgroup] = useState('1');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskMaxScore, setNewTaskMaxScore] = useState(100);

  const activeGradeSubject = useMemo(
    () => subjects.find(s => s.id === gradeSubjectId),
    [subjects, gradeSubjectId]
  );

  const groupStudents = useMemo(() => {
    if (!activeGradeSubject) return [];
    return students
      .filter(st => st.group_name.toLowerCase() === activeGradeSubject.group_name.toLowerCase())
      .filter(st => gradeSubgroupFilter === 'all' || st.subgroup === gradeSubgroupFilter)
      .sort((a, b) => a.full_name.localeCompare(b.full_name));
  }, [students, activeGradeSubject, gradeSubgroupFilter]);

  const subjectTasks = useMemo(() => {
    if (!activeGradeSubject) return [];
    return tasks.filter(t => t.subject_id === activeGradeSubject.id);
  }, [tasks, activeGradeSubject]);

  const handleAddBulkStudents = async (e) => {
    e.preventDefault();
    if (!activeGradeSubject || !bulkStudentsText.trim()) return;

    const lines = bulkStudentsText
      .split('\n')
      .map(line => line.replace(/^\d+[\.\)\s]+/, '').trim())
      .filter(Boolean);

    const payload = lines.map(name => ({
      user_id: user.id,
      full_name: name,
      group_name: activeGradeSubject.group_name,
      subgroup: activeGradeSubject.has_subgroups ? newStudentSubgroup : '1'
    }));

    const { data, error } = await supabase.from('students').insert(payload).select();
    if (!error && data) {
      setStudents([...students, ...data]);
      setBulkStudentsText('');
      setIsStudentModalOpen(false);
    }
  };

  const handleToggleStudentSubgroup = async (student) => {
    const nextSub = student.subgroup === '1' ? '2' : '1';
    const { error } = await supabase.from('students').update({ subgroup: nextSub }).eq('id', student.id);
    if (!error) {
      setStudents(students.map(s => s.id === student.id ? { ...s, subgroup: nextSub } : s));
    }
  };

  const handleDeleteStudent = async (id) => {
    if (!window.confirm('Удалить студента из списка?')) return;
    const { error } = await supabase.from('students').delete().eq('id', id);
    if (!error) setStudents(students.filter(s => s.id !== id));
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!activeGradeSubject || !newTaskTitle.trim()) return;

    const payload = {
      user_id: user.id,
      subject_id: activeGradeSubject.id,
      title: newTaskTitle.trim(),
      max_score: Number(newTaskMaxScore) || 100
    };

    const { data, error } = await supabase.from('tasks').insert([payload]).select().single();
    if (!error && data) {
      setTasks([...tasks, data]);
      setNewTaskTitle('');
    }
  };

  const handleDeleteTask = async (id) => {
    if (!window.confirm('Удалить задание и все оценки по нему?')) return;
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (!error) setTasks(tasks.filter(t => t.id !== id));
  };

  const handleGradeChange = async (studentId, taskId, value) => {
    if (!activeGradeSubject) return;
    const subjId = activeGradeSubject.id;

    setGradesMap(prev => ({
      ...prev,
      [subjId]: {
        ...(prev[subjId] || {}),
        [studentId]: {
          ...((prev[subjId] && prev[subjId][studentId]) || {}),
          [taskId]: value
        }
      }
    }));

    await supabase.from('grades').upsert({
      user_id: user.id,
      subject_id: subjId,
      student_id: studentId,
      task_id: taskId,
      value: value
    }, { onConflict: 'student_id,task_id' });
  };

  const handleExportCSV = () => {
    let csv = '\uFEFF';
    if (activeTab === 'hours') {
      csv += `Преподаватель: ${teacherName}\n\n`;
      csv += 'Дисциплина;Курс;Группа;Лекции (План/Проведено/Остаток);Лаб 1 подгр (План/Проведено/Остаток);Лаб 2 подгр (План/Проведено/Остаток)\n';
      subjectsWithStats.forEach(s => {
        const lec = `${s.total_lectures}/${s.doneLectures}/${s.remLectures}`;
        const l1 = s.has_subgroups ? `${s.total_labs}/${s.doneLabs1}/${s.remLabs1}` : `${s.total_labs}/${s.doneLabs}/${s.remLabs}`;
        const l2 = s.has_subgroups ? `${s.total_labs}/${s.doneLabs2}/${s.remLabs2}` : '—';
        csv += `"${s.name}";"${s.course}";"${s.group_name}";"${lec}";"${l1}";"${l2}"\n`;
      });
    } else if (activeGradeSubject) {
      csv += `Ведомость: ${activeGradeSubject.name} (${activeGradeSubject.group_name})\n\n`;
      const headers = ['№', 'ФИО студента', 'Подгруппа', ...subjectTasks.map(t => t.title), 'Средний балл'];
      csv += headers.map(h => `"${h}"`).join(';') + '\n';
      const subjGrades = gradesMap[activeGradeSubject.id] || {};

      groupStudents.forEach((st, idx) => {
        const stGrades = subjGrades[st.id] || {};
        const nums = [];
        const scores = subjectTasks.map(t => {
          const val = stGrades[t.id] || '';
          if (val !== '' && !isNaN(Number(val))) nums.push(Number(val));
          return val;
        });
        const avg = nums.length > 0 ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1).replace('.', ',') : '';
        csv += [idx + 1, `"${st.full_name}"`, `${st.subgroup} подгр.`, ...scores, avg].join(';') + '\n';
      });
    }

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Журнал_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  if (loadingData) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-3">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
        <p className="text-sm text-slate-500">Загрузка вашего учебного плана...</p>
      </div>
    );
  }

  const filteredLogs = filterSubject === 'all' ? logs : logs.filter(l => l.subject_id === filterSubject);

  return (
    <div className="min-h-screen text-slate-800 pb-12">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-2.5 rounded-xl shadow-sm">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900">Журнал преподавателя</h1>
              <p className="text-xs text-slate-500">{teacherName}</p>
            </div>
          </div>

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
              <span className="hidden sm:inline">Предмет / РУП</span>
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-sm font-medium shadow-sm transition"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Excel</span>
            </button>
            <button
              onClick={() => supabase.auth.signOut()}
              className="flex items-center gap-1.5 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 px-3 py-2 rounded-lg text-sm font-medium transition"
              title="Выйти"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {activeTab === 'hours' && (
        <main className="max-w-7xl mx-auto px-4 mt-8 space-y-8">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-indigo-600" />
              Отметить проведенное занятие
            </h2>

            {subjects.length === 0 ? (
              <div className="text-center py-6 bg-slate-50 rounded-xl border border-dashed border-slate-300">
                <p className="text-slate-600 mb-3">Добавьте дисциплину вручную или загрузите файл РУП (.docx)</p>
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
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none bg-white"
                  >
                    {subjects.map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.group_name})</option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Тип</label>
                  <select
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none bg-white"
                  >
                    <option value="lab">Лаб. / Практ.</option>
                    <option value="lecture">Лекция</option>
                  </select>
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Подгруппа</label>
                  {lessonType === 'lab' && activeSubject?.has_subgroups ? (
                    <select
                      value={subgroup}
                      onChange={(e) => setSubgroup(e.target.value)}
                      className="w-full rounded-lg border border-indigo-300 bg-indigo-50/40 px-3 py-2.5 text-sm font-medium text-indigo-900 outline-none"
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
                  <label className="block text-xs font-medium text-slate-600 mb-1">Пар ({pairsCount * 2} ч.)</label>
                  <input
                    type="number"
                    min="0.5"
                    max="8"
                    step="0.5"
                    value={pairsCount}
                    onChange={(e) => setPairsCount(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Дата</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none"
                    required
                  />
                </div>

                <div className="md:col-span-10">
                  <input
                    type="text"
                    placeholder="Тема занятия (например: Лаб. №3 — 2 пары подряд)"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:bg-white outline-none"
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

          <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {subjectsWithStats.map(subj => (
              <div key={subj.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
                <div className="flex justify-between items-start gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700">
                        {subj.group_name}
                      </span>
                      <span className="text-xs text-slate-500">{subj.course}</span>
                    </div>
                    <h3 className="font-bold text-slate-900">{subj.name}</h3>
                  </div>
                  <button onClick={() => handleDeleteSubject(subj.id)} className="text-slate-400 hover:text-rose-600 p-1">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Вычитано: {subj.totalDone} из {subj.totalPlan} пар</span>
                    <span className="font-semibold text-indigo-600">{subj.progress}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600 transition-all" style={{ width: `${subj.progress}%` }} />
                  </div>
                </div>

                {subj.has_subgroups ? (
                  <div className="space-y-2.5">
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 flex justify-between items-center">
                      <div>
                        <div className="text-xs text-slate-500">Лекции</div>
                        <div className="text-base font-bold text-slate-800">Осталось: {subj.remLectures} пар</div>
                      </div>
                      <span className="text-xs text-slate-500">{subj.doneLectures} / {subj.total_lectures} п.</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="bg-purple-50/40 rounded-xl p-3 border border-purple-100">
                        <div className="text-xs font-medium text-purple-800">Лаб. — 1 подгр.</div>
                        <div className="text-base font-bold text-indigo-700">Осталось: {subj.remLabs1} п.</div>
                        <div className="text-xs text-slate-500">{subj.doneLabs1} / {subj.total_labs} п.</div>
                      </div>
                      <div className="bg-purple-50/40 rounded-xl p-3 border border-purple-100">
                        <div className="text-xs font-medium text-purple-800">Лаб. — 2 подгр.</div>
                        <div className="text-base font-bold text-indigo-700">Осталось: {subj.remLabs2} п.</div>
                        <div className="text-xs text-slate-500">{subj.doneLabs2} / {subj.total_labs} п.</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-xs text-slate-500">Лекции</div>
                      <div className="text-base font-bold">Осталось: {subj.remLectures} п.</div>
                    </div>
                    <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
                      <div className="text-xs text-slate-500">Лаб./Практ.</div>
                      <div className="text-base font-bold text-indigo-600">Осталось: {subj.remLabs} п.</div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-indigo-600" />
                Журнал занятий ({filteredLogs.length})
              </h2>
              <select
                value={filterSubject}
                onChange={(e) => setFilterSubject(e.target.value)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm bg-slate-50"
              >
                <option value="all">Все дисциплины</option>
                {subjects.map(s => <option key={s.id} value={s.id}>{s.name} ({s.group_name})</option>)}
              </select>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs text-slate-500 uppercase">
                    <th className="py-3 px-3">Дата</th>
                    <th className="py-3 px-3">Дисциплина</th>
                    <th className="py-3 px-3">Тип / Подгруппа</th>
                    <th className="py-3 px-3">Пары</th>
                    <th className="py-3 px-3">Тема</th>
                    <th className="py-3 px-3 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.map(log => {
                    const subj = subjects.find(s => s.id === log.subject_id);
                    return (
                      <tr key={log.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3 whitespace-nowrap text-slate-600">{log.lesson_date}</td>
                        <td className="py-3 px-3 font-medium">{subj?.name} ({subj?.group_name})</td>
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded bg-purple-50 text-purple-700 text-xs">
                            {log.type === 'lab' ? 'Лаб.' : 'Лекция'} {log.subgroup !== 'all' ? `(${log.subgroup} подгр.)` : ''}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-semibold">{log.pairs} п.</td>
                        <td className="py-3 px-3 text-slate-600">{log.topic}</td>
                        <td className="py-3 px-3 text-right">
                          <button onClick={() => handleDeleteLog(log.id)} className="text-slate-400 hover:text-rose-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      {activeTab === 'grades' && (
        <main className="max-w-7xl mx-auto px-4 mt-8 space-y-6">
          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex flex-wrap items-center gap-4 flex-1">
                <div className="min-w-[260px] flex-1 max-w-md">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Дисциплина и группа</label>
                  <select
                    value={gradeSubjectId}
                    onChange={(e) => { setGradeSubjectId(e.target.value); setGradeSubgroupFilter('all'); }}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white"
                  >
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.group_name} — {s.name}</option>)}
                  </select>
                </div>

                {activeGradeSubject?.has_subgroups && (
                  <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1">Подгруппа</label>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                      {['all', '1', '2'].map(sub => (
                        <button
                          key={sub}
                          onClick={() => setGradeSubgroupFilter(sub)}
                          className={`px-3 py-1 rounded-md text-xs font-medium ${
                            gradeSubgroupFilter === sub ? 'bg-white text-indigo-700 shadow-xs' : 'text-slate-600'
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
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium"
                >
                  <UserPlus className="w-4 h-4" />
                  Добавить студентов
                </button>
              )}
            </div>

            {activeGradeSubject && (
              <form onSubmit={handleAddTask} className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap items-end gap-3">
                <div className="flex-1 min-w-[220px]">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Новое задание / лабораторная</label>
                  <input
                    type="text"
                    placeholder="Например: Лаб. №1"
                    value={newTaskTitle}
                    onChange={(e) => setNewTaskTitle(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    required
                  />
                </div>
                <div className="w-28">
                  <label className="block text-xs font-medium text-slate-600 mb-1">Макс. балл</label>
                  <input
                    type="number"
                    value={newTaskMaxScore}
                    onChange={(e) => setNewTaskMaxScore(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <button type="submit" className="bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium">
                  + Колонка
                </button>
              </form>
            )}
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-4 border-b border-slate-200 flex justify-between items-center">
              <span className="font-bold text-sm">Ведомость (можно вводить баллы или «н» за пропуск)</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600">
                    <th className="py-3 px-3 w-10">№</th>
                    <th className="py-3 px-3 min-w-[200px]">ФИО студента</th>
                    {activeGradeSubject?.has_subgroups && <th className="py-3 px-3 text-center">Подгр.</th>}
                    {subjectTasks.map(task => (
                      <th key={task.id} className="py-3 px-3 min-w-[110px] text-center border-l border-slate-200">
                        <div className="flex items-center justify-center gap-1">
                          <span>{task.title}</span>
                          <button onClick={() => handleDeleteTask(task.id)} className="text-slate-300 hover:text-rose-500">
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </th>
                    ))}
                    <th className="py-3 px-3 text-center border-l border-slate-200 bg-indigo-50/40">Средний</th>
                    <th className="py-3 px-2 w-8"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {groupStudents.map((st, idx) => {
                    const stScores = (gradesMap[activeGradeSubject?.id]?.[st.id]) || {};
                    const nums = subjectTasks
                      .map(t => stScores[t.id])
                      .filter(v => v !== undefined && v !== '' && !isNaN(Number(v)))
                      .map(Number);
                    const avg = nums.length > 0 ? (nums.reduce((a, b) => a + b, 0) / nums.length).toFixed(1) : '—';

                    return (
                      <tr key={st.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 text-slate-400 text-xs">{idx + 1}</td>
                        <td className="py-2 px-3 font-medium">{st.full_name}</td>
                        {activeGradeSubject?.has_subgroups && (
                          <td className="py-2 px-3 text-center">
                            <button
                              onClick={() => handleToggleStudentSubgroup(st)}
                              className="px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 text-xs font-medium"
                            >
                              {st.subgroup} подгр.
                            </button>
                          </td>
                        )}
                        {subjectTasks.map(task => {
                          const val = stScores[task.id] ?? '';
                          const isAbsent = val.toLowerCase() === 'н';
                          return (
                            <td key={task.id} className="py-1.5 px-2 text-center border-l border-slate-100">
                              <input
                                type="text"
                                value={val}
                                placeholder="—"
                                onChange={(e) => handleGradeChange(st.id, task.id, e.target.value)}
                                className={`w-16 text-center rounded border py-1 text-sm outline-none ${
                                  isAbsent ? 'bg-amber-50 border-amber-300 text-amber-800 font-bold' : 'border-slate-200'
                                }`}
                              />
                            </td>
                          );
                        })}
                        <td className="py-2 px-3 text-center border-l border-slate-100 font-bold text-indigo-700 bg-indigo-50/20">
                          {avg}
                        </td>
                        <td className="py-2 px-2">
                          <button onClick={() => handleDeleteStudent(st.id)} className="text-slate-300 hover:text-rose-600">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-3">Новая дисциплина из РУП</h3>
            
            <label className="flex items-center justify-center gap-2 p-3 mb-4 rounded-xl border border-dashed border-indigo-300 bg-indigo-50/50 text-indigo-700 text-xs font-medium cursor-pointer hover:bg-indigo-50 transition">
              <FileUp className="w-4 h-4" />
              Загрузить файл РУП (.docx) для автозаполнения
              <input type="file" accept=".docx" onChange={handleDocxUpload} className="hidden" />
            </label>

            <form onSubmit={handleAddSubject} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Название предмета</label>
                <input
                  type="text"
                  required
                  value={newSubj.name}
                  onChange={(e) => setNewSubj({ ...newSubj, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Курс</label>
                  <input
                    type="text"
                    value={newSubj.course}
                    onChange={(e) => setNewSubj({ ...newSubj, course: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Группа</label>
                  <input
                    type="text"
                    required
                    placeholder="ПО-32"
                    value={newSubj.group_name}
                    onChange={(e) => setNewSubj({ ...newSubj, group_name: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-slate-700 pt-1">
                <input
                  type="checkbox"
                  checked={newSubj.has_subgroups}
                  onChange={(e) => setNewSubj({ ...newSubj, has_subgroups: e.target.checked })}
                />
                Делить лабораторные на 2 подгруппы
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Лекций (пар)</label>
                  <input
                    type="number"
                    value={newSubj.total_lectures}
                    onChange={(e) => setNewSubj({ ...newSubj, total_lectures: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Лаб. на 1 подгр. (пар)</label>
                  <input
                    type="number"
                    value={newSubj.total_labs}
                    onChange={(e) => setNewSubj({ ...newSubj, total_labs: e.target.value })}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
                  Отмена
                </button>
                <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg">
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isStudentModalOpen && activeGradeSubject && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
            <h3 className="text-lg font-bold mb-2">Добавить студентов в {activeGradeSubject.group_name}</h3>
            <form onSubmit={handleAddBulkStudents} className="space-y-3">
              {activeGradeSubject.has_subgroups && (
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Подгруппа</label>
                  <select
                    value={newStudentSubgroup}
                    onChange={(e) => setNewStudentSubgroup(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  >
                    <option value="1">1-я подгруппа</option>
                    <option value="2">2-я подгруппа</option>
                  </select>
                </div>
              )}
              <textarea
                rows="6"
                required
                placeholder="Вставьте список ФИО (каждый с новой строки)"
                value={bulkStudentsText}
                onChange={(e) => setBulkStudentsText(e.target.value)}
                className="w-full rounded-lg border border-slate-300 p-3 text-sm"
              />
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsStudentModalOpen(false)} className="px-4 py-2 text-sm text-slate-600">
                  Отмена
                </button>
                <button type="submit" className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-lg">
                  Добавить
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
