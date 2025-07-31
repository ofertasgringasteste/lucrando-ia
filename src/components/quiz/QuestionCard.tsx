import { QuizQuestion, QuizAnswer } from '@/types/quiz';

interface QuestionCardProps {
  question: QuizQuestion;
  answer: any;
  userName: string;
  onAnswer: (answer: any) => void;
  onNext: () => void;
}

export const QuestionCard = ({ 
  question, 
  answer, 
  userName, 
  onAnswer, 
  onNext 
}: QuestionCardProps) => {
  const handleNameInput = (value: string) => {
    onAnswer(value);
  };

  const handleChoiceSelect = (selectedAnswer: QuizAnswer) => {
    onAnswer(selectedAnswer.id);
    setTimeout(onNext, 600); // Slight delay for visual feedback
  };

  const handleToggleSelect = (value: string) => {
    onAnswer(value);
    setTimeout(onNext, 600);
  };

  const getTitle = () => {
    return question.title.replace('[NOME]', userName || '');
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 fade-in">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4 leading-tight">
          {getTitle()}
        </h2>
      </div>

      {question.type === 'name' && (
        <div className="space-y-6">
          <input
            type="text"
            placeholder={question.placeholder}
            value={answer || ''}
            onChange={(e) => handleNameInput(e.target.value)}
            className="w-full p-4 text-lg border border-input rounded-2xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all"
          />
          
          {answer && answer.length > 2 && (
            <button
              onClick={onNext}
              className="w-full btn-primary text-lg bounce-in"
            >
              Continuar →
            </button>
          )}
        </div>
      )}

      {question.type === 'choice' && question.answers && (
        <div className="space-y-4">
          {question.answers.map((answerOption) => (
            <button
              key={answerOption.id}
              onClick={() => handleChoiceSelect(answerOption)}
              className={`quiz-card w-full text-left transition-all ${
                answer === answerOption.id ? 'selected' : ''
              }`}
            >
              <div className="flex items-center space-x-4">
                <span className="text-2xl">{answerOption.emoji}</span>
                <span className="font-medium text-lg">{answerOption.text}</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {question.type === 'toggle' && question.answers && (
        <div className="space-y-4">
          {question.answers.map((answerOption) => (
            <button
              key={answerOption.id}
              onClick={() => handleToggleSelect(answerOption.id)}
              className={`quiz-card w-full text-left transition-all ${
                answer === answerOption.id ? 'selected' : ''
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-2xl">{answerOption.emoji}</span>
                  <span className="font-medium text-lg">{answerOption.text}</span>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 transition-all ${
                  answer === answerOption.id 
                    ? 'bg-primary border-primary' 
                    : 'border-muted-foreground'
                }`}>
                  {answer === answerOption.id && (
                    <div className="w-full h-full flex items-center justify-center text-white text-sm">
                      ✓
                    </div>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};