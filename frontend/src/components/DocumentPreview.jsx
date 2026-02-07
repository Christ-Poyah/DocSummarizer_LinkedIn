export default function DocumentPreview({ file, previewUrl }) {
    if (!file || !previewUrl) return null

    const isPDF = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')
    const isImage = file.type.startsWith('image/') ||
        ['jpg', 'jpeg', 'png'].includes(file.name.split('.').pop()?.toLowerCase())

    return (
        <div className="relative">
            {isPDF ? (
                <div className="w-full h-[400px] rounded-lg overflow-hidden bg-slate-100">
                    <embed
                        src={previewUrl}
                        type="application/pdf"
                        className="w-full h-full"
                    />
                    {/* Fallback for browsers that don't support embed */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-100 pointer-events-none opacity-0">
                        <div className="text-center">
                            <svg className="w-16 h-16 text-red-500 mx-auto mb-4" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 2l5 5h-5V4z" />
                            </svg>
                            <p className="text-slate-600 font-medium">{file.name}</p>
                            <p className="text-slate-500 text-sm mt-1">PDF Document</p>
                        </div>
                    </div>
                </div>
            ) : isImage ? (
                <div className="relative w-full rounded-lg overflow-hidden bg-slate-100">
                    <img
                        src={previewUrl}
                        alt="Aperçu du document"
                        className="w-full max-h-[400px] object-contain"
                    />
                </div>
            ) : (
                <div className="w-full h-[200px] rounded-lg bg-slate-100 flex items-center justify-center">
                    <div className="text-center">
                        <svg className="w-16 h-16 text-slate-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <p className="text-slate-600 font-medium">{file.name}</p>
                    </div>
                </div>
            )}

            {/* File info overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/50 to-transparent">
                <p className="text-white text-sm font-medium truncate">{file.name}</p>
            </div>
        </div>
    )
}
