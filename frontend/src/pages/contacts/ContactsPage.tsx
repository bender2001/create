import React, { useState, useEffect } from 'react';
import { gql } from '@apollo/client';

const GET_CONTACTS = gql`
  query GetContacts {
    getContacts {
      id
      phoneNumber
      username
      displayName
      profilePhotoUrl
    }
  }
`;

interface Contact {
  id: string;
  phoneNumber: string;
  username?: string;
  displayName: string;
  profilePhotoUrl?: string;
}

export const ContactsPage: React.FC = () => {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const accessToken = localStorage.getItem('accessToken');

  useEffect(() => {
    void loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadContacts = async () => {
    try {
      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: GET_CONTACTS.loc?.source.body,
        }),
      });

      const result = await response.json();
      if (result.data?.getContacts) {
        setContacts(result.data.getContacts);
      }
    } catch (error) {
      console.error('Failed to load contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (contact.username && contact.username.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (loading) {
    return <div style={{ padding: '40px' }}>Loading contacts...</div>;
  }

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Contacts</h1>

      <input
        type="text"
        placeholder="Search contacts..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: '100%',
          padding: '12px',
          marginBottom: '20px',
          fontSize: '16px',
          border: '1px solid #ddd',
          borderRadius: '8px',
        }}
      />

      <div>
        {filteredContacts.length === 0 ? (
          <p>No contacts found. Sync your contacts to get started.</p>
        ) : (
          filteredContacts.map((contact) => (
            <div
              key={contact.id}
              style={{
                padding: '15px',
                marginBottom: '10px',
                border: '1px solid #ddd',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '15px',
              }}
            >
              <div
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  backgroundColor: '#0088cc',
                  color: 'white',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '20px',
                  fontWeight: 'bold',
                }}
              >
                {contact.displayName.charAt(0).toUpperCase()}
              </div>
              <div style={{ flex: 1 }}>
                <strong>{contact.displayName}</strong>
                {contact.username && (
                  <div style={{ fontSize: '14px', color: '#666' }}>
                    @{contact.username}
                  </div>
                )}
                <div style={{ fontSize: '14px', color: '#666' }}>
                  {contact.phoneNumber}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <button
        onClick={() => window.history.back()}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Back
      </button>
    </div>
  );
};
