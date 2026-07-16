function Question({ question, index, selectedOption, onSelect }) {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-4">
                <h2 className="text-lg font-bold text-slate-950">
                    {index + 1}. {question?.question}
                </h2>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
                    {question?.marks || 1} mark
                </span>
            </div>

            <div className="mt-5 space-y-3">
                {(question?.options || []).map((option, optionIndex) => (
                    <label
                        key={`${option}-${optionIndex}`}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
                            selectedOption === optionIndex
                                ? "border-blue-400 bg-blue-50"
                                : "border-slate-200 hover:border-blue-200 hover:bg-slate-50"
                        }`}
                    >
                        <input
                            type="radio"
                            name={`question-${index}`}
                            checked={selectedOption === optionIndex}
                            onChange={() => onSelect(index, optionIndex)}
                            className="h-4 w-4 accent-blue-600"
                        />
                        <span className="text-sm font-medium text-slate-700">{option}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}

export default Question;
