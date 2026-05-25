export type AuthStackParamList = {
  Login: undefined;
  Signup: undefined;
};

export type AppTabParamList = {
  Swipe: undefined;
  CreateGear: undefined;
  MyGear: undefined;
  Matches: undefined;
  Profile: undefined;
};

export type ChatStackParamList = {
  Tabs: undefined;
  Chat: { matchId: string; matchName: string };
};

export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};
