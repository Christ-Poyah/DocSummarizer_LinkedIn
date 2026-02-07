const TYPE_BADGES = {
    contrat: { label: 'Contrat', class: 'badge-contrat' },
    facture: { label: 'Facture', class: 'badge-facture' },
    rapport: { label: 'Rapport', class: 'badge-rapport' },
    cours: { label: 'Cours', class: 'badge-cours' },
    autre: { label: 'Autre', class: 'badge-autre' },
}

const TYPE_ICONS = {
    contrat: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    ),
    facture: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
    ),
    rapport: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
    ),
    cours: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
    ),
    autre: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
    ),
}

function InfoSection({ title, icon, children }) {
    return (
        <div className="space-y-3">
            <h4 className="font-semibold text-slate-700 flex items-center gap-2">
                {icon}
                {title}
            </h4>
            {children}
        </div>
    )
}

function InfoItem({ label, value }) {
    if (!value || (Array.isArray(value) && value.length === 0)) return null

    return (
        <div className="flex gap-2">
            <span className="text-slate-500 text-sm min-w-[120px]">{label}:</span>
            <span className="text-slate-700 text-sm">
                {Array.isArray(value) ? value.join(', ') : value}
            </span>
        </div>
    )
}


export default function AnalysisResults({ result, onRetry }) {
    if (!result) return null

    return (
        <div className="space-y-12 animate-slide-up max-w-7xl mx-auto w-full px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
                {/* 1. Résumé Card */}
                <div className="glass rounded-[40px] p-10 lg:p-12 shadow-2xl flex flex-col bg-white border border-slate-100 transition-all hover:shadow-primary-100/20 hover:-translate-y-1">
                    <div className="flex items-center gap-5 mb-10">
                        <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center shadow-inner">
                            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-[#111827] tracking-tight">Résumé</h2>
                            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-0.5">Synthèse du document</p>
                        </div>
                    </div>
                    <div className="prose prose-slate max-w-none">
                        <p className="text-slate-600 leading-relaxed text-xl font-medium whitespace-pre-line">
                            {result.summary}
                        </p>
                    </div>
                </div>

                {/* 2. Points Clés Card */}
                <div className="glass rounded-[40px] p-10 lg:p-12 shadow-2xl flex flex-col bg-white border border-slate-100 transition-all hover:shadow-primary-100/20 hover:-translate-y-1">
                    <div className="flex items-center gap-5 mb-10">
                        <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center shadow-inner">
                            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-[#111827] tracking-tight">Points Clés</h2>
                            <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-0.5">Informations essentielles</p>
                        </div>
                    </div>
                    <div className="space-y-5 flex-1">
                        {result.key_points && result.key_points.map((point, index) => (
                            <div key={index} className="group flex gap-5 p-5 bg-slate-50/50 hover:bg-white rounded-3xl border border-slate-100 items-start transition-all hover:shadow-lg hover:border-primary-100">
                                <span className="flex-shrink-0 w-10 h-10 rounded-2xl bg-white text-primary-600 flex items-center justify-center text-lg font-black shadow-sm border border-slate-100 group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-all">
                                    {index + 1}
                                </span>
                                <span className="text-slate-700 text-lg leading-relaxed font-semibold">{point}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Center Retry Button */}
            <div className="flex justify-center pt-10">
                <button
                    onClick={onRetry}
                    className="group flex items-center gap-4 px-14 py-6 bg-[#111827] hover:bg-black text-white font-black rounded-3xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5 active:scale-95 text-lg"
                >
                    <svg className="w-7 h-7 group-hover:rotate-180 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Nouveau résumé
                </button>
            </div>
        </div>
    )
}
