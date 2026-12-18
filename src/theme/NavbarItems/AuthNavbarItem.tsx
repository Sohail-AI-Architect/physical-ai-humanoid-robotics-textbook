import React, { useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { useAuth } from '../AuthProvider';
import AuthModal from '../AuthForms/AuthModal';

export default function AuthNavbarItem(): React.JSX.Element {
  const { user, loading, signOut } = useAuth();
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState<'signin' | 'signup'>('signin');
  const profileUrl = useBaseUrl('/profile');

  if (loading) {
    return <span className="navbarAuthLoading">...</span>;
  }

  if (user) {
    return (
      <div className="navbarAuthGroup">
        <a href={profileUrl} className="navbarUserLink">
          {user.name}
        </a>
        <button type="button" onClick={() => signOut()} className="navbarSignOut">
          Sign Out
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="navbarAuthGroup">
        <button
          type="button"
          onClick={() => {
            setModalMode('signin');
            setShowModal(true);
          }}
          className="navbarSignIn"
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setModalMode('signup');
            setShowModal(true);
          }}
          className="navbarSignUp"
        >
          Sign Up
        </button>
      </div>
      {showModal && (
        <AuthModal initialMode={modalMode} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}
