import { useState, useRef } from 'react';

export default function ImageUpload({ value = [], onChange, max = 5 }) {
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef(null);

  const files = Array.isArray(value) ? value : [];

  const addFiles = (fileList) => {
    if (!fileList?.length) return;
    const newFiles = Array.from(fileList).slice(0, max - files.length).filter((f) => f.type.startsWith('image/'));
    const newPreviews = newFiles.map((f) => ({ file: f, preview: URL.createObjectURL(f) }));
    onChange([...files, ...newPreviews]);
  };

  const remove = (index) => {
    const next = files.filter((_, i) => i !== index);
    if (files[index]?.preview) URL.revokeObjectURL(files[index].preview);
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <div
        className={`drop-zone border-2 border-dashed rounded-xl p-6 text-center transition ${dragOver ? 'drag-over' : 'border-slate-300 dark:border-slate-600'} bg-slate-50 dark:bg-slate-800/50`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => { e.preventDefault(); setDragOver(false); addFiles(e.dataTransfer.files); }}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }}
        />
        <svg className="mx-auto w-12 h-12 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Drag & drop images or click to upload ({files.length}/{max})
        </p>
      </div>
      {files.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {files.map((item, i) => (
            <div key={i} className="relative w-20 h-20 rounded-lg overflow-hidden border border-slate-200 dark:border-slate-600 group">
              <img src={item.preview || item.url} alt="" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); remove(i); }}
                className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
