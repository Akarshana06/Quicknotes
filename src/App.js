import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Save, X } from 'lucide-react';
import './App.css';

export default function QuickNotes() {
  const [notes, setNotes] = useState([]);
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  // Load notes from localStorage when app starts
  useEffect(() => {
    const savedNotes = localStorage.getItem('quicknotes');
    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage whenever notes change
  useEffect(() => {
    localStorage.setItem('quicknotes', JSON.stringify(notes));
  }, [notes]);

  // Event Handler: Add a new note
  const handleAddNote = () => {
    if (newNote.trim() === '') return;
    
    const note = {
      id: Date.now(),
      text: newNote,
      createdAt: new Date().toLocaleString()
    };
    
    setNotes([note, ...notes]);
    setNewNote('');
  };

  // Event Handler: Delete a note
  const handleDeleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id));
  };

  // Event Handler: Start editing a note
  const handleStartEdit = (note) => {
    setEditingId(note.id);
    setEditingText(note.text);
  };

  // Event Handler: Save edited note
  const handleSaveEdit = () => {
    setNotes(notes.map(note => 
      note.id === editingId 
        ? { ...note, text: editingText }
        : note
    ));
    setEditingId(null);
    setEditingText('');
  };

  // Event Handler: Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditingText('');
  };

  // Event Handler: Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAddNote();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">📝 QuickNotes</h1>
          <p className="text-gray-600">Your simple note-taking companion</p>
        </div>

        {/* Add Note Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Write your note here..."
            className="w-full p-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
            rows="4"
          />
          <button
            onClick={handleAddNote}
            className="mt-3 bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
          >
            Add Note
          </button>
        </div>

        {/* Notes List */}
        <div className="space-y-4">
          {notes.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center text-gray-500">
              No notes yet. Start writing! ✍️
            </div>
          ) : (
            notes.map(note => (
              <div key={note.id} className="bg-white rounded-lg shadow-lg p-6">
                {editingId === note.id ? (
                  // Editing Mode
                  <div>
                    <textarea
                      value={editingText}
                      onChange={(e) => setEditingText(e.target.value)}
                      className="w-full p-3 border-2 border-purple-300 rounded-lg focus:border-purple-500 focus:outline-none resize-none"
                      rows="4"
                    />
                    <div className="flex gap-2 mt-3">
                      <button
                        onClick={handleSaveEdit}
                        className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <Save size={16} />
                        Save
                      </button>
                      <button
                        onClick={handleCancelEdit}
                        className="flex items-center gap-2 bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                      >
                        <X size={16} />
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div>
                    <p className="text-gray-800 mb-3 whitespace-pre-wrap">{note.text}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-500">{note.createdAt}</span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleStartEdit(note)}
                          className="flex items-center gap-1 bg-blue-500 text-white px-3 py-1 rounded-lg hover:bg-blue-600 transition-colors text-sm"
                        >
                          <Edit2 size={14} />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note.id)}
                          className="flex items-center gap-1 bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition-colors text-sm"
                        >
                          <Trash2 size={14} />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}