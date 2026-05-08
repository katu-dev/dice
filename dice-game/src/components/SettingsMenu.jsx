import { useState } from 'react'
import { MdSettings, MdClose } from 'react-icons/md'

export default function SettingsMenu({ showAdvanced, onToggleAdvanced }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Gear button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 right-4 w-10 h-10 bg-gray-700 hover:bg-gray-600 rounded-full flex items-center justify-center text-gray-300 transition-colors z-40 shadow-lg"
        aria-label="Settings"
      >
        <MdSettings size={20} />
      </button>

      {/* Modal overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          onClick={() => setOpen(false)}
        >
          <div
            className="bg-gray-800 rounded-xl p-6 w-80 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-bold uppercase tracking-widest text-sm">Settings</h2>
              <button
                onClick={() => setOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
                aria-label="Close"
              >
                <MdClose size={20} />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showAdvanced}
                  onChange={(e) => onToggleAdvanced(e.target.checked)}
                  className="w-5 h-5 accent-yellow-500"
                />
                <span className="text-gray-300 text-sm">Show advanced dice information</span>
              </label>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
