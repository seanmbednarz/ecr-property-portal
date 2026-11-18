import { useRef, useState } from 'react';
import { Upload } from 'lucide-react';

// A click-or-drag upload target. Files that don't match `accept` are dropped
// silently (with a short notice) so a stray .docx can't land in the brochure
// slot or a PDF in the photo gallery.

function matchesAccept(file: File, accept: string): boolean {
  if (!accept) return true;
  const name = file.name.toLowerCase();
  const type = (file.type || '').toLowerCase();
  return accept.split(',').map(s => s.trim().toLowerCase()).filter(Boolean).some(rule => {
    if (rule.startsWith('.')) return name.endsWith(rule);
    if (rule.endsWith('/*')) return type.startsWith(rule.slice(0, -1));
    return type === rule;
  });
}

export default function FileDropZone({
  accept,
  multiple = false,
  onFiles,
  label,
  hint,
  disabled = false,
  compact = false,
}: {
  accept: string;
  multiple?: boolean;
  onFiles: (files: File[]) => void;
  label: string;
  hint?: string;
  disabled?: boolean;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  // Counter rather than a boolean: dragenter/dragleave fire for every child
  // element, so a boolean flickers off while the cursor is still inside.
  const depth = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [rejected, setRejected] = useState('');

  function take(list: FileList | null) {
    const all = Array.from(list ?? []);
    if (!all.length) return;
    const ok = all.filter(f => matchesAccept(f, accept));
    const picked = multiple ? ok : ok.slice(0, 1);
    const skipped = all.length - ok.length;
    setRejected(skipped > 0 ? `${skipped} file${skipped !== 1 ? 's' : ''} skipped — wrong file type` : '');
    if (picked.length) onFiles(picked);
  }

  const active = dragging && !disabled;

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        className="hidden"
        onChange={e => { take(e.target.files); e.target.value = ''; }}
      />
      <button
        type="button"
        disabled={disabled}
        onClick={() => inputRef.current?.click()}
        onDragEnter={e => { e.preventDefault(); depth.current += 1; setDragging(true); }}
        onDragOver={e => { e.preventDefault(); e.dataTransfer.dropEffect = disabled ? 'none' : 'copy'; }}
        onDragLeave={() => { depth.current = Math.max(0, depth.current - 1); if (depth.current === 0) setDragging(false); }}
        onDrop={e => {
          e.preventDefault();
          depth.current = 0;
          setDragging(false);
          if (!disabled) take(e.dataTransfer.files);
        }}
        className={`w-full flex flex-col items-center justify-center gap-1 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${compact ? 'py-2.5' : 'py-4'}`}
        style={{
          border: `1.5px dashed ${active ? '#d41f27' : '#c8c3b8'}`,
          backgroundColor: active ? 'rgba(212,31,39,0.05)' : '#f7f5f1',
          color: active ? '#d41f27' : '#3a4a47',
        }}
      >
        <span className="flex items-center gap-1.5 text-xs font-semibold pointer-events-none">
          <Upload className="w-3.5 h-3.5" />
          {active ? 'Drop to upload' : label}
        </span>
        {hint && !active && (
          <span className="text-[11px] pointer-events-none" style={{ color: '#9aaba8' }}>{hint}</span>
        )}
      </button>
      {rejected && <p className="text-xs mt-1" style={{ color: '#d41f27' }}>{rejected}</p>}
    </div>
  );
}
