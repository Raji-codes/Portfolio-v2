import { motion } from 'motion/react';
import { Edit3, Eye, Save } from 'lucide-react';
import { useEdit } from '../context/EditContext';

export default function EditToggle() {
  const { isEditMode, setIsEditMode, isAdmin } = useEdit();

  if (!isAdmin) return null;

  return (
    <div className="fixed bottom-8 right-8 z-[100] flex flex-col gap-4">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsEditMode(!isEditMode)}
        className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium shadow-2xl transition-all ${
          isEditMode 
            ? 'bg-zinc-100 text-zinc-950' 
            : 'bg-zinc-800 text-zinc-100 border border-zinc-700'
        }`}
      >
        {isEditMode ? (
          <>
            <Eye size={18} />
            <span>Preview Mode</span>
          </>
        ) : (
          <>
            <Edit3 size={18} />
            <span>Edit Mode</span>
          </>
        )}
      </motion.button>
      
      {isEditMode && (
        <p className="text-[10px] font-mono text-zinc-500 text-center uppercase tracking-widest bg-black/50 backdrop-blur-sm py-1 rounded">
          Changes save automatically
        </p>
      )}
    </div>
  );
}
