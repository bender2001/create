import React, { useState, useEffect } from 'react';
import { gql } from '@apollo/client';
import * as S from './ContactsPage.styles';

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

const SYNC_CONTACTS = gql`
  mutation SyncContacts($phoneNumbers: [String!]!) {
    syncContacts(phoneNumbers: $phoneNumbers) {
      id
      phoneNumber
      username
      displayName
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
  const [showSyncInput, setShowSyncInput] = useState(false);
  const [phoneNumbersInput, setPhoneNumbersInput] = useState('');
  const [syncing, setSyncing] = useState(false);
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

  const syncContacts = async () => {
    try {
      setSyncing(true);
      const phoneNumbers = phoneNumbersInput
        .split('\n')
        .map(line => line.trim())
        .filter(line => line.length > 0);

      const response = await fetch('http://localhost:4000/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${accessToken}`,
        },
        body: JSON.stringify({
          query: SYNC_CONTACTS.loc?.source.body,
          variables: { phoneNumbers },
        }),
      });

      const result = await response.json();
      if (result.data?.syncContacts) {
        await loadContacts(); // Reload contacts
        setShowSyncInput(false);
        setPhoneNumbersInput('');
      }
    } catch (error) {
      console.error('Failed to sync contacts:', error);
    } finally {
      setSyncing(false);
    }
  };

  const filteredContacts = contacts.filter(contact =>
    contact.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (contact.username && contact.username.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  if (loading) {
    return <S.Container>Loading contacts...</S.Container>;
  }

  return (
    <S.Container>
      <S.Title>Contacts</S.Title>

      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <S.SearchInput
          type="text"
          placeholder="Search contacts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ flex: 1 }}
        />
        <button
          onClick={() => setShowSyncInput(!showSyncInput)}
          style={{
            padding: '10px 20px',
            backgroundColor: '#0088cc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          {showSyncInput ? 'Cancel' : 'Sync Contacts'}
        </button>
      </div>

      {showSyncInput && (
        <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
          <label style={{ display: 'block', marginBottom: '10px', fontWeight: 'bold' }}>
            Enter phone numbers (one per line, E.164 format):
          </label>
          <textarea
            value={phoneNumbersInput}
            onChange={(e) => setPhoneNumbersInput(e.target.value)}
            placeholder="+12345678900&#10;+19876543210"
            rows={5}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontFamily: 'monospace',
            }}
          />
          <button
            onClick={syncContacts}
            disabled={syncing || !phoneNumbersInput.trim()}
            style={{
              marginTop: '10px',
              padding: '10px 20px',
              backgroundColor: syncing ? '#ccc' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: syncing || !phoneNumbersInput.trim() ? 'not-allowed' : 'pointer',
            }}
          >
            {syncing ? 'Syncing...' : 'Sync Now'}
          </button>
        </div>
      )}

      <S.ContactList>
        {filteredContacts.length === 0 ? (
          <S.EmptyState>No contacts found. Sync your contacts to get started.</S.EmptyState>
        ) : (
          filteredContacts.map((contact) => (
            <S.ContactCard key={contact.id}>
              <S.Avatar>
                {contact.displayName.charAt(0).toUpperCase()}
              </S.Avatar>
              <S.ContactInfo>
                <S.ContactName>{contact.displayName}</S.ContactName>
                {contact.username && (
                  <S.ContactDetail>@{contact.username}</S.ContactDetail>
                )}
                <S.ContactDetail>{contact.phoneNumber}</S.ContactDetail>
              </S.ContactInfo>
            </S.ContactCard>
          ))
        )}
      </S.ContactList>

      <S.BackButton onClick={() => window.history.back()}>
        Back
      </S.BackButton>
    </S.Container>
  );
};
