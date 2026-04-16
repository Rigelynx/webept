import { useState } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import StarField from './components/StarField';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import SurveyBuilder from './components/SurveyBuilder';
import SurveyViewer from './components/SurveyViewer';
import SurveyResults from './components/SurveyResults';
import AIChat from './components/AIChat';
import './index.css';

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [editMode, setEditMode] = useState(false);
  const [landingContent, setLandingContent] = useLocalStorage('ept-landing-content', {});
  const [surveys, setSurveys] = useLocalStorage('ept-surveys', []);
  const [responses, setResponses] = useLocalStorage('ept-responses', []);

  const navigate = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <LandingPage
            editMode={editMode}
            content={landingContent}
            onContentChange={setLandingContent}
            onNavigate={navigate}
          />
        );
      case 'builder':
        return (
          <SurveyBuilder
            surveys={surveys}
            onSurveysChange={setSurveys}
            onNavigate={navigate}
          />
        );
      case 'viewer':
        return (
          <SurveyViewer
            surveys={surveys}
            responses={responses}
            onResponsesChange={setResponses}
          />
        );
      case 'results':
        return (
          <SurveyResults
            surveys={surveys}
            responses={responses}
            onNavigate={navigate}
          />
        );
      case 'ai':
        return <AIChat surveys={surveys} responses={responses} />;
      default:
        return null;
    }
  };

  return (
    <>
      <StarField />
      <Navbar
        currentPage={currentPage}
        onNavigate={navigate}
        editMode={editMode}
        onToggleEdit={() => setEditMode(!editMode)}
      />
      {renderPage()}
    </>
  );
}
