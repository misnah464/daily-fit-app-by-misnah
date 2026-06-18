import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, Clock, Edit2, Play, Flame, Search, ChevronDown, ChevronUp, Star, HelpCircle, AudioLines } from 'lucide-react';
import { Task } from '../types';

interface ScheduleViewProps {
  tasks: Task[];
  onToggleTask: (taskId: string) => void;
  onUpdateTaskNotes: (taskId: string, notes: string) => void;
  currentSimulatedHour: number;
  currentSimulatedMinute: number;
}

export const ScheduleView: React.FC<ScheduleViewProps> = ({
  tasks,
  onToggleTask,
  onUpdateTaskNotes,
  currentSimulatedHour,
  currentSimulatedMinute,
}) => {
  const [activeNotesId, setActiveNotesId] = useState<string | null>(null);
  const [editingNotesText, setEditingNotesText] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  
  // Sections filter tabs
  const [activeSectionFilter, setActiveSectionFilter] = useState<'all' | 'morning' | 'nap' | 'afternoon' | 'evening' | 'learning' | 'night'>('all');

  const getSectionTitle = (sec: string) => {
    switch (sec) {
      case 'morning': return '☀️ Morning Routine';
      case 'nap': return '💤 Nap Time';
      case 'afternoon': return '🌤️ Afternoon Routine';
      case 'evening': return '🌆 Evening Routine';
      case 'learning': return '📚 Learning Routine';
      case 'night': return '🌙 Night Routine';
      default: return 'Routine checklist';
    }
  };

  const isOverdue = (task: Task) => {
    if (task.completed) return false;
    // Simple verification against simulated hours
    if (currentSimulatedHour > task.hour) return true;
    if (currentSimulatedHour === task.hour && currentSimulatedMinute > task.minute) return true;
    return false;
  };

  // Filter tasks based on search and selected section tab
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (task.notes && task.notes.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSection = activeSectionFilter === 'all' || task.section === activeSectionFilter;
    return matchesSearch && matchesSection;
  });

  const handleNotesEditStart = (task: Task) => {
    setActiveNotesId(task.id);
    setEditingNotesText(task.notes || "");
  };

  const handleNotesSave = (taskId: string) => {
    onUpdateTaskNotes(taskId, editingNotesText);
    setActiveNotesId(null);
  };

  // Synthetic voices player
  const triggerVoiceReminder = (task: Task) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = `Misnah, it is time for your task: ${task.name}. Stay structured and get fit!`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 1.1;
      utterance.rate = 1.05;
      window.speechSynthesis.speak(utterance);
    } else {
      // Audio synth fallbacks
      try {
        const AudioContextClass = (window as any).AudioContext || (window as any).webkitAudioContext;
        const audioCtx = new AudioContextClass();
        const osc = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        osc.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      } catch (err) {
        console.warn("Speech Synthesis not fully compatible inside frame.");
      }
    }
  };

  return (
    <div className="p-4 flex flex-col gap-4 text-white bg-black h-full select-none">
      
      {/* Tracker Headers */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Daily Routines</h2>
          <p className="text-xs text-gray-500 mt-0.5">Misnah's timed schedule actions</p>
        </div>
        <div className="text-right">
          <span className="text-[10px] font-mono uppercase tracking-widest text-[#93C572]">Total Progress</span>
          <div className="text-sm font-black text-white">
            {tasks.filter(t => t.completed).length} / {tasks.length} Done
          </div>
        </div>
      </div>

      {/* Routine Quick Tabs Scrollable */}
      <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
        {(['all', 'morning', 'nap', 'afternoon', 'evening', 'learning', 'night'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveSectionFilter(tab)}
            className={`py-1.5 px-3 rounded-xl text-xs font-semibold whitespace-nowrap border capitalize transition-all duration-300 ${
              activeSectionFilter === tab
                ? 'bg-[#93C572] text-black border-[#93C572]'
                : 'bg-zinc-950/40 text-gray-400 border-white/5 hover:text-white'
            }`}
          >
            {tab === 'all' ? 'All' : tab}
          </button>
        ))}
      </div>

      {/* Checklist Search Module */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <Search className="h-4 w-4 text-gray-500" />
        </span>
        <input
          type="text"
          placeholder="Filter routines & tasks..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-4 py-2.5 bg-zinc-950/60 border border-white/5 rounded-2xl text-xs focus:outline-none focus:border-[#93C572]/40 transition text-white placeholder-gray-500 font-sans"
        />
      </div>

      {/* Task List Grid Canvas */}
      <div className="flex-1 flex flex-col gap-3 overflow-y-auto">
        {filteredTasks.length === 0 ? (
          <div className="py-12 text-center text-gray-500 italic text-xs font-sans">
            No routines matching search filters.
          </div>
        ) : (
          filteredTasks.map((task) => {
            const isTaskOverdue = isOverdue(task);
            return (
              <div
                key={task.id}
                className={`p-4 rounded-2xl transition-all duration-300 border flex flex-col gap-3 relative ${
                  task.completed
                    ? 'bg-zinc-955/20 border-white/5 opacity-80'
                    : isTaskOverdue
                    ? 'bg-red-500/5 border-red-500/20 shadow-[inset_0_0_10px_rgba(239,68,68,0.1)]'
                    : 'bg-zinc-950/60 border-white/10'
                }`}
              >
                {/* Checklist Main Node row */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    {/* Customizable Checklist Box with Done Badge */}
                    <button
                      id={`chk-${task.id}`}
                      onClick={() => onToggleTask(task.id)}
                      className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all mt-0.5 ${
                        task.completed
                          ? 'bg-[#93C572] border-[#93C572] text-black'
                          : isTaskOverdue
                          ? 'border-red-500/60 hover:bg-red-500/10'
                          : 'border-zinc-550 hover:border-[#93C572]'
                      }`}
                      title={task.completed ? "Mark as Incomplete" : "Mark as Done"}
                    >
                      {task.completed && <Check className="w-3.5 h-3.5 stroke-[4px]" />}
                    </button>

                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-xs font-bold leading-snug font-sans ${
                            task.completed ? 'line-through text-gray-500' : 'text-gray-200'
                          }`}
                        >
                          {task.name}
                        </span>

                        {/* Overdue/Urgent badge pill */}
                        {isTaskOverdue && (
                          <span className="bg-red-500/20 text-red-400 border border-red-500/20 text-[9px] font-mono font-black py-0.5 px-2 rounded-full uppercase tracking-wider animate-pulse">
                            OVERDUE
                          </span>
                        )}

                        {/* Optional Mandatory routines indicator */}
                        {task.isMandatory && (
                          <span className="bg-sky-500/10 text-cyan-400 border border-cyan-500/20 text-[8px] font-mono py-0.5 px-1.5 rounded-md uppercase font-bold">
                            MANDATORY
                          </span>
                        )}
                      </div>

                      {/* Details Segment */}
                      <div className="flex items-center gap-2 mt-1 flex-wrap text-[10px] font-mono text-gray-500">
                        <span className="flex items-center gap-1 text-gray-400">
                          <Clock className="w-3 h-3 text-[#93C572]" /> {task.time}
                        </span>

                        <span className="px-1.5 py-0.5 rounded bg-zinc-900 border border-white/5 capitalize text-gray-400">
                          Category: {task.category}
                        </span>

                        {task.streak > 0 && (
                          <span className="flex items-center gap-0.5 text-orange-400 font-bold" title="Routine Streak Counter">
                            <Flame className="w-3 h-3 fill-orange-400/25" /> {task.streak}d streak
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions right side of routine */}
                  <div className="flex items-center gap-1">
                    {/* Simulated Voice alert speaker trigger */}
                    <button
                      onClick={() => triggerVoiceReminder(task)}
                      className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-gray-400 hover:text-[#93C572] transition active:scale-95"
                      title="Trigger Simulated Voice Alarm"
                    >
                      <AudioLines className="w-3.5 h-3.5" />
                    </button>

                    {/* Quick Done button requested explicitly */}
                    <button
                      id={`btn-done-${task.id}`}
                      onClick={() => onToggleTask(task.id)}
                      className={`text-[10px] font-mono font-bold px-2 py-1 rounded-md transition-all active:scale-95 ${
                        task.completed
                          ? 'bg-zinc-900 text-gray-500 border border-white/5'
                          : 'bg-[#93C572]/15 text-[#93C572] border border-[#93C572]/30 hover:bg-[#93C572]/20'
                      }`}
                    >
                      {task.completed ? 'Undo' : 'Done'}
                    </button>
                  </div>
                </div>

                {/* Optional Completion timestamp line */}
                {task.completed && task.completedAt && (
                  <div className="text-[10px] text-zinc-500 font-mono italic pl-8">
                    ✓ Completed at: {task.completedAt}
                  </div>
                )}

                {/* Expandable Notes Section */}
                <div className="pl-8 border-t border-white/5 pt-2 flex flex-col gap-2">
                  <div className="flex justify-between items-center text-[10px] text-gray-500">
                    <span className="italic truncate max-w-[200px]">
                      Notes: {task.notes || <span className="text-zinc-600 font-sans">No coaching notes added yet.</span>}
                    </span>
                    <button
                      onClick={() => handleNotesEditStart(task)}
                      className="text-gray-400 hover:text-white flex items-center gap-1"
                    >
                      <Edit2 className="w-2.5 h-2.5" /> Edit
                    </button>
                  </div>

                  {activeNotesId === task.id && (
                    <div className="mt-1 bg-zinc-950 p-2 rounded-xl border border-white/10 flex gap-2">
                      <input
                        type="text"
                        value={editingNotesText}
                        onChange={(e) => setEditingNotesText(e.target.value)}
                        placeholder="Add reflections or checklists..."
                        className="flex-1 bg-transparent text-xs text-white focus:outline-none font-sans"
                      />
                      <button
                        onClick={() => handleNotesSave(task.id)}
                        className="bg-[#93C572] text-black text-[10px] font-bold px-2 py-1 rounded-md active:scale-95 transition"
                      >
                        Save
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
