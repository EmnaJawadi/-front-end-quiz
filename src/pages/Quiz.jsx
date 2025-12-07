import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { getQuestions } from '../services/api';
import QuestionCard from '../components/QuestionCard';
import TimerCircle from '../components/TimerCircle';

export default function Quiz() {
  const { state } = useLocation();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!state) { navigate('/'); return; }
    
    getQuestions(state.categoryId).then(data => {
      setQuestions(data);
      setLoading(false);
    });
  }, [state, navigate]);

  const handleAnswer = (choiceIndex) => {
    // Java envoie 1,2,3,4. L'array JS est 0,1,2,3. Donc choiceIndex + 1
    if ((choiceIndex + 1) === questions[index].correctOption) {
      setScore(s => s + 1);
    }

    if (index + 1 < questions.length) {
      setIndex(i => i + 1);
    } else {
      // Fin du jeu
      navigate('/result', { state: { score: score + ((choiceIndex + 1) === questions[index].correctOption ? 1 : 0), total: questions.length, username: state.username } });
    }
  };

  if (loading) return <div style={{textAlign:'center', marginTop: '100px'}}>Chargement...</div>;
  if (questions.length === 0) return <div style={{textAlign:'center', marginTop: '100px'}}>Aucune question trouvée :(</div>;

  return (
    <div className="fade-in">
      <TimerCircle current={index + 1} total={questions.length} />
      <QuestionCard question={questions[index]} onAnswer={handleAnswer} />
    </div>
  );
}