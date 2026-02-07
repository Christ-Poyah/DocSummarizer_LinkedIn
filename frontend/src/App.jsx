import { useState } from 'react'
import DocumentUpload from './components/DocumentUpload'
import DocumentPreview from './components/DocumentPreview'
import AnalysisResults from './components/AnalysisResults'
import LoadingSpinner from './components/LoadingSpinner'

function App() {
    const [selectedFile, setSelectedFile] = useState(null)
    const [previewUrl, setPreviewUrl] = useState(null)
    const [analysisResult, setAnalysisResult] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [summaryLevel, setSummaryLevel] = useState('medium')

    const handleFileSelect = (file) => {
        setSelectedFile(file)
        setAnalysisResult(null)
        setError(null)

        // Create preview URL
        if (file) {
            const url = URL.createObjectURL(file)
            setPreviewUrl(url)
        } else {
            setPreviewUrl(null)
        }
    }

    const handleAnalyze = async () => {
        if (!selectedFile) return

        setIsLoading(true)
        setError(null)
        setAnalysisResult(null)

        try {
            const formData = new FormData()
            formData.append('file', selectedFile)

            const response = await fetch('/api/analyze', {
                method: 'POST',
                body: formData,
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.detail || 'Une erreur est survenue lors de l\'analyse')
            }

            const result = await response.json()
            setAnalysisResult(result)
        } catch (err) {
            setError(err.message || 'Erreur de connexion au serveur')
        } finally {
            setIsLoading(false)
        }
    }

    const handleReset = () => {
        setSelectedFile(null)
        setPreviewUrl(null)
        setAnalysisResult(null)
        setError(null)
    }

    return (
        <div className="min-h-screen bg-[#fcfcfd]">
            {/* Navigation Header */}
            <header className="w-full bg-white border-b border-slate-100 py-4 px-6 md:px-12 flex items-center justify-between shadow-sm sticky top-0 z-50">
                <div className="flex items-center gap-2 cursor-pointer" onClick={handleReset}>
                    <div className="bg-primary-600 p-1.5 rounded-lg shadow-sm">
                        <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                    </div>
                    <span className="text-xl font-extrabold text-[#111827] tracking-tight">DocSummarizer AI</span>
                </div>

                <div className="flex items-center gap-4 md:gap-8">
                    <nav className="hidden md:flex items-center gap-6">
                        <a href="#" className="text-slate-500 hover:text-primary-600 transition-colors font-semibold text-sm">Facturation</a>
                        <a href="#" className="text-slate-500 hover:text-primary-600 transition-colors font-semibold text-sm">Confidentialités</a>
                    </nav>

                    <div className="h-6 w-px bg-slate-200 hidden md:block"></div>

                    <div className="flex items-center gap-3 pl-2">
                        <div className="flex flex-col items-end hidden sm:flex">
                            <span className="text-sm font-bold text-slate-900 leading-tight">Poyah</span>
                            <span className="text-[11px] font-medium text-slate-400">Plan Premium</span>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-primary-700 p-[2px] shadow-sm cursor-pointer hover:shadow-md transition-all">
                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                                <img
                                    src={`https://ui-avatars.com/api/?name=Poyah&background=2563eb&color=fff&bold=true`}
                                    alt="User Avatar"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="pt-20 pb-12 text-center px-4">
                <h1 className="text-5xl md:text-6xl font-extrabold text-[#111827] mb-6 tracking-tight">
                    Résumez vos documents avec l'IA
                </h1>
                <p className="text-lg md:text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
                    Gagnez du temps en extrayant l'essentiel de vos fichiers instantanément
                    <br className="hidden md:block" />
                    grâce à notre technologie de résumé intelligente.
                </p>
            </section>

            {/* Main Content */}
            <main className="max-w-[1400px] mx-auto px-4 pb-20 w-full">
                {!analysisResult && !isLoading ? (
                    /* Initial State - Centered Upload Card */
                    <div className="flex flex-col items-center">
                        <div className="w-full max-w-4xl bg-white rounded-[32px] p-10 md:p-16 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] mb-12">
                            <DocumentUpload
                                onFileSelect={handleFileSelect}
                                selectedFile={selectedFile}
                                onAnalyze={handleAnalyze}
                                onReset={handleReset}
                                isLoading={isLoading}
                                summaryLevel={summaryLevel}
                                setSummaryLevel={setSummaryLevel}
                            />

                            {/* Supported Formats inside the card */}
                            <div className="mt-16 pt-8 border-t border-slate-100">
                                <p className="text-center text-[10px] font-bold text-slate-400 tracking-widest uppercase mb-8">
                                    Formats supportés
                                </p>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div className="bg-[#f8fafc] rounded-2xl p-6 flex items-center justify-center gap-3 hover:bg-[#f1f5f9] transition-colors group">
                                        <div className="bg-red-50 p-2 rounded-lg group-hover:bg-red-100 transition-colors">
                                            <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                                                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4zM7 18V13h3V12h-3v-1h3V10H6v8h1zM11 18h1.5c.8 0 1.5-.7 1.5-1.5v-2c0-.8-.7-1.5-1.5-1.5H11v5zm1.5-3.5v2h-1.1v-2h1.1zM17.5 13H16v1.4h1.4v1H16V18h-1V12h2.5v1z" />
                                            </svg>
                                        </div>
                                        <span className="font-bold text-slate-700">PDF</span>
                                    </div>
                                    <div className="bg-[#f8fafc] rounded-2xl p-6 flex items-center justify-center gap-3 hover:bg-[#f1f5f9] transition-colors group">
                                        <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <span className="font-bold text-slate-700">JPG</span>
                                    </div>
                                    <div className="bg-[#f8fafc] rounded-2xl p-6 flex items-center justify-center gap-3 hover:bg-[#f1f5f9] transition-colors group">
                                        <div className="bg-green-50 p-2 rounded-lg group-hover:bg-green-100 transition-colors">
                                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <span className="font-bold text-slate-700">PNG</span>
                                    </div>
                                </div>
                            </div>
                        </div>


                        {/* Feature Highlights (Sub-footer) */}
                        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-slate-400 font-bold text-sm">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                                <span>100% Sécurisé</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                </svg>
                                <span>Analyse instantanée</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                                </svg>
                                <span>Propulsé par IA</span>
                            </div>
                        </div>
                    </div>
                ) : (
                    /* Analyzing or Results State */
                    <div className="w-full animate-slide-up">
                        {isLoading ? (
                            <div className="max-w-xl mx-auto glass rounded-[32px] p-16 shadow-xl text-center">
                                <div className="relative mb-10">
                                    <div className="w-24 h-24 mx-auto rounded-full bg-primary-100 flex items-center justify-center pulse-ring">
                                        <svg className="w-12 h-12 text-primary-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                        </svg>
                                    </div>
                                </div>
                                <h3 className="text-2xl font-extrabold text-[#111827] mb-3">Résumé en cours</h3>
                                <p className="text-slate-500 font-medium mb-12">L'IA parcourt votre document pour en extraire l'essentiel...</p>
                                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-primary-600 rounded-full loading-shimmer"></div>
                                </div>
                            </div>
                        ) : analysisResult ? (
                            <AnalysisResults
                                result={analysisResult}
                                onRetry={handleReset}
                            />
                        ) : error ? (
                            <div className="max-w-xl mx-auto glass rounded-[32px] p-12 shadow-xl border-l-8 border-red-500">
                                <div className="flex items-start gap-6">
                                    <div className="w-14 h-14 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                                        <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-red-900 mb-2">Erreur lors du résumé</h3>
                                        <p className="text-red-700 font-medium mb-6">{error}</p>
                                        <button
                                            onClick={handleReset}
                                            className="px-6 py-2 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
                                        >
                                            Réessayer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ) : null}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="w-full bg-white border-t border-slate-100 py-8 px-6 md:px-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-slate-400 text-sm font-medium">
                        © 2024 DocAnalyzer AI. Tous droits réservés.
                    </div>
                    <div className="flex items-center gap-8 text-slate-400 text-sm font-medium">
                        <a href="#" className="hover:text-slate-600 transition-colors">Politique de confidentialité</a>
                        <a href="#" className="hover:text-slate-600 transition-colors">Conditions d'utilisation</a>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default App
