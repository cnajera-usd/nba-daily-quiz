import { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '@/hooks/useQuiz'
import HelpModal from '../components/HelpModal'
import styles from './Quiz.module.css'
import SnowBurst from '../components/SnowBurst'

const LETTERS = ['A', 'B', 'C', 'D']

export default function Quiz() {
  const navigate = useNavigate()
  const [helpOpen, setHelpOpen] = useState(false)
  const transitioning = useRef(false)
  const [burstKey, setBurstKey] = useState(0)
  const {
    currentQuestion,
    currentIndex,
    answers,
    status,
    loading,
    hasAnswered,
    startQuiz,
    submitAnswer,
    nextQuestion,
    problem,
  } = useQuiz()

  // Auto-start and handle navigation
  useEffect(() => {
    if (status === 'idle') startQuiz()
    if (status === 'finished') navigate('/results')
  }, [status, startQuiz, navigate])

  // No quiz today, or the request failed
  if (problem) {
    const isEmpty = problem === 'empty'
    return (
      <div className={styles.shell}>
        <div className={styles.message}>
          <div className={styles.messageTitle}>
            {isEmpty ? "Today's quiz isn't ready yet" : "Couldn't load today's quiz"}
          </div>
          <p className={styles.messageText}>
            {isEmpty
              ? 'A new quiz goes live every day at midnight Pacific. Check back soon!'
              : 'Something went wrong on our end. Please try again in a moment.'}
          </p>
          <button
            className={styles.messageBtn}
            onClick={() => (isEmpty ? navigate('/') : window.location.reload())}
          >
            {isEmpty ? '← Back to Home' : 'Try again'}
          </button>
        </div>
      </div>
    )
  }

  // Still loading
  if (loading || !currentQuestion) {
    return (
      <div className={styles.loading}>
        <div className={styles.loadingDot} />
        <div className={styles.loadingDot} />
        <div className={styles.loadingDot} />
      </div>
    )
  }

  const currentAnswer = answers[currentIndex]
  const progressPct = ((currentIndex + (hasAnswered ? 1 : 0)) / 10) * 100

  function getOptClass(i) {
    if (!hasAnswered) return ''
    if (i === currentQuestion.answerIndex) return styles.correct
    if (i === currentAnswer?.selected) return styles.wrong
    return styles.dimmed
  }
  function handleNext() {
  if (transitioning.current) return   // ignore taps while the snow is falling

  const isHoliday = document.documentElement.dataset.season === 'holiday'

  if (currentIndex < 9 && isHoliday) {
    transitioning.current = true
    setBurstKey(k => k + 1)
    setTimeout(() => {
      nextQuestion()
      transitioning.current = false
    }, 400)
  } else {
    nextQuestion()
  }
}

  return (
    <div className={styles.shell}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.logo}>
          Starting <span className={styles.accent}>10</span>
        </div>
        <div className={styles.headerRight}>
          <button
            className={styles.helpBtn}
            onClick={() => setHelpOpen(true)}
            aria-label="How to play"
            title="How to play"
          >
            ?
          </button>
          <div className={styles.counter}>
            {currentIndex + 1} <span className={styles.counterOf}>/ 10</span>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${progressPct}%` }} />
      </div>

      {/* Question */}
      <div className={styles.body}>
        <div className={styles.category}>{currentQuestion.category}</div>
        <p className={styles.question}>{currentQuestion.question}</p>

        <div className={styles.options}>
          {currentQuestion.options.map((opt, i) => (
            <button
              key={i}
              className={`${styles.option} ${getOptClass(i)}`}
              onClick={() => !hasAnswered && submitAnswer(i)}
              disabled={hasAnswered}
            >
              <span className={styles.optLetter}>{LETTERS[i]}</span>
              <span className={styles.optText}>{opt}</span>
              {hasAnswered && currentQuestion.options_details?.[i] && (
                <span
                  className={styles.optDetails}
                  style={{ animationDelay: `${i * 70}ms` }}
                >
                  {currentQuestion.options_details[i]}
                </span>
              )}
              {hasAnswered && i === currentQuestion.answerIndex && (
                <span className={styles.checkmark}>✓</span>
              )}
              {hasAnswered && i === currentAnswer?.selected && i !== currentQuestion.answerIndex && (
                <span className={styles.xmark}>✗</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className={styles.footer}>
        {hasAnswered && (
        <div className={styles.feedback} role="status">
          {currentAnswer?.correct ? (
            <span className={styles.feedbackCorrect}>✓ Correct</span>
          ) : (
            <span className={styles.feedbackWrong}>
              ✗ Incorrect
              <span className={styles.srOnly}>
                . The answer was {currentQuestion.options[currentQuestion.answerIndex]}
              </span>
            </span>
          )}
        </div>
      )}
        <button
          className={`${styles.nextBtn} ${hasAnswered ? styles.nextActive : ''}`}
          onClick={handleNext}
          disabled={!hasAnswered}
        >
          {currentIndex === 9 ? 'See Results →' : 'Next Question →'}
        </button>
      </div>
      <SnowBurst burstKey={burstKey} />
      {helpOpen && <HelpModal onClose={() => setHelpOpen(false)} />}
    </div>
  )
}