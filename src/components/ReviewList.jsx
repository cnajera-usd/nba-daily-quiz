import styles from './ReviewList.module.css'

export default function ReviewList({
  questions,
  answers,
  filter,
  onFilterChange,
  openSet,
  onToggle,
}) {
  if (!questions?.length || !answers?.length) return null

  const items = questions.map((q, i) => ({
    q,
    number: i + 1,
    answer: answers[i],
  }))

  const missedCount = items.filter(item => item.answer && !item.answer.correct).length
  const shown =
    filter === 'missed'
      ? items.filter(item => item.answer && !item.answer.correct)
      : items

  return (
    <section className={styles.wrap}>
      <div className={styles.header}>
        <h2 className={styles.title}>Review answers</h2>
        <div className={styles.toggle}>
          <button
            className={filter === 'all' ? styles.toggleActive : styles.toggleBtn}
            onClick={() => onFilterChange('all')}
          >
            All ({items.length})
          </button>
          <button
            className={filter === 'missed' ? styles.toggleActive : styles.toggleBtn}
            onClick={() => onFilterChange('missed')}
          >
            Missed ({missedCount})
          </button>
        </div>
      </div>

      {shown.length === 0 && (
        <p className={styles.empty}>Perfect score. Nothing missed!</p>
      )}

      {shown.map(({ q, number, answer }) => {
        const isOpen = openSet.has(number)
        const isRight = !!answer?.correct

        return (
          <div
            key={q.id ?? number}
            id={`review-q-${number}`}
            className={`${styles.card} ${isRight ? styles.cardRight : styles.cardWrong} ${isOpen ? styles.cardOpen : ''}`}
          >
            <button
              type="button"
              className={styles.rowBtn}
              onClick={() => onToggle(number)}
              aria-expanded={isOpen}
              aria-controls={`review-body-${number}`}
            >
              <span className={styles.rowNum}>{number}</span>

              <span className={styles.rowMain}>
                <span className={styles.category}>{q.category}</span>
                <span className={isOpen ? styles.questionFull : styles.questionPreview}>
                  {q.question}
                </span>
              </span>

              <span
                className={isRight ? styles.right : styles.wrong}
                role="img"
                aria-label={isRight ? 'Correct' : 'Missed'}
              >
                {isRight ? '✓' : '✗'}
              </span>
              <span className={styles.chevron} aria-hidden="true" />
            </button>

            {isOpen && (
              <div id={`review-body-${number}`} className={styles.body}>
                <ul className={styles.options}>
                  {q.options.map((opt, idx) => {
                    const isCorrect = idx === q.answerIndex
                    const isYourPick = idx === answer?.selected
                    let className = styles.option
                    if (isCorrect) className = styles.optionCorrect
                    else if (isYourPick) className = styles.optionWrong

                    return (
                      <li key={idx} className={className}>
                        <span className={styles.optionText}>
                          {opt}
                          {q.options_details?.[idx] && (
                            <span className={styles.detail}> — {q.options_details[idx]}</span>
                          )}
                        </span>
                        {isYourPick && <span className={styles.tag}>Your answer</span>}
                        {isCorrect && !isYourPick && <span className={styles.tag}>Correct</span>}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}
          </div>
        )
      })}
    </section>
  )
}