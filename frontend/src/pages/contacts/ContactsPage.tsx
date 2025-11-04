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
    return <S.Container>Loading contacts...</S.Container>;
  }

  return (
    <S.Container>
      <S.Title>Contacts</S.Title>

      <S.SearchInput
        type="text"
        placeholder="Search contacts..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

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
