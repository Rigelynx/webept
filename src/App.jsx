import { useState, useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import InmunogummisOpen from './components/InmunogummisOpen';
import CommunityForum from './components/CommunityForum';
import SurveysPortal from './components/SurveysPortal';
import AdminPanel from './components/AdminPanel';
import AIChat from './components/AIChat';

import {
  INITIAL_PRODUCT_CONTENT,
  INITIAL_INGREDIENTS,
  INITIAL_EVOLUTION_STAGES,
  INITIAL_LAB_EXPERIMENTS,
  INITIAL_TEAM,
  INITIAL_GALLERY,
  INITIAL_PROPOSALS,
  INITIAL_FORUM_COMMENTS,
  INITIAL_SURVEYS,
  INITIAL_SURVEY_RESPONSES,
  DEFAULT_ADMIN_HASH,
} from './data/initialData';

import './index.css';

export default function App() {
  // Navigation & Page State
  const [currentPage, setCurrentPage] = useState('landing');

  // CMS & Application Persistent States in LocalStorage
  const [productContent, setProductContent] = useLocalStorage('inmuno-product-content', INITIAL_PRODUCT_CONTENT);
  const [ingredientsList, setIngredientsList] = useLocalStorage('inmuno-ingredients', INITIAL_INGREDIENTS);
  const [evolutionStages, setEvolutionStages] = useLocalStorage('inmuno-evolution', INITIAL_EVOLUTION_STAGES);
  const [labExperiments, setLabExperiments] = useLocalStorage('inmuno-lab', INITIAL_LAB_EXPERIMENTS);
  const [galleryPhotos, setGalleryPhotos] = useLocalStorage('inmuno-gallery', INITIAL_GALLERY);
  const [teamMembers, setTeamMembers] = useLocalStorage('inmuno-team', INITIAL_TEAM);
  const [proposals, setProposals] = useLocalStorage('inmuno-proposals', INITIAL_PROPOSALS);
  const [comments, setComments] = useLocalStorage('inmuno-comments', INITIAL_FORUM_COMMENTS);
  const [surveys, setSurveys] = useLocalStorage('inmuno-surveys', INITIAL_SURVEYS);
  const [responses, setResponses] = useLocalStorage('inmuno-responses', INITIAL_SURVEY_RESPONSES);
  const [adminPassHash, setAdminPassHash] = useLocalStorage('inmuno-admin-hash', DEFAULT_ADMIN_HASH);

  // Sync with URL Hash (/admin, /open, etc.)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#/', '').replace('#', '');
      if (hash === 'admin') setCurrentPage('admin');
      else if (hash === 'open') setCurrentPage('open');
      else if (hash === 'community' || hash === 'comunidad') setCurrentPage('community');
      else if (hash === 'surveys' || hash === 'encuestas') setCurrentPage('surveys');
      else if (hash === 'ai') setCurrentPage('ai');
      else if (!hash || hash === 'landing' || hash === 'inicio') setCurrentPage('landing');
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Standard Page Navigation
  const navigate = (page) => {
    setCurrentPage(page);
    window.location.hash = `#/${page}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Section Scroll Navigation (Auto redirects to landing if on other page)
  const navigateSection = (sectionId) => {
    if (currentPage !== 'landing') {
      setCurrentPage('landing');
      window.location.hash = '#/landing';
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            productContent={productContent}
            ingredientsList={ingredientsList}
            evolutionStages={evolutionStages}
            labExperiments={labExperiments}
            galleryPhotos={galleryPhotos}
            teamMembers={teamMembers}
            onNavigate={navigate}
            onNavigateSection={navigateSection}
          />
        );

      case 'open':
        return (
          <InmunogummisOpen
            proposals={proposals}
            onProposalsChange={setProposals}
            comments={comments}
            onCommentsChange={setComments}
          />
        );

      case 'community':
        return (
          <CommunityForum
            comments={comments}
            onCommentsChange={setComments}
          />
        );

      case 'surveys':
        return (
          <SurveysPortal
            surveys={surveys}
            onSurveysChange={setSurveys}
            responses={responses}
            onResponsesChange={setResponses}
            onNavigate={navigate}
          />
        );

      case 'ai':
        return <AIChat surveys={surveys} responses={responses} />;

      case 'admin':
        return (
          <AdminPanel
            productContent={productContent}
            onProductContentChange={setProductContent}
            ingredientsList={ingredientsList}
            onIngredientsChange={setIngredientsList}
            evolutionStages={evolutionStages}
            onEvolutionChange={setEvolutionStages}
            labExperiments={labExperiments}
            onLabChange={setLabExperiments}
            galleryPhotos={galleryPhotos}
            onGalleryChange={setGalleryPhotos}
            teamMembers={teamMembers}
            onTeamChange={setTeamMembers}
            proposals={proposals}
            onProposalsChange={setProposals}
            comments={comments}
            onCommentsChange={setComments}
            surveys={surveys}
            onSurveysChange={setSurveys}
            responses={responses}
            adminPassHash={adminPassHash}
            onAdminPassHashChange={setAdminPassHash}
            onNavigate={navigate}
          />
        );

      default:
        return null;
    }
  };

  return (
    <>
      <StarField />
      {currentPage !== 'admin' && (
        <Navbar
          currentPage={currentPage}
          onNavigate={navigate}
          onNavigateSection={navigateSection}
        />
      )}
      {renderPage()}
    </>
  );
}
