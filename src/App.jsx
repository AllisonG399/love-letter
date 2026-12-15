import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';

import Landing from './pages/Landing';
import CreateMessage from './pages/CreateMessage';
import CreateStory from './pages/CreateStory';
import ViewStory from './pages/ViewStory';
import ViewMessage from './pages/ViewMessage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import './styles/index.css';
import './styles/theme.css';
import './styles/ValentinesLanding.css';
import './styles/envelope.css';
import './styles/createMessage.css';
import './styles/createStory.css';

export default function App() {
  const [route, setRoute] = useState(
    window.location.hash || '#/'
  );

  // Tracks whether the current page has information that would be lost if the user navigates away
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  // Listen for changes to the hash-based route
  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash || '#/');

      // Reset unsaved changes when leaving
      setHasUnsavedChanges(false);
    };

    window.addEventListener('hashchange', onHashChange);

    return () =>
      window.removeEventListener('hashchange', onHashChange);
  }, []);

  const renderPage = () => {
    // key={route} remounts the viewer when a different card link is opened in the same tab
    if (route.startsWith('#/vm/')) return <ViewMessage key={route} />;
    if (route.startsWith('#/vs/')) return <ViewStory key={route} />;

    switch (route) {
      case '#/create/message':
        return (
          <CreateMessage 
            setHasUnsavedChanges={setHasUnsavedChanges}
          />
        );
      case '#/create/story':
        return (
          <CreateStory 
            setHasUnsavedChanges={setHasUnsavedChanges}
          />
        );
      case '#/':
      default:
        return <Landing />;
    }
  };

  return (
    // reducedMotion="user" turns off movement in Framer Motion animations
    // when the visitor has reduced motion enabled (fades still play)
    <MotionConfig reducedMotion="user">
      <div className="app">
        <Navbar 
          currentRoute={route}
          hasUnsavedChanges={hasUnsavedChanges}
        />

        <main>
          {renderPage()}
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}