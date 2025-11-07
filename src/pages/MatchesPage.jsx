import React, { useState, useEffect } from 'react';
import MatchCard from '../components/match/MatchCard';
import api from '../services/api'; 

const MatchesPage = () => {
  const [matches, setMatches] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

 
  const LEAGUE_ID = 5201;

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        setIsLoading(true);
        
        
        const response = await api.get(`eventspastleague.php?id=${LEAGUE_ID}`);
        
        
        const events = response.data.events;

        if (events) {
          
          const transformedMatches = events.map((event) => ({
            id: event.idEvent,
            league: event.strLeague,
            date: `${event.dateEvent}T${event.strTime || '00:00:00'}Z`, 
            teamA: { 
              name: event.strHomeTeam, 
              score: event.intHomeScore 
            },
            teamB: { 
              name: event.strAwayTeam, 
              score: event.intAwayScore 
            },
          }));
          
          setMatches(transformedMatches);
        } else {
          setMatches([]);
        }

      } catch (err) {
        console.error("Erro ao buscar partidas:", err);
        setError(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMatches();
  }, []); 

  // --- Renderização condicional ---

  if (isLoading) {
    return (
      <section>
        {}
        <h1 className="text-4xl font-bold text-plum-purple mb-6">Últimas Partidas e Resultados</h1>
        <p>Carregando partidas...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section>
        <h1 className="text-4xl font-bold text-plum-purple mb-6">Últimas Partidas e Resultados</h1>
        <p>Ocorreu um erro ao buscar os dados: {error.message}</p>
      </section>
    );
  }

  return (
    <section>
      <h1 className="text-4xl font-bold text-plum-purple mb-6">Últimas Partidas e Resultados</h1>
      <div className="space-y-4">
        {matches.length > 0 ? (
          matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))
        ) : (
          
          <p>Nenhuma partida recente encontrada.</p>
        )}
      </div>
    </section>
  );
};

export default MatchesPage;