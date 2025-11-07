import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import { useNavigate } from 'react-router-dom';
import MatchCard from '../components/match/MatchCard';
import PostCard from '../components/post/PostCard';
import api from '../services/api';


const samplePosts = [
  {
    id: 1,
    author: 'ana_futeboleira',
    title: 'Marta ainda é a melhor de todos os tempos?',
    content: 'Com a nova geração chegando com tudo, queria saber a opinião de vocês. O legado da Marta é inalcançável?',
    initialVotes: 127,
    commentsCount: 42,
  },
  {
    id: 2,
    author: 'torcedor_raiz',
    title: 'O que esperar do Brasileirão Feminino este ano?',
    content: 'Parece que a competitividade aumentou muito! Quais times vocês acham que chegam forte para as finais?',
    initialVotes: 89,
    commentsCount: 23,
  }
];

// 1. IDs das ligas que queremos mostrar
const HIGHLIGHT_LEAGUES_IDS = [
  '5201', // Brasileirão Feminino
  '4521', // NWSL (Liga Americana)
  
];

const HomePage = () => {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [isLoadingMatches, setIsLoadingMatches] = useState(true);
  const [errorMatches, setErrorMatches] = useState(null);

  
  const transformEventData = (event) => ({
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
  });

  useEffect(() => {
    const fetchAllUpcomingMatches = async () => {
      try {
        setIsLoadingMatches(true);

        
        const fetchPromises = HIGHLIGHT_LEAGUES_IDS.map(leagueId =>
          api.get(`eventsnextleague.php?id=${leagueId}`)
        );

        
        const responses = await Promise.all(fetchPromises);

        
        let allMatches = [];
        for (const response of responses) {
          if (response.data.events) {
            const transformed = response.data.events.map(transformEventData);
            allMatches = [...allMatches, ...transformed];
          }
        }

        
        allMatches.sort((a, b) => new Date(a.date) - new Date(b.date));

        
        setMatches(allMatches.slice(0, 3));

      } catch (err) {
        console.error("Erro ao buscar próximas partidas:", err);
        setErrorMatches(err);
      } finally {
        setIsLoadingMatches(false);
      }
    };

    fetchAllUpcomingMatches();
  }, []);

  return (
    <>
      {/* Seção de Boas-Vindas */}
      <section className="text-center flex flex-col items-center justify-center pt-8 pb-16">
        <h1 className="text-5xl md:text-6xl font-bold text-plum-purple mb-4 leading-tight">
          Bem-vindo ao <span className="text-burnt-pink">Passa a Bola</span>
        </h1>
        <p className="text-lg md:text-xl mb-8 text-dark-blue-text max-w-3xl mx-auto">
          O seu hub central para tudo sobre o futebol feminino. Acompanhe partidas, 
          participe da comunidade e celebre o esporte que amamos.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
          <Button onClick={() => navigate('/partidas')} className="w-full sm:w-auto text-lg px-8 py-3">
            Ver Partidas
          </Button>
          <Button onClick={() => navigate('/comunidade')} className="w-full sm:w-auto text-lg px-8 py-3">
            Ir para Comunidade
          </Button>
        </div>
      </section>

      <section className="space-y-12">
        {/* Seção de Partidas */}
        <div>
          <h2 className="text-3xl font-bold text-plum-purple mb-4 border-b-2 border-delicate-lilac pb-2">
            Destaques da Rodada
          </h2>
          
          {/* Renderização condicional */}
          {isLoadingMatches && <p>Carregando próximas partidas...</p>}
          {errorMatches && <p>Ocorreu um erro ao buscar as partidas.</p>}
          {!isLoadingMatches && !errorMatches && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {matches.length > 0 ? (
                matches.map(match => (
                  <MatchCard key={match.id} match={match} />
                ))
              ) : (
                <p>Nenhuma próxima partida encontrada no momento.</p>
              )}
            </div>
          )}
        </div>

        {/* Seção da Comunidade */}
        <div>
          <h2 className="text-3xl font-bold text-plum-purple mb-4 border-b-2 border-delicate-lilac pb-2">
            Últimas da Comunidade
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {samplePosts.map(post => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;