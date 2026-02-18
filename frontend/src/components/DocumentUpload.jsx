import { useRef, useState } from 'react'

const ACCEPTED_TYPES = {
    'application/pdf': '.pdf',
    'image/jpeg': '.jpg, .jpeg',
    'image/png': '.png',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx'
}

const ACCEPTED_EXTENSIONS = ['pdf', 'jpg', 'jpeg', 'png', 'docx']

export default function DocumentUpload({
    onFileSelect,
    selectedFile,
    onAnalyze,
    onReset,
    isLoading,
    summaryLevel,
    setSummaryLevel
}) {
    const fileInputRef = useRef(null)
    const [isDragging, setIsDragging] = useState(false)
    const [dragError, setDragError] = useState(null)

    const validateFile = (file) => {
        const extension = file.name.split('.').pop()?.toLowerCase()
        if (!ACCEPTED_EXTENSIONS.includes(extension)) {
            return `Format non supporté: .${extension}. Utilisez PDF, JPG, PNG ou DOCX.`
        }
        const maxSize = 10 * 1024 * 1024 // 10MB
        if (file.size > maxSize) {
            return 'Fichier trop volumineux. Maximum: 10MB.'
        }
        return null
    }

    const handleFile = (file) => {
        const error = validateFile(file)
        if (error) {
            setDragError(error)
            setTimeout(() => setDragError(null), 3000)
            return
        }
        setDragError(null)
        onFileSelect(file)
    }

    const handleDragOver = (e) => {
        e.preventDefault()
        setIsDragging(true)
    }

    const handleDragLeave = (e) => {
        e.preventDefault()
        setIsDragging(false)
    }

    const handleDrop = (e) => {
        e.preventDefault()
        setIsDragging(false)

        const file = e.dataTransfer.files[0]
        if (file) {
            handleFile(file)
        }
    }

    const handleInputChange = (e) => {
        const file = e.target.files?.[0]
        if (file) {
            handleFile(file)
        }
    }

    const handleClick = () => {
        fileInputRef.current?.click()
    }

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + ' B'
        if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB'
        return (bytes / (1024 * 1024)).toFixed(1) + ' MB'
    }

    const getFileIcon = (filename) => {
        const ext = filename.split('.').pop()?.toLowerCase()
        if (ext === 'pdf') {
            return (
                <svg className="w-8 h-8 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM8.5 13.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm7 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-3.5 0a1.5 1.5 0 110 3 1.5 1.5 0 010-3z" />
                </svg>
            )
        }
        if (ext === 'docx') {
            return (
                <svg className="w-8 h-8 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
            )
        }
        return (
            <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
        )
    }

    return (
        <div>
            {/* Hidden file input */}
            <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.docx"
                onChange={handleInputChange}
                className="hidden"
            />

            {/* Drop zone */}
            <div
                onClick={handleClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
          relative border-2 border-dashed rounded-[24px] p-12 text-center cursor-pointer
          transition-all duration-300 ease-out flex flex-col items-center
          ${isDragging
                        ? 'border-primary-500 bg-primary-50/50 scale-[1.01]'
                        : 'border-[#e2e8f0] bg-white'
                    }
          ${dragError ? 'border-red-400 bg-red-50' : ''}
        `}
            >
                {/* Upload icon circle */}
                <div className="w-16 h-16 bg-[#f8fafc] rounded-full flex items-center justify-center mb-8 shadow-sm">
                    <svg
                        className="w-8 h-8 text-primary-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                    </svg>
                </div>

                {/* Instructions */}
                <h3 className="text-[#111827] text-xl font-bold mb-3">
                    {isDragging ? 'Déposez le fichier ici' : 'Glissez-déposez vos fichiers ici'}
                </h3>
                <p className="text-slate-400 text-sm font-medium mb-10">
                    Ou cliquez pour parcourir votre ordinateur
                </p>

                {/* Main Action Button */}
                <button
                    className="bg-[#2563eb] hover:bg-[#1d4ed8] text-white px-10 py-4 rounded-xl font-bold text-base transition-all shadow-[0_4px_12px_rgba(37,99,235,0.2)] mb-4"
                >
                    Télécharger le document
                </button>

                {/* Error message */}
                {dragError && (
                    <div className="mt-4 text-red-600 text-sm font-bold">
                        {dragError}
                    </div>
                )}
            </div>

            {/* Selected file display & Actions */}
            {selectedFile && (
                <div className="mt-8 space-y-6 animate-slide-up">
                    <div className="p-5 bg-white rounded-2xl border border-slate-200 flex items-center gap-5 shadow-sm">
                        <div className="bg-slate-50 p-3 rounded-xl">
                            {getFileIcon(selectedFile.name)}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-slate-800 text-lg truncate">{selectedFile.name}</p>
                            <p className="text-sm font-semibold text-slate-400 uppercase tracking-wider">{formatFileSize(selectedFile.size)}</p>
                        </div>
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                onReset()
                            }}
                            className="p-3 hover:bg-red-50 hover:text-red-500 text-slate-400 rounded-xl transition-all"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                        </button>
                    </div>

                    {/* Action Bar */}
                    <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
                        {/* Primary Actions */}
                        <div className="flex items-center gap-3 w-full md:w-auto">
                            <button
                                onClick={onAnalyze}
                                disabled={isLoading}
                                className="flex-1 md:flex-none px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-black rounded-2xl shadow-xl hover:shadow-primary-200 transition-all active:scale-95 disabled:opacity-50 flex items-center justify-center gap-3 text-lg"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                Générer le résumé
                            </button>
                            <button
                                onClick={onReset}
                                disabled={isLoading}
                                className="px-6 py-4 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition-all active:scale-95 disabled:opacity-50 text-lg"
                            >
                                Effacer
                            </button>
                        </div>

                        {/* Summary Level Selection */}
                        <div className="flex items-center p-1.5 bg-slate-100 rounded-2xl w-full md:w-auto shadow-inner">
                            {[
                                { id: 'short', label: 'Court' },
                                { id: 'medium', label: 'Moyen' },
                                { id: 'long', label: 'Détaillé' }
                            ].map((level) => (
                                <button
                                    key={level.id}
                                    onClick={() => setSummaryLevel(level.id)}
                                    className={`
                                        px-6 py-3 rounded-xl font-bold text-sm transition-all
                                        ${summaryLevel === level.id
                                            ? 'bg-white text-primary-600 shadow-md transform scale-100'
                                            : 'text-slate-500 hover:text-slate-700'
                                        }
                                    `}
                                >
                                    {level.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
