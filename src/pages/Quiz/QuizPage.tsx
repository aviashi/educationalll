import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Loader2,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { pageVariants } from '@/src/animations/variants';
import { Breadcrumb } from '@/src/components/ui/breadcrumb';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { QUIZ_QUESTION_BANK } from '@/src/data/quizQuestions';
import {
  createQuizSessionId,
  DEFAULT_QUIZ_LENGTH,
  generateRandomizedQuiz,
  gradeQuiz,
} from '@/src/lib/quizUtils';
import { cn } from '@/src/lib/utils';
import { submitQuizToGoogleSheets, type SheetSyncResult } from '@/src/services/googleSheets';
import type {
  QuizSubmissionPayload,
  RandomizedQuizQuestion,
  StudentIdentity,
} from '@/src/types/quiz';

type QuizStage = 'identity' | 'questions' | 'result';

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

function getScoreEvaluation(score: number): string {
  if (score >= 85) {
    return 'Penguasaan materi sangat baik.';
  }
  if (score >= 70) {
    return 'Pemahaman baik, pertahankan ketelitian pada aspek K3.';
  }
  return 'Disarankan meninjau kembali lembar materi di katalog peralatan.';
}

export function QuizPage() {
  const [stage, setStage] = useState<QuizStage>('identity');
  const [identity, setIdentity] = useState<StudentIdentity>({
    nama: '',
    nim: '',
    kelas: '',
  });
  const [identityErrors, setIdentityErrors] = useState<{ nama?: string; nim?: string }>({});

  const [sessionId, setSessionId] = useState<string>('');
  const [questions, setQuestions] = useState<RandomizedQuizQuestion[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showMissingErrors, setShowMissingErrors] = useState(false);

  const [resultSummary, setResultSummary] = useState<{
    score: number;
    correctCount: number;
    totalQuestions: number;
    submittedAt: string;
  } | null>(null);
  const [lastPayload, setLastPayload] = useState<QuizSubmissionPayload | null>(null);
  const [sheetSync, setSheetSync] = useState<SheetSyncResult>({
    status: 'idle',
    message: '',
  });

  const answeredCount = questions.reduce(
    (count, question) => (answers[question.id] ? count + 1 : count),
    0
  );
  const progressPercent =
    questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  function startNewSession() {
    const newQuestions = generateRandomizedQuiz(QUIZ_QUESTION_BANK, DEFAULT_QUIZ_LENGTH);
    setSessionId(createQuizSessionId());
    setQuestions(newQuestions);
    setAnswers({});
    setShowMissingErrors(false);
    setResultSummary(null);
    setLastPayload(null);
    setSheetSync({ status: 'idle', message: '' });
    setStage('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleIdentitySubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = identity.nama.trim();
    const trimmedNim = identity.nim.trim();

    const errors: { nama?: string; nim?: string } = {};
    if (!trimmedName) {
      errors.nama = 'Nama lengkap wajib diisi.';
    }
    if (!trimmedNim) {
      errors.nim = 'NIM atau Nomor Absen wajib diisi.';
    }

    if (errors.nama || errors.nim) {
      setIdentityErrors(errors);
      return;
    }

    setIdentity({
      nama: trimmedName,
      nim: trimmedNim,
      kelas: identity.kelas.trim(),
    });
    setIdentityErrors({});
    startNewSession();
  }

  function handleSelectOption(questionId: string, optionText: string) {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionText,
    }));
  }

  async function handleQuizSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const firstUnanswered = questions.find((question) => !answers[question.id]);
    if (firstUnanswered) {
      setShowMissingErrors(true);
      const element = document.getElementById(`question-card-${firstUnanswered.id}`);
      element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const graded = gradeQuiz(questions, answers);
    const submittedAt = new Date().toISOString();
    const payload: QuizSubmissionPayload = {
      sessionId,
      submittedAt,
      nama: identity.nama,
      nim: identity.nim,
      kelas: identity.kelas || '-',
      score: graded.score,
      correctCount: graded.correctCount,
      totalQuestions: graded.totalQuestions,
      questionIds: questions.map((question) => question.id),
    };

    setResultSummary({
      ...graded,
      submittedAt,
    });
    setLastPayload(payload);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    setSheetSync({
      status: 'submitting',
      message: 'Mengirim nilai ke Google Spreadsheet...',
    });
    const syncResult = await submitQuizToGoogleSheets(payload);
    setSheetSync(syncResult);
  }

  async function handleRetrySync() {
    if (!lastPayload) {
      return;
    }
    setSheetSync({
      status: 'submitting',
      message: 'Mengirim ulang nilai ke Google Spreadsheet...',
    });
    const syncResult = await submitQuizToGoogleSheets(lastPayload);
    setSheetSync(syncResult);
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="mx-auto flex w-full max-w-[780px] flex-col gap-6"
    >
      <div>
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Kuis Evaluasi' },
          ]}
        />
      </div>

      {/* Google Form-style Header Card */}
      <section className="overflow-hidden rounded-lg border-2 border-[#14171A] bg-[#FCFBF8]">
        <div className="h-2.5 w-full bg-[#D95D14]" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#14171A] sm:text-3xl">
            Kuis Evaluasi Peralatan Listrik
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#4B525B] sm:text-base">
            Jawab seluruh pertanyaan pilihan ganda berikut untuk mengukur pemahaman mengenai
            fungsi, komponen, prinsip kerja, dan keselamatan peralatan listrik. Setiap peserta
            menerima paket {DEFAULT_QUIZ_LENGTH} soal acak beserta urutan pilihan jawaban yang berbeda.
          </p>
        </div>
      </section>

      {/* STAGE 1: Identitas Siswa / Mahasiswa */}
      {stage === 'identity' && (
        <form
          onSubmit={handleIdentitySubmit}
          noValidate
          className="flex flex-col gap-5 rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-6 sm:p-8"
        >
          <div className="border-b border-[#EAE5DA] pb-4">
            <h2 className="font-display text-lg font-bold text-[#14171A]">
              Identitas Peserta
            </h2>
            <p className="mt-1 text-xs text-[#4B525B]">
              Kolom bertanda <span className="font-semibold text-[#D95D14]">*</span> wajib diisi
              sebelum memulai soal. Data akan dicatat bersama skor akhir.
            </p>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="quiz-nama" className="text-sm font-semibold text-[#14171A]">
              Nama Lengkap <span className="text-[#D95D14]">*</span>
            </label>
            <Input
              id="quiz-nama"
              type="text"
              required
              autoComplete="name"
              value={identity.nama}
              onChange={(event) => {
                setIdentity((prev) => ({ ...prev, nama: event.target.value }));
                if (identityErrors.nama) {
                  setIdentityErrors((prev) => ({ ...prev, nama: undefined }));
                }
              }}
              placeholder="Masukkan nama lengkap Anda"
              aria-invalid={Boolean(identityErrors.nama)}
            />
            {identityErrors.nama && (
              <p className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{identityErrors.nama}</span>
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="quiz-nim" className="text-sm font-semibold text-[#14171A]">
                NIM / Nomor Absen <span className="text-[#D95D14]">*</span>
              </label>
              <Input
                id="quiz-nim"
                type="text"
                required
                value={identity.nim}
                onChange={(event) => {
                  setIdentity((prev) => ({ ...prev, nim: event.target.value }));
                  if (identityErrors.nim) {
                    setIdentityErrors((prev) => ({ ...prev, nim: undefined }));
                  }
                }}
                placeholder="Contoh: 23051204001 atau 14"
                aria-invalid={Boolean(identityErrors.nim)}
              />
              {identityErrors.nim && (
                <p className="flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{identityErrors.nim}</span>
                </p>
              )}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="quiz-kelas" className="text-sm font-semibold text-[#14171A]">
                Kelas / Kelompok <span className="font-normal text-[#68707A]">(Opsional)</span>
              </label>
              <Input
                id="quiz-kelas"
                type="text"
                value={identity.kelas}
                onChange={(event) =>
                  setIdentity((prev) => ({ ...prev, kelas: event.target.value }))
                }
                placeholder="Contoh: XI TITL 1 / Kelas A"
              />
            </div>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#EAE5DA] pt-5">
            <p className="font-mono text-xs text-[#68707A]">
              Bank Soal: {QUIZ_QUESTION_BANK.length} butir &bull; Diambil: {DEFAULT_QUIZ_LENGTH}{' '}
              acak
            </p>
            <Button type="submit" variant="accent" size="lg">
              <span>Mulai Kerjakan Kuis</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </form>
      )}

      {/* STAGE 2: Lembar Soal Acak Bergaya Google Form */}
      {stage === 'questions' && (
        <form onSubmit={handleQuizSubmit} noValidate className="flex flex-col gap-5">
          {/* Sticky Progress & Identity Strip */}
          <div className="sticky top-[68px] z-20 rounded-lg border border-[#14171A] bg-[#FCFBF8] px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-semibold text-[#14171A]">{identity.nama}</span>
                <span className="text-[#68707A]">&bull;</span>
                <span className="font-mono text-[#4B525B]">{identity.nim}</span>
                <span className="text-[#68707A]">&bull;</span>
                <span className="font-mono text-[#68707A]">Sesi {sessionId}</span>
              </div>
              <span className="font-mono font-semibold tabular-nums text-[#D95D14]">
                {answeredCount}/{questions.length} terjawab
              </span>
            </div>
            <div
              className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#EAE5DA]"
              aria-hidden="true"
            >
              <div
                className="h-full bg-[#D95D14] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {showMissingErrors && answeredCount < questions.length && (
            <div
              role="alert"
              className="flex items-center gap-2.5 rounded-lg border border-[#B42318] bg-[#FEF3F2] px-4 py-3 text-sm font-medium text-[#912018]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Masih ada {questions.length - answeredCount} soal yang belum dijawab. Lengkapi
                seluruh soal sebelum mengirim jawaban.
              </span>
            </div>
          )}

          {questions.map((question, index) => {
            const selectedOption = answers[question.id] ?? '';
            const isMissing = showMissingErrors && !selectedOption;

            return (
              <fieldset
                key={question.id}
                id={`question-card-${question.id}`}
                className={cn(
                  'rounded-lg border bg-[#FCFBF8] p-5 transition-colors sm:p-6',
                  isMissing ? 'border-[#B42318]' : 'border-[#D3CCC0]'
                )}
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#D95D14]">
                    SOAL {index + 1} / {questions.length}
                  </span>
                  <span className="rounded bg-[#EAE5DA] px-2 py-0.5 text-[11px] font-medium text-[#4B525B]">
                    {question.equipmentName}
                  </span>
                </div>

                <legend className="text-sm font-semibold leading-relaxed text-[#14171A] sm:text-base">
                  {question.question}
                </legend>

                <div className="mt-4 flex flex-col gap-2">
                  {question.options.map((optionText, optionIndex) => {
                    const isChecked = selectedOption === optionText;
                    const inputId = `${question.id}-opt-${optionIndex}`;
                    return (
                      <label
                        key={inputId}
                        htmlFor={inputId}
                        className={cn(
                          'flex min-h-[46px] cursor-pointer items-start gap-3 rounded-md border px-3.5 py-2.5 text-sm transition-colors',
                          isChecked
                            ? 'border-[#14171A] bg-[#F9EBE2] font-medium text-[#14171A]'
                            : 'border-[#D3CCC0] bg-[#FCFBF8] text-[#14171A] hover:border-[#14171A] hover:bg-[#F4F1EA]'
                        )}
                      >
                        <input
                          id={inputId}
                          type="radio"
                          name={`question-${question.id}`}
                          value={optionText}
                          checked={isChecked}
                          onChange={() => handleSelectOption(question.id, optionText)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={cn(
                            'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] font-semibold',
                            isChecked
                              ? 'border-[#D95D14] bg-[#D95D14] text-white'
                              : 'border-[#8B8579] bg-[#FCFBF8] text-[#4B525B]'
                          )}
                        >
                          {OPTION_LABELS[optionIndex]}
                        </span>
                        <span className="leading-snug">{optionText}</span>
                      </label>
                    );
                  })}
                </div>

                {isMissing && (
                  <p className="mt-3 flex items-center gap-1.5 text-xs font-medium text-[#B42318]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Pilih salah satu jawaban untuk soal ini.</span>
                  </p>
                )}
              </fieldset>
            );
          })}

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-5">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setStage('identity');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Ubah Identitas
            </Button>

            <Button type="submit" variant="accent" size="lg">
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Kirim Jawaban &amp; Lihat Skor</span>
            </Button>
          </div>
        </form>
      )}

      {/* STAGE 3: Skor Akhir, Status Spreadsheet & Pembahasan */}
      {stage === 'result' && resultSummary && (
        <div className="flex flex-col gap-6">
          <section className="rounded-lg border-2 border-[#14171A] bg-[#FCFBF8] p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#D95D14]">
                  <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                  <span>HASIL EVALUASI KUIS</span>
                </div>
                <h2 className="font-display mt-2 text-xl font-bold text-[#14171A] sm:text-2xl">
                  {identity.nama}
                </h2>
                <p className="mt-1 text-sm text-[#4B525B]">
                  {getScoreEvaluation(resultSummary.score)}
                </p>
              </div>

              <div className="flex shrink-0 flex-col items-start rounded-lg border-2 border-[#14171A] bg-[#F4F1EA] px-6 py-4 sm:items-center">
                <span className="text-[11px] font-semibold tracking-wide text-[#4B525B] uppercase">
                  Skor Akhir
                </span>
                <div className="mt-1 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-extrabold tabular-nums text-[#D95D14]">
                    {resultSummary.score}
                  </span>
                  <span className="font-mono text-sm font-semibold text-[#4B525B]">/ 100</span>
                </div>
                <span className="mt-1 font-mono text-xs tabular-nums text-[#4B525B]">
                  {resultSummary.correctCount} dari {resultSummary.totalQuestions} benar
                </span>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D3CCC0] pt-5 sm:grid-cols-3">
              <div>
                <dt className="text-xs font-medium text-[#68707A]">NIM / Nomor Absen</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-[#14171A]">
                  {identity.nim}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#68707A]">Kelas / Kelompok</dt>
                <dd className="mt-0.5 text-sm font-semibold text-[#14171A]">
                  {identity.kelas || '-'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#68707A]">Kode Sesi Soal</dt>
                <dd className="mt-0.5 font-mono text-sm font-semibold text-[#14171A]">
                  {sessionId}
                </dd>
              </div>
            </dl>

            {/* Google Spreadsheet Status Banner */}
            <div className="mt-6">
              {sheetSync.status === 'submitting' && (
                <div className="flex items-center gap-2.5 rounded-md border border-[#D3CCC0] bg-[#F4F1EA] px-4 py-3 text-sm text-[#14171A]">
                  <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#D95D14]" />
                  <span>{sheetSync.message}</span>
                </div>
              )}

              {sheetSync.status === 'saved' && (
                <div className="flex items-center gap-2.5 rounded-md border border-[#067647] bg-[#ECFDF3] px-4 py-3 text-sm font-medium text-[#065F46]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{sheetSync.message}</span>
                </div>
              )}

              {sheetSync.status === 'unconfigured' && (
                <div className="rounded-md border border-[#D49B00] bg-[#FEF6D8] px-4 py-3 text-sm text-[#5C3E00]">
                  <p className="font-semibold">Mode Offline / Spreadsheet Belum Terhubung</p>
                  <p className="mt-1 leading-relaxed">{sheetSync.message}</p>
                </div>
              )}

              {sheetSync.status === 'error' && (
                <div className="flex flex-col gap-3 rounded-md border border-[#B42318] bg-[#FEF3F2] px-4 py-3 text-sm text-[#912018] sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{sheetSync.message}</span>
                  </div>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={handleRetrySync}
                    className="shrink-0 border-[#B42318] text-[#912018] hover:bg-[#FEE4E2]"
                  >
                    Kirim Ulang
                  </Button>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#EAE5DA] pt-5">
              <Button type="button" variant="accent" onClick={startNewSession}>
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Kerjakan Kuis Lagi (Soal Acak Baru)</span>
              </Button>
              <Link to="/catalog">
                <Button type="button" variant="outline">
                  Pelajari Katalog Alat
                </Button>
              </Link>
            </div>
          </section>

          {/* Pembahasan Jawaban */}
          <section className="flex flex-col gap-4">
            <h3 className="font-display border-t-2 border-[#14171A] pt-5 text-lg font-bold text-[#14171A]">
              Pembahasan Jawaban
            </h3>

            {questions.map((question, index) => {
              const userAnswer = answers[question.id];
              const isCorrect = userAnswer === question.correctAnswer;

              return (
                <article
                  key={question.id}
                  className="rounded-lg border border-[#D3CCC0] bg-[#FCFBF8] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#4B525B]">
                      SOAL {index + 1} &bull; {question.equipmentName}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold',
                        isCorrect
                          ? 'bg-[#ECFDF3] text-[#065F46]'
                          : 'bg-[#FEF3F2] text-[#912018]'
                      )}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{isCorrect ? 'Benar' : 'Salah'}</span>
                    </span>
                  </div>

                  <p className="mt-2 text-sm font-semibold text-[#14171A]">
                    {question.question}
                  </p>

                  <div className="mt-3 flex flex-col gap-1.5 text-xs sm:text-sm">
                    <p>
                      <span className="font-medium text-[#68707A]">Jawaban Anda: </span>
                      <span
                        className={cn(
                          'font-semibold',
                          isCorrect ? 'text-[#065F46]' : 'text-[#912018]'
                        )}
                      >
                        {userAnswer}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p>
                        <span className="font-medium text-[#68707A]">Kunci Jawaban: </span>
                        <span className="font-semibold text-[#065F46]">
                          {question.correctAnswer}
                        </span>
                      </p>
                    )}
                    <p className="mt-1 border-t border-[#EAE5DA] pt-2 text-xs leading-relaxed text-[#4B525B]">
                      {question.explanation}
                    </p>
                  </div>
                </article>
              );
            })}
          </section>
        </div>
      )}
    </motion.div>
  );
}
