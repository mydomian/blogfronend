'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';

// Import extensions
import Color from '@tiptap/extension-color';
import Highlight from '@tiptap/extension-highlight';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import { TextStyle } from '@tiptap/extension-text-style'; 

// Icons
import { 
  FaBold, FaItalic, FaUnderline, FaStrikethrough, FaCode, 
  FaListOl, FaListUl, FaQuoteRight, FaHeading, 
  FaMinus, FaUndo, FaRedo, FaAlignLeft, FaAlignCenter, 
  FaAlignRight, FaAlignJustify, FaLink, FaUnlink, FaHighlighter, FaPalette
} from 'react-icons/fa';

const RichTextEditor = ({ content, onChange }) => {
  const editor = useEditor({
    extensions: [
      // FIX: Exclude link and underline from StarterKit to prevent duplicates
      StarterKit.configure({
        link: false,
        underline: false,
      }),
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-primary text-decoration-underline'
        }
      }),
    ],
    content: content,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      if (onChange) {
        onChange(editor.getHTML());
      }
    },
    editorProps: {
      attributes: {
        class: 'form-control',
        style: 'min-height: 250px; max-height: 500px; overflow-y: auto;'
      },
    },
  });

  if (!editor) {
    return null;
  }

  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href;
    const url = window.prompt('Enter URL:', previousUrl);

    if (url === null) return;
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
  };

  return (
    <div className="border rounded p-2 bg-white">
      {/* Toolbar */}
      <div className="d-flex flex-wrap gap-1 mb-2 pb-2 border-bottom">
        
        {/* Group 1: History */}
        <div className="btn-group me-2" role="group">
          <button type="button" onClick={() => editor.chain().focus().undo().run()} className="btn btn-sm btn-outline-secondary" title="Undo"><FaUndo /></button>
          <button type="button" onClick={() => editor.chain().focus().redo().run()} className="btn btn-sm btn-outline-secondary" title="Redo"><FaRedo /></button>
        </div>

        {/* Group 2: Text Format */}
        <div className="btn-group me-2" role="group">
          <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('bold') ? 'active' : ''}`}><FaBold /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('italic') ? 'active' : ''}`}><FaItalic /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('underline') ? 'active' : ''}`}><FaUnderline /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('strike') ? 'active' : ''}`}><FaStrikethrough /></button>
        </div>

        {/* Group 3: Colors */}
        <div className="btn-group me-2" role="group">
            <label className="btn btn-sm btn-outline-secondary mb-0" title="Text Color">
                <FaPalette />
                <input 
                    type="color" 
                    onInput={e => editor.chain().focus().setColor(e.target.value).run()}
                    value={editor.getAttributes('textStyle').color || '#000000'}
                    style={{ width: 0, height: 0, opacity: 0, position: 'absolute' }}
                />
            </label>
            <label className="btn btn-sm btn-outline-secondary mb-0" title="Highlight Color">
                <FaHighlighter />
                <input 
                    type="color" 
                    onInput={e => editor.chain().focus().toggleHighlight({ color: e.target.value }).run()}
                    value={editor.getAttributes('highlight').color || '#FFFF00'}
                    style={{ width: 0, height: 0, opacity: 0, position: 'absolute' }}
                />
            </label>
        </div>

        {/* Group 4: Headings */}
        <div className="btn-group me-2" role="group">
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('heading', { level: 1 }) ? 'active' : ''}`}>H1</button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('heading', { level: 2 }) ? 'active' : ''}`}>H2</button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('heading', { level: 3 }) ? 'active' : ''}`}>H3</button>
        </div>

        {/* Group 5: Alignment */}
        <div className="btn-group me-2" role="group">
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive({ textAlign: 'left' }) ? 'active' : ''}`}><FaAlignLeft /></button>
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive({ textAlign: 'center' }) ? 'active' : ''}`}><FaAlignCenter /></button>
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive({ textAlign: 'right' }) ? 'active' : ''}`}><FaAlignRight /></button>
          <button type="button" onClick={() => editor.chain().focus().setTextAlign('justify').run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive({ textAlign: 'justify' }) ? 'active' : ''}`}><FaAlignJustify /></button>
        </div>

        {/* Group 6: Lists & Blocks */}
        <div className="btn-group me-2" role="group">
          <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('bulletList') ? 'active' : ''}`}><FaListUl /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('orderedList') ? 'active' : ''}`}><FaListOl /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('blockquote') ? 'active' : ''}`}><FaQuoteRight /></button>
          <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={`btn btn-sm btn-outline-secondary ${editor.isActive('codeBlock') ? 'active' : ''}`}>Code</button>
          <button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()} className="btn btn-sm btn-outline-secondary"><FaMinus /></button>
        </div>

        {/* Group 7: Link */}
        <div className="btn-group" role="group">
          <button 
            type="button" 
            onClick={setLink} 
            className={`btn btn-sm btn-outline-secondary ${editor.isActive('link') ? 'active' : ''}`}
            title="Add Link"
          >
            <FaLink />
          </button>
          <button 
            type="button" 
            onClick={() => editor.chain().focus().unsetLink().run()} 
            className="btn btn-sm btn-outline-secondary"
            disabled={!editor.isActive('link')}
            title="Remove Link"
          >
            <FaUnlink />
          </button>
        </div>

      </div>

      {/* Editor Area */}
      <EditorContent editor={editor} />
    </div>
  );
};

export default RichTextEditor;