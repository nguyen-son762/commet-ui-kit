// CometChatEntry.tsx
import { useEffect, useState } from 'react';

import { CometChatUIKit, UIKitSettingsBuilder } from '@/components/CometChat/components/ui/src';

import CometChatApp from './components/CometChat/CometChatApp';
import { CometChatProvider } from './components/CometChat/context/CometChatContext';
import { setupLocalization } from './components/CometChat/utils/utils';

export const COMETCHAT_CONSTANTS = {
  APP_ID: '277407a366096626',
  REGION: 'in',
  AUTH_KEY: '954d62cabad621386bdc540edcca1b6ad0fb5778',
};

const Chat = () => {
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const initCometChat = async () => {
      try {
        const uiKitSettings = new UIKitSettingsBuilder()
          .setAppId(COMETCHAT_CONSTANTS.APP_ID)
          .setRegion(COMETCHAT_CONSTANTS.REGION)
          .setAuthKey(COMETCHAT_CONSTANTS.AUTH_KEY)
          .subscribePresenceForAllUsers()
          .build();

        await CometChatUIKit.init(uiKitSettings);
        setupLocalization();

        const UID = 'son_nguyen';
        const user = await CometChatUIKit.getLoggedinUser();

        if (!user) {
          await CometChatUIKit.login(UID);
          console.log('Login successful');
        } else {
          console.log('User already logged in:', user);
        }

        setIsReady(true);
      } catch (err) {
        console.error('CometChat initialization or login failed', err);
        setError(err as Error);
      }
    };

    initCometChat();
  }, []);

  if (error) {
    return <div>Error initializing chat: {error.message}</div>;
  }

  if (!isReady) {
    return <div>Loading chat...</div>; // or a spinner
  }

  return (
    <CometChatProvider>
      <CometChatApp />
    </CometChatProvider>
  );
};

export default Chat;
