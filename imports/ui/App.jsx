import React from 'react';
import { Hello } from './Hello.jsx';
import { Info } from './Info.jsx';
import { FormattedMessage } from 'react-intl';
import { LangContainer } from './LangContainer';

export const App = () => (
  <LangContainer>
    <div>
      <h1>
        <FormattedMessage id="siteName" defaultMessage="Lit Uni"/>
      </h1>
      <Hello/>
      <Info/>
    </div>
  </LangContainer>
);
